import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { HttpsError } from 'firebase-functions/v2/https';
import { createJenChatCallables, normalizeRoute } from './jen-chat.js';

const uid = 'learner-uid';
const email = 'learner@example.com';
const requestId = 'request-0123456789abcdef0123456789abcdef';
const conversationId = `jen_${createHash('sha256').update(uid).digest('hex').slice(0, 40)}`;
const dayParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' })
  .formatToParts(new Date()).filter(part => part.type !== 'literal');
const dayFields = Object.fromEntries(dayParts.map(part => [part.type, part.value]));
const day = `${dayFields.year}-${dayFields.month}-${dayFields.day}`;

class Snapshot {
  constructor(ref, data) { this.id = ref.id; this.exists = data !== undefined; this._data = data; }
  data() { return this._data; }
}

class FakeRef {
  constructor(db, path) { this.db = db; this.path = path; this.id = path.split('/').at(-1); }
  async get() { return new Snapshot(this, this.db.docs.get(this.path)); }
  async set(data, options = {}) { this.db.write(this.path, data, options.merge); }
  async create(data) {
    if (this.db.docs.has(this.path)) throw new Error(`Document already exists: ${this.path}`);
    this.db.docs.set(this.path, data);
  }
  async update(data) {
    if (!this.db.docs.has(this.path)) throw new Error(`Document does not exist: ${this.path}`);
    this.db.write(this.path, data, true);
  }
  collection(name) { return new FakeCollection(this.db, `${this.path}/${name}`); }
}

class FakeCollection {
  constructor(db, path, filters = [], max = Infinity) { this.db = db; this.path = path; this.filters = filters; this.max = max; }
  doc(id) { return new FakeRef(this.db, `${this.path}/${id}`); }
  where(field, _operator, value) { return new FakeCollection(this.db, this.path, [...this.filters, [field, value]], this.max); }
  orderBy() { return this; }
  limit(max) { return new FakeCollection(this.db, this.path, this.filters, max); }
  async get() {
    const prefix = `${this.path}/`;
    let entries = [...this.db.docs.entries()].filter(([path]) => path.startsWith(prefix) && !path.slice(prefix.length).includes('/'));
    entries = entries.filter(([, data]) => this.filters.every(([field, value]) => data?.[field] === value)).slice(0, this.max);
    return { size: entries.length, docs: entries.map(([path, data]) => new Snapshot(new FakeRef(this.db, path), data)) };
  }
}

class FakeFirestore {
  constructor(seed = {}) { this.docs = new Map(Object.entries(seed)); }
  doc(path) { return new FakeRef(this, path); }
  collection(path) { return new FakeCollection(this, path); }
  write(path, data, merge = false) { this.docs.set(path, merge ? { ...(this.docs.get(path) || {}), ...data } : data); }
  async runTransaction(callback) {
    return callback({
      get: ref => ref.get(),
      set: (ref, data, options) => this.write(ref.path, data, options?.merge),
      create: (ref, data) => ref.create(data),
      update: (ref, data) => ref.update(data)
    });
  }
  batch() {
    const operations = [];
    return {
      set: (ref, data, options) => operations.push(() => this.write(ref.path, data, options?.merge)),
      create: (ref, data) => operations.push(() => ref.create(data)),
      update: (ref, data) => operations.push(() => ref.update(data)),
      delete: ref => operations.push(() => this.docs.delete(ref.path)),
      commit: async () => operations.forEach(operation => operation())
    };
  }
}

