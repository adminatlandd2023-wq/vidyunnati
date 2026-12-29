import { FieldValue } from 'firebase-admin/firestore';
import { createHash } from 'node:crypto';

const moneyMinor = value => {
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount < 0) throw new Error('Enter a valid amount in minor currency units.');
  return amount;
};

export function invoicePaymentStatus(totalMinor, paidMinor) {
  const total = moneyMinor(totalMinor);
  const paid = moneyMinor(paidMinor);
  if (paid === 0) return 'Unpaid';
  if (paid < total) return 'Partial';
  return 'Paid';
}

export function allocationForInvoice(invoice, amountMinor) {
  const amount = moneyMinor(amountMinor);
  const total = moneyMinor(invoice?.invoice?.totalMinor);
  const paid = moneyMinor(invoice?.amountPaidMinor || 0);
  const outstanding = Math.max(0, total - paid);
  const allocated = Math.min(amount, outstanding);
  return { allocated, unallocated: amount - allocated, newPaid: paid + allocated,
    paymentStatus: invoicePaymentStatus(total, paid + allocated) };
}

export async function recordPaymentAndAllocation(db, input, actorUid) {
  const amountMinor = moneyMinor(input.amountMinor);
  if (!input.paymentDate || !/^20\d{2}-\d{2}-\d{2}$/.test(input.paymentDate)) throw new Error('Enter a valid payment date.');
  if (!input.customerId || typeof input.customerId !== 'string') throw new Error('Choose a customer.');
  const paymentRef = db.collection('payments').doc();
  const paymentId = `PAY-${paymentRef.id}`;
  const invoiceRef = input.invoiceId ? db.doc(`invoices/${input.invoiceId}`) : null;
  const paymentKeyRef = input.bankReference ? db.doc(`paymentKeys/${createHash('sha256').update(`${input.customerId}|${input.invoiceId || ''}|${input.bankReference.trim().toLowerCase()}`).digest('hex')}`) : null;
  let result;
  await db.runTransaction(async tx => {
    const [invoiceSnapshot, keySnapshot] = await Promise.all([invoiceRef ? tx.get(invoiceRef) : null, paymentKeyRef ? tx.get(paymentKeyRef) : null]);
    if (keySnapshot?.exists) { result = { ...keySnapshot.data()?.result, duplicate: true }; return; }
    if (invoiceRef && (!invoiceSnapshot.exists || invoiceSnapshot.data()?.customerId !== input.customerId))
      throw new Error('The selected invoice does not belong to this customer.');
    const invoice = invoiceSnapshot?.data();
    const allocation = invoice ? allocationForInvoice(invoice, amountMinor) : { allocated: 0, unallocated: amountMinor, newPaid: 0, paymentStatus: null };
    const matched = !!invoice && allocation.allocated > 0 && allocation.unallocated === 0;
    const payment = {
      paymentId, customerId: input.customerId, invoiceId: input.invoiceId || null,
      paymentDate: input.paymentDate, bankCreditDate: input.bankCreditDate || input.paymentDate,
      paymentCurrency: String(input.currency || 'USD').toUpperCase(), grossForeignAmountMinor: amountMinor,
      netInrAmountMinor: Number.isSafeInteger(input.netInrAmountMinor) ? input.netInrAmountMinor : null,
      bankReference: input.bankReference || '', providerTransactionId: input.providerTransactionId || '',
      remitterName: input.remitterName || '', remitterCountry: input.remitterCountry || '',
      bankNarration: input.bankNarration || '', originatingBank: input.originatingBank || '',
      actualRbiPurposeCode: input.actualRbiPurposeCode || '', status: 'Paid',
      reconciliationStatus: matched ? 'Matched' : invoice && allocation.unallocated ? 'Manual review' : 'Unmatched',
      unallocatedAmountMinor: allocation.unallocated, createdBy: actorUid,
      createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp()
    };
    tx.create(paymentRef, payment);
    if (paymentKeyRef) tx.create(paymentKeyRef, { paymentId, result: { paymentId, reconciliationStatus: payment.reconciliationStatus, allocatedMinor: allocation.allocated,
      unallocatedMinor: allocation.unallocated, paymentStatus: allocation.paymentStatus }, createdAt: FieldValue.serverTimestamp() });
    if (invoice && allocation.allocated > 0) {
      const allocationRef = db.collection('payment_allocations').doc();
      tx.create(allocationRef, { paymentAllocationId: allocationRef.id, paymentId, invoiceId: input.invoiceId,
        customerId: input.customerId, amountMinor: allocation.allocated, createdBy: actorUid, createdAt: FieldValue.serverTimestamp() });
      tx.update(invoiceRef, { amountPaidMinor: allocation.newPaid, paymentStatus: allocation.paymentStatus,
        updatedAt: FieldValue.serverTimestamp(), updatedBy: actorUid });
    }
    result = { paymentId, reconciliationStatus: payment.reconciliationStatus, allocatedMinor: allocation.allocated,
      unallocatedMinor: allocation.unallocated, paymentStatus: allocation.paymentStatus };
  });
  return result;
}
