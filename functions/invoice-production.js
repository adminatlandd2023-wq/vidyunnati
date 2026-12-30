import { FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { defineJsonSecret } from 'firebase-functions/params';
import { buildIssuedInvoiceSnapshot, financialYearCode, firstBillableMonth, issuedInvoiceNumber, validServiceMonth } from './invoice-test-policy.js';
import { renderInvoicePdf } from './invoice-pdf.js';
import { sendInvoiceWithGmail } from './gmail-delivery.js';

const gmailOAuthConfig = defineJsonSecret('GMAIL_OAUTH_CONFIG');
const bucketName = 'vidyunnati.firebasestorage.app';
const runtime = { region: 'asia-south1', cpu: 'gcf_gen1', maxInstances: 1, timeoutSeconds: 540, secrets: [gmailOAuthConfig] };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function billingDate(at = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(at);
  const date = Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
  return `${date.year}-${date.month}-${date.day}`;
}

export function invoiceDocumentId(customerId, serviceMonth) {
  if (!/^CUST-\d+$/.test(customerId) || !validServiceMonth(serviceMonth)) throw new Error('Invalid invoice identity.');
  return `${customerId}_${serviceMonth}`;
}

export function invoiceEligibility(subscription, serviceMonth, { cutoffOverride = false } = {}) {
  if (subscription?.tier && subscription.tier !== 'monthly') return 'Only monthly subscriptions are billable.';
  if (subscription?.status !== 'active') return 'Subscription is not active.';
  const firstMonth = firstBillableMonth(subscription.startDate);
  if (!firstMonth) return 'Subscription start date needs review.';
  const overrideApplies = cutoffOverride === true && serviceMonth === '2026-12' &&
    subscription.startDate?.slice(0, 7) === serviceMonth;
  if (serviceMonth < firstMonth && !overrideApplies) return `First billable month is ${firstMonth}.`;
  if (subscription.endDate && subscription.endDate < `${serviceMonth}-01`) return 'Subscription ended before this service month.';
  return null;
}

function safeFailure(error) {
  if (error?.code === 401 || error?.response?.status === 401) return 'Gmail authorization failed.';
  if (error?.message?.includes('billing details') || error?.message?.includes('Business settings') ||
      error?.message?.includes('tax setup') || error?.message?.includes('subscription')) return error.message;
  return 'Invoice operation failed. Review function logs.';
}

async function prepareInvoice(db, { customerId, serviceMonth, settings, sac, issueDate, cutoffOverride }) {
  const id = invoiceDocumentId(customerId, serviceMonth);
  const ref = db.doc('invoices/' + id);
  const subscriptionRef = db.doc('subscriptions/' + customerId);
  const customerRef = db.doc('customers/' + customerId);
  const financialYear = financialYearCode(issueDate.slice(0, 7));
  const sequenceRef = db.doc('billingSequences/invoice-' + financialYear);
  let result;
  await db.runTransaction(async tx => {
    const [existing, subscriptionDoc, customerDoc] = await Promise.all([tx.get(ref), tx.get(subscriptionRef), tx.get(customerRef)]);
    if (existing.exists) { result = existing.data(); return; }
    if (!subscriptionDoc.exists || !customerDoc.exists) throw new Error('Customer subscription is incomplete.');
    const subscription = subscriptionDoc.data();
    const ineligible = invoiceEligibility(subscription, serviceMonth, { cutoffOverride });
    if (ineligible) throw new Error(ineligible);
    const sequenceDoc = await tx.get(sequenceRef);
    const next = Number(sequenceDoc.data()?.next || 1);
    const number = issuedInvoiceNumber(settings.invoiceNumberPrefix, financialYear, next);
    const invoice = buildIssuedInvoiceSnapshot({ customer: customerDoc.data(), subscription, settings, sac,
      customerId, serviceMonth, number, issueDate, generatedAt: new Date().toISOString(), cutoffOverride });
    if (!emailPattern.test(invoice.customer.email)) throw new Error('Customer email is invalid.');
    result = { invoice, status: 'preparing', paymentStatus: 'unpaid', amountPaidMinor: 0,
      emailStatus: 'not_sent', emailAttemptCount: 0 };
    tx.set(sequenceRef, { next: next + 1, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.create(ref, { ...result, customerId, serviceMonth, createdAt: FieldValue.serverTimestamp() });
  });
  return { id, ref, data: result };
}

async function ensurePdf(db, bucket, record) {
  if (record.data.status === 'issued') return record.data;
  if (!['preparing', 'generation_failed'].includes(record.data.status)) throw new Error('Invoice status requires manual review.');
  const path = `invoices/${record.data.invoice.serviceMonth}/${record.id}.pdf`;
  const file = bucket.file(path);
  try {
    const pdf = await renderInvoicePdf(record.data.invoice);
    try {
      await file.save(pdf, { resumable: false, preconditionOpts: { ifGenerationMatch: 0 },
        metadata: { contentType: 'application/pdf', cacheControl: 'private, no-store' } });
    } catch (error) {
      if (error?.code !== 412) throw error; // A previous attempt already stored the immutable PDF.
    }
    const batch = db.batch();
    batch.update(record.ref, { status: 'issued', storagePath: path, pdfBytes: pdf.length,
      issuedAt: FieldValue.serverTimestamp(), lastError: FieldValue.delete() });
    batch.set(db.doc('documents/invoice-' + record.id), { type: 'invoice', invoiceId: record.id,
      customerId: record.data.invoice.customerId, storagePath: path, createdAt: FieldValue.serverTimestamp() }, { merge: true });
    batch.set(db.doc('audit_logs/invoice-issued-' + record.id), { type: 'invoice_issued', invoiceId: record.id,
      number: record.data.invoice.number, customerId: record.data.invoice.customerId,
      serviceMonth: record.data.invoice.serviceMonth, billingException: record.data.invoice.billingException,
      createdAt: FieldValue.serverTimestamp() }, { merge: true });
    await batch.commit();
    return { ...record.data, status: 'issued', storagePath: path };
  } catch (error) {
    await record.ref.update({ status: 'generation_failed', lastError: safeFailure(error), failedAt: FieldValue.serverTimestamp() }).catch(() => {});
    throw error;
  }
}

async function sendOnce(db, bucket, record, data, config) {
  if (data.emailStatus !== 'not_sent') return data.emailStatus;
  const logRef = db.collection('email_logs').doc();
  const claimed = await db.runTransaction(async tx => {
    const current = await tx.get(record.ref);
    if (current.data()?.status !== 'issued' || current.data()?.emailStatus !== 'not_sent') return false;
    tx.update(record.ref, { emailStatus: 'sending', emailLogId: logRef.id, emailAttemptCount: FieldValue.increment(1) });
    tx.create(logRef, { type: 'issued_invoice', invoiceId: record.id, recipient: data.invoice.customer.email,
      status: 'sending', createdAt: FieldValue.serverTimestamp() });
    return true;
  });
  if (!claimed) return (await record.ref.get()).data()?.emailStatus || 'unknown';
  let gmailMessageId;
  try {
    const [pdf] = await bucket.file(data.storagePath).download();
    gmailMessageId = await sendInvoiceWithGmail(config, { recipient: data.invoice.customer.email, invoice: data.invoice, pdf });
  } catch (error) {
    const message = safeFailure(error);
    console.error('Invoice Gmail send failed:', record.id, message);
    const batch = db.batch();
    batch.update(record.ref, { emailStatus: 'failed', lastError: message });
    batch.update(logRef, { status: 'failed', error: message, failedAt: FieldValue.serverTimestamp() });
    await batch.commit();
    throw new Error(message);
  }
  const batch = db.batch();
  batch.update(record.ref, { emailStatus: 'accepted_by_gmail', emailedAt: FieldValue.serverTimestamp(),
    gmailMessageId, lastError: FieldValue.delete() });
  batch.update(logRef, { status: 'accepted_by_gmail', gmailMessageId, acceptedAt: FieldValue.serverTimestamp() });
  await batch.commit(); // If this fails, leave "sending" for manual review; never resend automatically.
  return 'accepted_by_gmail';
}

export async function runBillingMonth(db, { serviceMonth, dryRun = false, source = 'manual', now = new Date(), gmailConfig = null, cutoffOverride = false }) {
  if (!validServiceMonth(serviceMonth)) throw new Error('Choose a valid service month.');
  if (cutoffOverride && (serviceMonth !== '2026-12' || source !== 'manual-december-override'))
    throw new Error('The after-25 cutoff exception is only authorized for the manual December 2026 run.');
  const today = billingDate(now);
  if (serviceMonth > today.slice(0, 7)) throw new Error('Future service months cannot be issued.');
  const [subscriptions, settingsDoc] = await Promise.all([
    db.collection('subscriptions').where('status', '==', 'active').get(), db.doc('business_settings/default').get()
  ]);
  if (!settingsDoc.exists) throw new Error('Business settings are missing.');
  const settings = settingsDoc.data();
  const sacCode = settings.defaultSacCode;
  const sac = sacCode ? (await db.doc('billingMasters/sac-' + sacCode).get()).data() : null;
  const candidates = subscriptions.docs.sort((a, b) => a.id.localeCompare(b.id));
  const eligible = [];
  const skipped = [];
  for (const doc of candidates) {
    const reason = invoiceEligibility(doc.data(), serviceMonth, { cutoffOverride });
    if (reason) skipped.push({ customerId: doc.id, reason });
    else eligible.push({ customerId: doc.id, email: doc.data().email });
  }
  if (dryRun) {
    const existing = await Promise.all(eligible.map(async item => {
      const doc = await db.doc('invoices/' + invoiceDocumentId(item.customerId, serviceMonth)).get();
      if (doc.exists) return { ...item, status: doc.data().status, emailStatus: doc.data().emailStatus || null };
      try {
        const customer = await db.doc('customers/' + item.customerId).get();
        buildIssuedInvoiceSnapshot({ customer: customer.data(), subscription: candidates.find(candidate => candidate.id === item.customerId).data(),
          settings, sac, customerId: item.customerId, serviceMonth, issueDate: today,
          number: issuedInvoiceNumber(settings.invoiceNumberPrefix, financialYearCode(today.slice(0, 7)), 1),
          generatedAt: now.toISOString(), cutoffOverride });
        return { ...item, status: 'ready_to_issue', emailStatus: null };
      } catch (error) { return { ...item, status: 'blocked', reason: safeFailure(error), emailStatus: null }; }
    }));
    return { serviceMonth, source, dryRun: true, cutoffOverride, eligible: existing, skipped };
  }
  if (!gmailConfig?.clientId || !gmailConfig?.clientSecret || !gmailConfig?.refreshToken || !gmailConfig?.sender)
    throw new Error('Gmail sender is not configured.');
  const bucket = getStorage().bucket(bucketName);
  if (!(await bucket.exists())[0]) throw new Error('Invoice PDF storage bucket is missing.');
  const runRef = db.collection('billing_runs').doc();
  await runRef.create({ serviceMonth, source, cutoffOverride, status: 'running', startedAt: FieldValue.serverTimestamp(), eligibleCount: eligible.length });
  const results = [];
  for (const candidate of eligible) {
    try {
      const record = await prepareInvoice(db, { customerId: candidate.customerId, serviceMonth, settings, sac, issueDate: today, cutoffOverride });
      const data = await ensurePdf(db, bucket, record);
      const emailStatus = await sendOnce(db, bucket, record, data, gmailConfig);
      results.push({ customerId: candidate.customerId, invoiceNumber: data.invoice.number, status: data.status, emailStatus });
    } catch (error) {
      console.error('Billing customer failed:', candidate.customerId, error?.message || 'Unknown error');
      results.push({ customerId: candidate.customerId, status: 'failed', error: safeFailure(error) });
    }
  }
  const failedCount = results.filter(item => item.status === 'failed' || item.emailStatus !== 'accepted_by_gmail').length +
    skipped.filter(item => item.reason === 'Subscription start date needs review.').length;
  const summary = { serviceMonth, source, dryRun: false, cutoffOverride, eligibleCount: eligible.length, skipped,
    results, failedCount, completedAt: FieldValue.serverTimestamp() };
  await runRef.update({ ...summary, status: failedCount ? 'needs_review' : 'complete' });
  return { ...summary, runId: runRef.id, completedAt: undefined };
}

export function createProductionInvoiceFunctions({ db, requireCurrentAdmin }) {
  const runInvoiceMonth = onCall(runtime, async request => {
    await requireCurrentAdmin(request);
    const serviceMonth = request.data?.serviceMonth;
    const dryRun = request.data?.dryRun === true;
    try { return await runBillingMonth(db, { serviceMonth, dryRun, gmailConfig: dryRun ? null : gmailOAuthConfig.value() }); }
    catch (error) { throw new HttpsError('failed-precondition', error.message); }
  });
  const scheduledInvoiceRun = onSchedule({ ...runtime, schedule: '0 10 25 * *', timeZone: 'Asia/Kolkata', retryCount: 0 }, async () => {
    const today = billingDate();
    if (!today.endsWith('-25')) throw new Error('Scheduled invoice run invoked outside the 25th in Asia/Kolkata.');
    const result = await runBillingMonth(db, { serviceMonth: today.slice(0, 7), source: 'scheduled', gmailConfig: gmailOAuthConfig.value() });
    if (result.failedCount) throw new Error(`${result.failedCount} invoices need billing review. Run ${result.runId}.`);
  });
  const retryInvoiceEmail = onCall(runtime, async request => {
    await requireCurrentAdmin(request);
    const invoiceId = typeof request.data?.invoiceId === 'string' ? request.data.invoiceId.trim() : '';
    if (!invoiceId || invoiceId.length > 120) throw new HttpsError('invalid-argument', 'Choose an invoice to retry.');
    const ref = db.doc('invoices/' + invoiceId);
    const snapshot = await ref.get();
    if (!snapshot.exists) throw new HttpsError('not-found', 'Invoice not found.');
    const current = snapshot.data();
    if (current.status !== 'issued' || current.emailStatus !== 'failed')
      throw new HttpsError('failed-precondition', 'Only an issued invoice with a confirmed failed email can be retried.');
    await ref.update({ emailStatus: 'not_sent', lastError: FieldValue.delete(), retryRequestedAt: FieldValue.serverTimestamp() });
    try {
      const data = { ...current, emailStatus: 'not_sent' };
      const status = await sendOnce(db, getStorage().bucket(bucketName), { id: invoiceId, ref, data }, data, gmailOAuthConfig.value());
      return { ok: true, status };
    } catch (error) {
      throw new HttpsError('unavailable', error.message || 'Invoice email could not be retried.');
    }
  });
  return { runInvoiceMonth, scheduledInvoiceRun, retryInvoiceEmail };
}
