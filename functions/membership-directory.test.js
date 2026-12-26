import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDirectory } from './membership-directory.js';
const email = 'learner@example.com';
const account = { uid: 'learner', email, displayName: 'Learner' };

test('an Auth account alone needs review, never appears as a member', () => {
  const result = buildDirectory([account], [], []);
  assert.equal(result.users.length, 0);
  assert.equal(result.requests[0].status, 'needs_review');
});
test('pending then approved then revoked then restored occupies exactly one grid', () => {
  for (const status of ['pending', 'approved', 'revoked', 'approved', 'rejected']) {
    const result = buildDirectory([account], [{ email, status }], [{ email, status }]);
    assert.equal(result.users.length, status === 'approved' ? 1 : 0);
    assert.equal(result.requests.length, status === 'approved' ? 0 : 1);
  }
});
test('approved members appear before first Google sign-in', () => {
  const result = buildDirectory([], [{ email, status: 'approved' }], [{ email, status: 'pending' }]);
  assert.equal(result.users[0].hasAuthAccount, false);
  assert.equal(result.users[0].user.email, email);
  assert.equal(result.requests.length, 0);
});
test('authoritative membership wins over stale request status', () => {
  for (const status of ['revoked', 'approved', 'rejected']) {
    const result = buildDirectory([account], [{ email, status }], [{ email, status: 'approved' }]);
    assert.equal(result.users.length, status === 'approved' ? 1 : 0);
    if (status !== 'approved') assert.equal(result.requests[0].status, status);
  }
});
test('staff stay in directory and mixed-case email records merge', () => {
  const result = buildDirectory([{ ...account, email: email.toUpperCase(), customClaims: { role: 'Admin' } }], [], [{ email, status: 'rejected' }]);
  assert.equal(result.users.length, 1);
  assert.equal(result.requests.length, 0);
});
