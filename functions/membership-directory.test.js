import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDirectory, subscriptionAccessStatus } from './membership-directory.js';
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
test('subscription is authoritative over stale approved membership and request', () => {
  for (const [subscriptionStatus, expected] of [['active', 'approved'], ['revoked', 'revoked'], ['paused', 'paused'], ['unpaid', 'unpaid']]) {
    assert.equal(subscriptionAccessStatus({ status: subscriptionStatus }, { status: 'approved' }, { status: 'approved' }), expected);
    const result = buildDirectory([account], [{ email, status: 'approved' }], [{ email, status: 'approved' }],
      [{ customerId: 'CUST-0001', email }], [{ customerId: 'CUST-0001', status: subscriptionStatus }]);
    assert.equal(result.users.length, expected === 'approved' ? 1 : 0);
    assert.equal(result.requests.length, expected === 'approved' ? 0 : 1);
  }
});
test('rejected review label does not reopen a revoked subscription', () => {
  const result = buildDirectory([account], [{ email, status: 'rejected' }], [{ email, status: 'rejected' }],
    [{ customerId: 'CUST-0001', email }], [{ customerId: 'CUST-0001', status: 'revoked' }]);
  assert.equal(result.users.length, 0);
  assert.equal(result.requests[0].status, 'rejected');
  assert.equal(subscriptionAccessStatus({ status: 'revoked' }, { status: 'rejected' }, { status: 'rejected' }), 'revoked');
});
test('review queue includes billing and activity details for an approval decision', () => {
  const request = { email, status: 'pending', legalName: 'Learner Legal', billingName: 'Learner Billing', phoneNumber: '+1 555 0100', billingAddressLine1: '1 Main St', city: 'Dallas', stateProvince: 'TX', postalCode: '75001', country: 'US', servicesCountry: 'US', requestedAt: '2027-01-01' };
  const result = buildDirectory([{ ...account, metadata: { creationTime: '2027-01-02', lastSignInTime: '2027-01-03' } }], [], [request]);
  assert.equal(result.requests[0].billingAddress.line1, '1 Main St');
  assert.equal(result.requests[0].billingName, 'Learner Billing');
  assert.equal(result.requests[0].servicesCountry, 'US');
  assert.equal(result.requests[0].accountCreatedAt, '2027-01-02');
  assert.equal(result.requests[0].lastSignInAt, '2027-01-03');
});
test('review queue uses corrected customer details after access is revoked', () => {
  const result = buildDirectory([account], [{ email, status: 'revoked' }], [{ email, status: 'revoked', billingName: 'Old name', servicesCountry: 'Old country' }],
    [{ customerId: 'CUST-0001', email, billingName: 'Corrected name', servicesCountry: 'United States', billingAddress: { line1: 'Corrected street' } }],
    [{ customerId: 'CUST-0001', status: 'revoked' }]);
  assert.equal(result.requests[0].billingName, 'Corrected name');
  assert.equal(result.requests[0].billingAddress.line1, 'Corrected street');
  assert.equal(result.requests[0].servicesCountry, 'United States');
});
test('trial access expires exactly 30 days after approval', () => {
  const started = new Date('2027-01-01T10:00:00Z');
  assert.equal(subscriptionAccessStatus({ tier: 'trial', status: 'active', trialStartedAt: started }, null, null, new Date('2027-01-31T09:59:59Z')), 'approved');
  assert.equal(subscriptionAccessStatus({ tier: 'trial', status: 'active', trialStartedAt: started }, null, null, new Date('2027-01-31T10:00:00Z')), 'expired');
});
test('admin tier is evergreen and monthly tier remains billable access', () => {
  assert.equal(subscriptionAccessStatus({ tier: 'admin', status: 'revoked' }), 'approved');
  assert.equal(subscriptionAccessStatus({ tier: 'monthly', status: 'active' }), 'approved');
});
