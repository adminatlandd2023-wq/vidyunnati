import test from 'node:test';
import assert from 'node:assert/strict';
import { allocationForInvoice, invoicePaymentStatus, recordPaymentAndAllocation } from './payment-reconciliation.js';

test('payment status progresses from unpaid to partial to paid', () => {
  assert.equal(invoicePaymentStatus(80000, 0), 'Unpaid');
  assert.equal(invoicePaymentStatus(80000, 40000), 'Partial');
  assert.equal(invoicePaymentStatus(80000, 80000), 'Paid');
  assert.equal(invoicePaymentStatus(80000, 90000), 'Paid');
});

test('allocation caps at invoice outstanding and flags overpayment', () => {
  const invoice = { invoice: { totalMinor: 80000 }, amountPaidMinor: 50000 };
  assert.deepEqual(allocationForInvoice(invoice, 40000), { allocated: 30000, unallocated: 10000, newPaid: 80000, paymentStatus: 'Paid' });
});

test('manual payment records a paid invoice and rejects the same bank reference twice', async () => {
  const store = new Map([['invoices/CUST-0001_2026-12', { customerId: 'CUST-0001', invoice: { totalMinor: 80000 }, amountPaidMinor: 0, paymentStatus: 'Unpaid' }]]);
  let paymentNumber = 0;
  const ref = path => ({ path });
  const db = {
    doc: path => ref(path),
    collection: name => ({ doc: id => ref(`${name}/${id || `auto-${++paymentNumber}`}`) }),
    runTransaction: async callback => callback({
      get: async target => ({ exists: store.has(target.path), data: () => store.get(target.path) }),
      create: (target, data) => store.set(target.path, data),
      update: (target, data) => store.set(target.path, { ...store.get(target.path), ...data })
    })
  };
  const input = { customerId: 'CUST-0001', invoiceId: 'CUST-0001_2026-12', paymentDate: '2027-01-05', amountMinor: 80000, currency: 'USD', bankReference: 'UTR-001' };
  const first = await recordPaymentAndAllocation(db, input, 'admin');
  assert.equal(first.paymentStatus, 'Paid');
  assert.equal(store.get('invoices/CUST-0001_2026-12').paymentStatus, 'Paid');
  const second = await recordPaymentAndAllocation(db, input, 'admin');
  assert.equal(second.duplicate, true);
  assert.equal([...store.keys()].filter(key => key.startsWith('payments/')).length, 1);
});
