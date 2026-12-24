import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
initializeApp();
const db = getFirestore();
const courses = JSON.parse(readFileSync(new URL('./courses.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const options = { region: 'asia-south1', maxInstances: 5 };
const admin = token => token.admin === true || token.role === 'Admin';
function identity(request) {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
  return request.auth;
}
function field(value, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new HttpsError('invalid-argument', 'Invalid input.');
  return value.trim();
}
function courseFor(id) {
  const course = courses.find(c => c.id === id);
  if (!course) throw new HttpsError('invalid-argument', 'Unknown course.');
  return course;
}
const key = value => createHash('sha256').update(value).digest('hex');
export const assignAdvisor = onCall(options, async request => {
  const caller = identity(request);
  if (!admin(caller.token)) throw new HttpsError('permission-denied', 'Admin access required.');
  const course = courseFor(field(request.data?.courseId));
  let user;
  try { user = await getAuth().getUserByEmail(field(request.data?.email, 320)); }
  catch { throw new HttpsError('not-found', 'Account not found.'); }
  if (user.disabled || (!admin(user.customClaims || {}) && user.customClaims?.role !== 'Advisor'))
    throw new HttpsError('permission-denied', 'Assign an Advisor or Admin account.');
  await db.doc('courseAdvisorAssignments/' + course.id).set({
    advisorId: user.uid, advisorName: user.displayName || 'Advisor', courseTitle: course.title,
    updatedAt: FieldValue.serverTimestamp()
  });
  return { ok: true };
});
export const startConversation = onCall(options, async request => {
  const caller = identity(request);
  const course = courseFor(field(request.data?.courseId));
  const ref = db.doc('conversations/' + key(caller.uid + ':' + course.id));
  const result = await db.runTransaction(async tx => {
    const existing = await tx.get(ref);
    if (existing.exists) return existing.data();
    const assignment = await tx.get(db.doc('courseAdvisorAssignments/' + course.id));
    if (!assignment.exists) throw new HttpsError('failed-precondition', 'No advisor assigned.');
    const advisor = assignment.data();
    if (advisor.advisorId === caller.uid) throw new HttpsError('failed-precondition', 'Choose a course with another advisor.');
    const data = { courseId: course.id, courseTitle: course.title, learnerId: caller.uid,
      learnerName: caller.token.name || 'Learner', advisorId: advisor.advisorId,
      advisorName: advisor.advisorName, participants: [caller.uid, advisor.advisorId],
      updatedAt: FieldValue.serverTimestamp(), createdAt: FieldValue.serverTimestamp() };
    tx.create(ref, data);
    return data;
  });
  return { id: ref.id, courseTitle: result.courseTitle, learnerName: result.learnerName, advisorName: result.advisorName, participants: result.participants };
});
export const sendMessage = onCall(options, async request => {
  const caller = identity(request);
  const id = field(request.data?.conversationId);
  const messageId = field(request.data?.messageId);
  if (!/^[a-zA-Z0-9-]+$/.test(id) || !/^[a-zA-Z0-9-]+$/.test(messageId)) throw new HttpsError('invalid-argument', 'Invalid identifier.');
  const text = field(request.data?.text, 4000);
  const ref = db.doc('conversations/' + id);
  const message = ref.collection('messages').doc(messageId);
  const rate = db.doc('messageLimits/' + caller.uid);
  await db.runTransaction(async tx => {
    const [conversation, prior, limit] = await Promise.all([tx.get(ref), tx.get(message), tx.get(rate)]);
    if (!conversation.exists || (!admin(caller.token) && !conversation.data().participants.includes(caller.uid)))
      throw new HttpsError('permission-denied', 'Conversation unavailable.');
    if (prior.exists) return;
    if (Date.now() - (limit.data()?.lastSent || 0) < 1000) throw new HttpsError('resource-exhausted', 'Please wait a moment.');
    tx.create(message, { senderId: caller.uid, senderName: caller.token.name || 'Member', text, createdAt: FieldValue.serverTimestamp() });
    tx.update(ref, { updatedAt: FieldValue.serverTimestamp() });
    tx.set(rate, { lastSent: Date.now() });
  });
  return { ok: true };
});
export const registerPushDevice = onCall(options, async request => {
  const caller = identity(request);
  const token = field(request.data?.token, 4096);
  await db.doc('pushDevices/' + key(token)).set({ token, uid: caller.uid, updatedAt: FieldValue.serverTimestamp() });
  return { ok: true };
});
export const notifyNewMessage = onDocumentCreated({ ...options, document: 'conversations/{conversationId}/messages/{messageId}' }, async event => {
  const message = event.data?.data();
  if (!message) return;
  const conversation = (await db.doc('conversations/' + event.params.conversationId).get()).data();
  if (!conversation) return;
  for (const uid of conversation.participants.filter(id => id !== message.senderId)) {
    const devices = await db.collection('pushDevices').where('uid', '==', uid).limit(20).get();
    if (devices.empty) continue;
    const result = await getMessaging().sendEachForMulticast({
      tokens: devices.docs.map(d => d.data().token),
      data: { kind: 'advisor-message', conversationId: event.params.conversationId },
      webpush: { headers: { TTL: '3600' } }
    });
    await Promise.all(result.responses.map((response, i) =>
      ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
        ? devices.docs[i].ref.delete() : Promise.resolve()));
  }
});
