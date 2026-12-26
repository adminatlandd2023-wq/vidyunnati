import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { EMAIL_PATTERN, EMAIL_REQUEST_LIMIT, IP_REQUEST_LIMIT, nextWindow } from './membership-policy.js';
import { buildDirectory, membershipState } from './membership-directory.js';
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
const email = value => field(String(value || '').toLowerCase(), 320).toLowerCase();
const membershipRef = value => db.doc('memberships/' + key(email(value)));
function requestIp(request) {
  const forwarded = request.rawRequest?.headers?.['x-forwarded-for'];
  return request.rawRequest?.ip || (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '');
}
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
export const listPlatformUsers = onCall(options, async request => {
  const caller = identity(request);
  if (!admin(caller.token)) throw new HttpsError('permission-denied', 'Admin access required.');
  const currentAccount = await getAuth().getUser(caller.uid).catch(() => null);
  if (!currentAccount || currentAccount.disabled || !admin(currentAccount.customClaims || {}))
    throw new HttpsError('permission-denied', 'Admin access required.');

  const directory = await loadDirectory();
  const users = directory.users;
  return {
    requests: directory.requests,
    users: users.map(({ user, membershipStatus, hasAuthAccount }) => ({
      hasAuthAccount,
      uid: user.uid,
      email: user.email || null,
      emailVerified: user.emailVerified,
      displayName: user.displayName || null,
      photoURL: user.photoURL || null,
      phoneNumber: user.phoneNumber || null,
      disabled: user.disabled,
      role: admin(user.customClaims || {}) ? 'Admin' : user.customClaims?.role === 'Advisor' ? 'Advisor' : 'Learner',
      membershipStatus,
      customClaims: user.customClaims || {},
      tenantId: user.tenantId || null,
      tokensValidAfterTime: user.tokensValidAfterTime || null,
      metadata: {
        creationTime: user.metadata.creationTime || null,
        lastSignInTime: user.metadata.lastSignInTime || null,
        lastRefreshTime: user.metadata.lastRefreshTime || null
      },
      providerData: user.providerData.map(provider => ({
        providerId: provider.providerId,
        uid: provider.uid,
        email: provider.email || null,
        displayName: provider.displayName || null,
        photoURL: provider.photoURL || null,
        phoneNumber: provider.phoneNumber || null
      })),
      multiFactor: (user.multiFactor?.enrolledFactors || []).map(factor => ({
        uid: factor.uid,
        factorId: factor.factorId,
        displayName: factor.displayName || null,
        enrollmentTime: factor.enrollmentTime || null,
        phoneNumber: factor.phoneNumber || null
      }))
    })),
    nextPageToken: null
  };
});
export const requestMembershipAccess = onCall(options, async request => {
  const requestedEmail = email(request.data?.email);
  if (!EMAIL_PATTERN.test(requestedEmail))
    throw new HttpsError('invalid-argument', 'Enter a valid email address.');
  let existingAccount = null;
  try {
    existingAccount = await getAuth().getUserByEmail(requestedEmail);
  } catch (error) {
    if (error?.code !== 'auth/user-not-found') throw new HttpsError('unavailable', 'Account availability could not be checked. Try again later.');
  }
  if (existingAccount)
    throw new HttpsError('already-exists', 'An account with this email already exists. Sign in with Google instead.');
  const name = typeof request.data?.name === 'string' ? request.data.name.trim().slice(0, 160) : '';
  const ref = db.doc('membershipRequests/' + key(requestedEmail));
  const existing = await ref.get();
  if (existing.exists && ['pending', 'approved'].includes(existing.data()?.status))
    return { ok: true, status: existing.data().status };
  const now = Date.now();
  const ip = requestIp(request);
  await db.runTransaction(async tx => {
    const emailRateRef = db.doc('membershipRequestRates/email-' + key(requestedEmail));
    const ipRateRef = ip ? db.doc('membershipRequestRates/ip-' + key(ip)) : null;
    const [emailRate, ipRate] = await Promise.all([tx.get(emailRateRef), ipRateRef ? tx.get(ipRateRef) : Promise.resolve(null)]);
    const nextEmail = nextWindow(emailRate.data(), now, EMAIL_REQUEST_LIMIT);
    if (!nextEmail.allowed) throw new HttpsError('resource-exhausted', 'Too many requests. Please try again later.');
    tx.set(emailRateRef, { windowStart: nextEmail.windowStart, count: nextEmail.count, updatedAt: FieldValue.serverTimestamp() });
    if (ipRateRef) {
      const nextIp = nextWindow(ipRate.data(), now, IP_REQUEST_LIMIT);
      if (!nextIp.allowed) throw new HttpsError('resource-exhausted', 'Too many requests. Please try again later.');
      tx.set(ipRateRef, { windowStart: nextIp.windowStart, count: nextIp.count, updatedAt: FieldValue.serverTimestamp() });
    }
  });
  await ref.set({
    email: requestedEmail, name: name || null, status: 'pending',
    requestedAt: existing.data()?.requestedAt || FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });
  return { ok: true, status: 'pending' };
});
export const getMembershipStatus = onCall(options, async request => {
  const caller = identity(request);
  const account = await getAuth().getUser(caller.uid).catch(() => null);
  if (!account) throw new HttpsError('permission-denied', 'Account unavailable.');
  if (admin(caller.token) || admin(account.customClaims || {})) return { status: 'approved', email: account.email || null };
  if (account.disabled) return { status: 'revoked', email: account.email || null };
  const requestedEmail = account.email?.toLowerCase();
  if (!requestedEmail) return { status: 'not_requested', email: null };
  const [snapshot, application] = await Promise.all([membershipRef(requestedEmail).get(), db.doc('membershipRequests/' + key(requestedEmail)).get()]);
  return { status: membershipState(snapshot.data(), application.data()), email: requestedEmail };
});
async function requireCurrentAdmin(request) {
  const caller = identity(request);
  const account = await getAuth().getUser(caller.uid);
  if (account.disabled || !admin(account.customClaims || {}))
    throw new HttpsError('permission-denied', 'Admin access required.');
  return caller;
}
async function loadDirectory() {
  const accounts = [];
  let pageToken;
  do {
    const page = await getAuth().listUsers(1000, pageToken);
    accounts.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken);
  const [memberships, requests] = await Promise.all([
    db.collection('memberships').get(), db.collection('membershipRequests').get()
  ]);
  return buildDirectory(accounts, memberships.docs.map(d => d.data()), requests.docs.map(d => d.data()));
}
export const listMembershipRequests = onCall(options, async request => {
  await requireCurrentAdmin(request);
  return { requests: (await loadDirectory()).requests };
});
async function changeMembership(request, status) {
  const caller = await requireCurrentAdmin(request);
  const requestedEmail = email(request.data?.email);
  if (!EMAIL_PATTERN.test(requestedEmail)) throw new HttpsError('invalid-argument', 'Enter a valid email address.');
  let account;
  try { account = await getAuth().getUserByEmail(requestedEmail); }
  catch (error) { if (error.code !== 'auth/user-not-found') throw error; }
  if (account && (account.uid === caller.uid || admin(account.customClaims || {}) || account.customClaims?.role === 'Advisor'))
    throw new HttpsError('failed-precondition', 'Staff access is managed through account roles.');
  const memberRef = membershipRef(requestedEmail);
  const requestRef = db.doc('membershipRequests/' + key(requestedEmail));
  await db.runTransaction(async tx => {
    const [member, application] = await Promise.all([tx.get(memberRef), tx.get(requestRef)]);
    if (!member.exists && !application.exists && !account)
      throw new HttpsError('not-found', 'No account or access request exists for this email.');
    const current = membershipState(member.data(), application.data());
    if (status === 'revoked' && current !== 'approved')
      throw new HttpsError('failed-precondition', 'Only approved access can be revoked.');
    if (status === 'rejected' && current === 'approved')
      throw new HttpsError('failed-precondition', 'Revoke approved access before rejecting.');
    const data = { email: requestedEmail, uid: account?.uid || null, status,
      name: account?.displayName || application.data()?.name || member.data()?.name || requestedEmail,
      updatedBy: caller.uid, updatedAt: FieldValue.serverTimestamp() };
    tx.set(memberRef, data, { merge: true });
    tx.set(requestRef, data, { merge: true });
  });
  if (account && status === 'approved' && account.disabled) await getAuth().updateUser(account.uid, { disabled: false });
  if (account && status === 'revoked') await getAuth().revokeRefreshTokens(account.uid);
  return { ok: true, status };
}
export const approveMembershipRequest = onCall(options, request => changeMembership(request, 'approved'));
export const rejectMembershipRequest = onCall(options, request => changeMembership(request, 'rejected'));
export const setMembershipAccess = onCall(options, async request => {
  const status = request.data?.status;
  if (!['approved', 'revoked'].includes(status)) throw new HttpsError('invalid-argument', 'Invalid membership status.');
  // Accept older deployed clients while the new frontend rolls out.
  if (!request.data?.email && request.data?.uid) {
    await requireCurrentAdmin(request);
    const account = await getAuth().getUser(field(request.data.uid));
    request.data.email = account.email;
  }
  return changeMembership(request, status);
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
  const data = { token, uid: caller.uid, isAdmin: admin(caller.token), updatedAt: FieldValue.serverTimestamp() };
  await db.doc('pushDevices/' + key(token)).set(data);
  if (data.isAdmin) await db.doc('adminPushDevices/' + key(token)).set(data);
  else await db.doc('adminPushDevices/' + key(token)).delete();
  return { ok: true };
});
export const requestVirtualConnect = onCall(options, async request => {
  const caller = identity(request);
  if (admin(caller.token)) throw new HttpsError('failed-precondition', 'Admins do not need to request a call.');
  const account = await getAuth().getUser(caller.uid).catch(() => null);
  if (!account || account.disabled) throw new HttpsError('permission-denied', 'Account unavailable.');
  const name = (account.displayName || caller.token.name || account.email?.split('@')[0] || 'A learner').trim().slice(0, 160);
  const requestRef = db.doc('virtualConnectRequests/' + caller.uid);
  const now = Date.now();
  const alreadyNotified = await db.runTransaction(async tx => {
    const previous = await tx.get(requestRef);
    const lastRequestedAt = previous.data()?.lastRequestedAt;
    const notifiedAt = previous.data()?.notifiedAt;
    if (typeof lastRequestedAt === 'number' && now - lastRequestedAt < 10 * 60 * 1000
      && typeof notifiedAt === 'number' && now - notifiedAt < 10 * 60 * 1000) return true;
    tx.set(requestRef, { uid: caller.uid, name, email: account.email || null, lastRequestedAt: now, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return false;
  });
  if (alreadyNotified) return { ok: true, alreadyRequested: true, notifiedDevices: 0 };
  let deviceDocs = (await db.collection('adminPushDevices').limit(500).get()).docs;
  if (!deviceDocs.length) {
    const adminIds = [];
    let pageToken;
    do {
      const page = await getAuth().listUsers(1000, pageToken);
      adminIds.push(...page.users.filter(user => !user.disabled && admin(user.customClaims || {})).map(user => user.uid));
      pageToken = page.pageToken;
    } while (pageToken);
    const deviceSnapshots = await Promise.all(adminIds.map(uid => db.collection('pushDevices').where('uid', '==', uid).limit(20).get()));
    deviceDocs = deviceSnapshots.flatMap(snapshot => snapshot.docs);
  }
  const uniqueDevices = [...new Map(deviceDocs.map(device => [device.data().token, device])).values()];
  console.info('virtual connect push targets', { learnerId: caller.uid, devices: uniqueDevices.length });
  if (!uniqueDevices.length) throw new HttpsError('failed-precondition', 'No admin notification device is registered yet.');
  const result = await getMessaging().sendEachForMulticast({
    tokens: uniqueDevices.map(device => device.data().token),
    data: { kind: 'virtual-connect', userName: name },
    webpush: { headers: { TTL: '3600' } }
  });
  await Promise.all(result.responses.map((response, i) =>
    ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
      ? uniqueDevices[i].ref.delete() : Promise.resolve()));
  console.info('virtual connect push result', { learnerId: caller.uid, success: result.successCount, failure: result.failureCount });
  if (!result.successCount) throw new HttpsError('unavailable', 'The admin notification could not be delivered.');
  await requestRef.set({ notifiedAt: now, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true, alreadyRequested: false, notifiedDevices: result.successCount };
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
