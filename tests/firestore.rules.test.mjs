import test, { after, before, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc } from 'firebase/firestore';

let environment;
before(async () => {
  environment = await initializeTestEnvironment({
    projectId: 'demo-vidyunnati',
    firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') }
  });
});
after(async () => environment?.cleanup());
beforeEach(async () => environment.clearFirestore());

async function seedConversation() {
  await environment.withSecurityRulesDisabled(async context => {
    const db = context.firestore();
    await setDoc(doc(db, 'conversations/c1'), { participants: ['learner-a', 'advisor-a'] });
    await setDoc(doc(db, 'conversations/c1/messages/m1'), { senderId: 'learner-a', text: 'hello' });
  });
}

test('conversation participants can read messages, outsiders cannot, and clients cannot write', async () => {
  await seedConversation();
  const learner = environment.authenticatedContext('learner-a').firestore();
  const outsider = environment.authenticatedContext('learner-b').firestore();
  await assertSucceeds(getDoc(doc(learner, 'conversations/c1')));
  await assertSucceeds(getDoc(doc(learner, 'conversations/c1/messages/m1')));
  await assertFails(getDoc(doc(outsider, 'conversations/c1')));
  await assertFails(getDoc(doc(outsider, 'conversations/c1/messages/m1')));
  await assertFails(setDoc(doc(learner, 'conversations/c1/messages/m2'), { text: 'forged' }));
});

test('Admin claim can read conversations while ordinary role claims do not grant access', async () => {
  await seedConversation();
  const admin = environment.authenticatedContext('admin-a', { role: 'Admin' }).firestore();
  const advisorRoleOnly = environment.authenticatedContext('unassigned-advisor', { role: 'Advisor' }).firestore();
  await assertSucceeds(getDoc(doc(admin, 'conversations/c1')));
  await assertFails(getDoc(doc(advisorRoleOnly, 'conversations/c1')));
});

test('advisor assignments are signed-in readable and never client writable', async () => {
  await environment.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'courseAdvisorAssignments/angular'), { advisorId: 'advisor-a' });
  });
  const signedIn = environment.authenticatedContext('learner-a').firestore();
  const anonymous = environment.unauthenticatedContext().firestore();
  await assertSucceeds(getDoc(doc(signedIn, 'courseAdvisorAssignments/angular')));
  await assertFails(getDoc(doc(anonymous, 'courseAdvisorAssignments/angular')));
  await assertFails(setDoc(doc(signedIn, 'courseAdvisorAssignments/angular'), { advisorId: 'attacker' }));
});

test('AI context, lesson content, audit and quota collections deny direct client reads and writes', async () => {
  const db = environment.authenticatedContext('learner-a').firestore();
  const protectedPaths = [
    'course_summary/angular', 'course_summary/angular/lessons/binding',
    'user_work_data/learner-a', 'chat_audit/request-a',
    'aiDailyUsage/learner-a_2027-01-01', 'aiGlobalDailyUsage/2027-01-01'
  ];
  for (const path of protectedPaths) {
    await assertFails(getDoc(doc(db, path)), `read unexpectedly allowed: ${path}`);
    await assertFails(setDoc(doc(db, path), { attacker: true }), `write unexpectedly allowed: ${path}`);
  }
});
