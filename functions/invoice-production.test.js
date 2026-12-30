import test from 'node:test';
import assert from 'node:assert/strict';
import { invoiceEligibility } from './invoice-production.js';

test('production invoices are eligible only for monthly subscriptions', () => {
  assert.match(invoiceEligibility({ tier: 'trial', status: 'active', startDate: '2027-01-01' }, '2027-01'), /Only monthly/);
  assert.match(invoiceEligibility({ tier: 'admin', status: 'active', startDate: '2027-01-01' }, '2027-01'), /Only monthly/);
  assert.equal(invoiceEligibility({ tier: 'monthly', status: 'active', startDate: '2027-01-01' }, '2027-01'), null);
});