function harness({ account = { uid, email, displayName: 'Learner', customClaims: {} }, access = 'approved', seed = {}, responses = [] } = {}) {
  const db = new FakeFirestore(seed);
  let aiCalls = 0;
  const callables = createJenChatCallables({
    db,
    getAuth: () => ({ getUser: async () => account }),
    identity: request => {
      if (!request.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
      return request.auth;
    },
    admin: token => token.admin === true || token.role === 'Admin',
    options: { region: 'test-region' },
    membershipRef: () => db.doc('memberships/test'),
    customerIndexRef: () => db.doc('customerEmailIndex/test'),
    membershipState: () => access,
    subscriptionAccessStatus: () => access,
    FieldValue: { serverTimestamp: () => new Date('2027-01-01T00:00:00.000Z') },
    logSink: { info() {}, warn() {}, error() {} },
    createAiClient: () => ({ models: { generateContent: async () => {
      aiCalls++;
      const response = responses.shift();
      if (response instanceof Error) throw response;
      return response;
    } } })
  });
  return { db, callables, get aiCalls() { return aiCalls; } };
}

const request = (data = {}, auth = { uid, token: { name: 'Learner' } }) => ({ auth, data });
const noCourseResponse = { text: JSON.stringify({ status: 'no_course', courseId: null, lessonId: null, candidates: [] }), usageMetadata: { promptTokenCount: 20, candidatesTokenCount: 10, totalTokenCount: 30 } };

test('router accepts an exact match and keeps only valid ambiguous candidates', () => {
  const index = [{ id: 'angular', lessons: [{ id: 'binding' }, { id: 'template' }, { id: 'forms' }, { id: 'signals' }] }];
  assert.deepEqual(normalizeRoute({ status: 'matched', courseId: 'angular', lessonId: 'binding', candidates: [] }, index),
    { status: 'matched', courseId: 'angular', lessonIds: ['binding'] });
  assert.deepEqual(normalizeRoute({ status: 'ambiguous', candidates: [
    { courseId: 'angular', lessonId: 'binding' }, { courseId: 'missing', lessonId: 'bad' },
    { courseId: 'angular', lessonId: 'template' }, { courseId: 'angular', lessonId: 'forms' }, { courseId: 'angular', lessonId: 'signals' }
  ] }, index), { status: 'ambiguous', courseId: null, candidates: [
    { courseId: 'angular', lessonId: 'binding' }, { courseId: 'angular', lessonId: 'template' }, { courseId: 'angular', lessonId: 'forms' }
  ] });
});

test('router handles no-lesson, no-course and invalid model output safely', () => {
  const index = [{ id: 'angular', lessons: [{ id: 'binding' }] }];
  assert.equal(normalizeRoute({ status: 'no_lesson', candidates: [] }, index).status, 'no_lesson');
  assert.equal(normalizeRoute({ status: 'no_course', candidates: [] }, index).status, 'no_course');
  assert.equal(normalizeRoute({ status: 'ambiguous', candidates: [{ courseId: 'missing', lessonId: 'fake' }] }, index).status, 'no_course');
  assert.throws(() => normalizeRoute({ status: 'matched', courseId: 'angular', lessonId: 'invented', candidates: [] }, index));
  assert.throws(() => normalizeRoute('{not json', index));
});

test('Jen rejects unauthenticated, staff and unapproved callers before model use', async () => {
  const unauthenticated = harness();
  await assert.rejects(unauthenticated.callables.startJenConversation.run(request({}, null)), error => error.code === 'unauthenticated');

  const adminAccount = harness({ account: { uid, email, customClaims: { role: 'Admin' } } });
  await assert.rejects(adminAccount.callables.startJenConversation.run(request()), error => error.code === 'permission-denied');

  const advisorAccount = harness({ account: { uid, email, customClaims: { role: 'Advisor' } } });
  await assert.rejects(advisorAccount.callables.startJenConversation.run(request()), error => error.code === 'permission-denied');

  const pending = harness({ access: 'pending' });
  await assert.rejects(pending.callables.startJenConversation.run(request()), error => error.code === 'permission-denied');
  assert.equal(pending.db.docs.has(`conversations/${conversationId}`), false);
});

test('per-learner and global daily caps reject before calling Gemini', async () => {
  const perUser = harness({ seed: { [`aiDailyUsage/${uid}_${day}`]: { count: 20 } } });
  await assert.rejects(perUser.callables.sendJenMessage.run(request({ conversationId, requestId, text: 'Question' })), error => error.code === 'resource-exhausted');
  assert.equal(perUser.aiCalls, 0);

  const global = harness({ seed: { [`aiGlobalDailyUsage/${day}`]: { count: 1000 } } });
  await assert.rejects(global.callables.sendJenMessage.run(request({ conversationId, requestId, text: 'Question' })), error => error.code === 'unavailable');
  assert.equal(global.aiCalls, 0);
});

test('model failure persists the user message, failure audit and Admin handoff state', async () => {
  const app = harness({ responses: [noCourseResponse, new Error('simulated answer-model outage')] });
  await assert.rejects(app.callables.sendJenMessage.run(request({ conversationId, requestId, text: 'Please help' })), error => error.code === 'unavailable');

  const auditId = createHash('sha256').update(`${uid}:${requestId}`).digest('hex');
  const audit = (await app.db.doc(`chat_audit/${auditId}`).get()).data();
  const message = (await app.db.doc(`conversations/${conversationId}/messages/user_${requestId}`).get()).data();
  const conversation = (await app.db.doc(`conversations/${conversationId}`).get()).data();
  assert.equal(audit.status, 'failed');
  assert.equal(audit.failurePhase, 'answer_call');
  assert.equal(message.text, 'Please help');
  assert.equal(message.aiStatus, 'failed');
  assert.equal(conversation.needsAdmin, true);
  assert.equal((await app.db.doc(`aiDailyUsage/${uid}_${day}`).get()).data().count, 1);
  assert.equal((await app.db.doc(`aiGlobalDailyUsage/${day}`).get()).data().count, 1);
});
