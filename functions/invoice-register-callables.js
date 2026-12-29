import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { recordPaymentAndAllocation } from './payment-reconciliation.js';

const safe = value => typeof value === 'string' ? value.slice(0, 320) : '';

export function createInvoiceRegisterCallables({ db, requireCurrentAdmin, options }) {
  const listInvoiceRegister = onCallWith(options, async request => {
    await requireCurrentAdmin(request);
    const [invoices, runs, payments] = await Promise.all([
      db.collection('invoices').get(),
      db.collection('billing_runs').get(),
      db.collection('payments').get()
    ]);
    const toMillis = value => value?.toMillis ? value.toMillis() : 0;
    const invoiceRows = invoices.docs.map(doc => {
      const data = doc.data();
      const { customer: _customer, ...invoiceWithoutCustomer } = data.invoice || {};
      return { id: doc.id, ...data,
        customerName: data.invoice?.customer?.billingName || data.invoice?.customer?.legalName || '',
        customerEmail: data.invoice?.customer?.email || '',
        invoice: data.invoice ? invoiceWithoutCustomer : null,
        createdAtMillis: toMillis(data.createdAt), issuedAtMillis: toMillis(data.issuedAt) };
    }).sort((a, b) => (b.invoice?.serviceMonth || '').localeCompare(a.invoice?.serviceMonth || '') || (b.invoice?.number || '').localeCompare(a.invoice?.number || ''));
    const runRows = runs.docs.map(doc => ({ id: doc.id, ...doc.data(), startedAtMillis: toMillis(doc.data().startedAt), completedAtMillis: toMillis(doc.data().completedAt) }))
      .sort((a, b) => b.startedAtMillis - a.startedAtMillis).slice(0, 12);
    const paymentRows = payments.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAtMillis: toMillis(doc.data().createdAt) }))
      .sort((a, b) => b.createdAtMillis - a.createdAtMillis).slice(0, 100);
    return { invoices: invoiceRows, billingRuns: runRows, payments: paymentRows };
  });

  const recordPayment = onCallWith(options, async request => {
    const caller = await requireCurrentAdmin(request);
    const data = request.data || {};
    const text = key => safe(data[key]).trim();
    const amount = Number(data.amountMinor);
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new HttpsError('invalid-argument', 'Enter a payment amount greater than zero.');
    try {
      return { ok: true, ...(await recordPaymentAndAllocation(db, {
        customerId: text('customerId'), invoiceId: text('invoiceId') || null, paymentDate: text('paymentDate'),
        bankCreditDate: text('bankCreditDate'), currency: text('currency') || 'USD', amountMinor: amount,
        netInrAmountMinor: Number.isSafeInteger(Number(data.netInrAmountMinor)) ? Number(data.netInrAmountMinor) : null,
        bankReference: text('bankReference'), providerTransactionId: text('providerTransactionId'), remitterName: text('remitterName'),
        remitterCountry: text('remitterCountry'), bankNarration: text('bankNarration'), originatingBank: text('originatingBank'),
        actualRbiPurposeCode: text('actualRbiPurposeCode')
      }, caller.uid)) };
    } catch (error) { throw new HttpsError('failed-precondition', error.message || 'Payment could not be recorded.'); }
  });
  return { listInvoiceRegister, recordPayment };
}

const onCallWith = (options, handler) => onCall(options, handler);
