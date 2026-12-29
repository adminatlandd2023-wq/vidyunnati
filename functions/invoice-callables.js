import { FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { defineJsonSecret } from 'firebase-functions/params';
import { buildInvoiceTestSnapshot, financialYearCode, testInvoiceNumber, validServiceMonth } from './invoice-test-policy.js';
import { renderInvoiceTestPdf } from './invoice-pdf.js';
import { sendTestInvoiceWithGmail } from './gmail-delivery.js';

const gmailOAuthConfig = defineJsonSecret('GMAIL_OAUTH_CONFIG');
const invoiceOptions = { region: 'asia-south1', cpu: 'gcf_gen1', maxInstances: 2 };
const invoiceBucket = 'vidyunnati.firebasestorage.app';
const required = (value, max) => {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new HttpsError('invalid-argument', 'Invalid input.');
  return value.trim();
};

export function createInvoiceTestCallables({ db, requireCurrentAdmin, options }) {
  const sendInvoicePreview = onCall({ ...options, ...invoiceOptions }, async request => {
    const caller = await requireCurrentAdmin(request);
    const customerId = required(request.data?.customerId, 40);
    const serviceMonth = required(request.data?.serviceMonth, 7);
    if (!validServiceMonth(serviceMonth)) throw new HttpsError('invalid-argument', 'Choose a valid service month.');
    const bucket = getStorage().bucket(invoiceBucket);
    if (!(await bucket.exists())[0]) throw new HttpsError('failed-precondition', 'Invoice PDF storage is not configured yet. Create the Firebase Storage bucket.');
    const [customerSnapshot, subscriptionSnapshot, settingsSnapshot] = await Promise.all([
      db.doc('customers/' + customerId).get(), db.doc('subscriptions/' + customerId).get(), db.doc('business_settings/default').get()
    ]);
    if (!customerSnapshot.exists || !subscriptionSnapshot.exists) throw new HttpsError('not-found', 'Customer subscription not found.');
    const customer = customerSnapshot.data();
    const subscription = subscriptionSnapshot.data();
    const settings = settingsSnapshot.data();
    const sacCode = settings?.defaultSacCode || subscription.sacCode;
    const sac = sacCode ? (await db.doc('billingMasters/sac-' + sacCode).get()).data() : null;
    const financialYear = financialYearCode(serviceMonth);
    const sequence = db.doc('billingSequences/test-invoice-' + financialYear);
    const testRef = db.collection('invoice_tests').doc();
    const generatedAt = new Date().toISOString();
    let invoice;
    await db.runTransaction(async tx => {
      const sequenceSnapshot = await tx.get(sequence);
      const next = Number(sequenceSnapshot.data()?.next || 1);
      const number = testInvoiceNumber(settings?.invoiceNumberPrefix || '', financialYear, next);
      try { invoice = buildInvoiceTestSnapshot({ customer, subscription, settings, sac, customerId, serviceMonth, number, generatedAt }); }
      catch (error) { throw new HttpsError('failed-precondition', error.message); }
      tx.set(sequence, { next: next + 1, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
      tx.create(testRef, { invoice, status: 'generating', createdBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
    });
    try {
      const pdf = await renderInvoiceTestPdf(invoice);
      const storagePath = `invoice-tests/${testRef.id}.pdf`;
      await bucket.file(storagePath).save(pdf, { resumable: false, metadata: { contentType: 'application/pdf', cacheControl: 'private, no-store' } });
      const batch = db.batch();
      batch.update(testRef, { status: 'ready', storagePath, pdfBytes: pdf.length, readyAt: FieldValue.serverTimestamp() });
      batch.create(db.doc('documents/test-' + testRef.id), { type: 'invoice_test', testId: testRef.id, customerId, storagePath, createdBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
      await batch.commit();
      return { ok: true, preview: { previewId: testRef.id, number: invoice.number, customerId,
        recipient: customer.email, customerName: customer.billingName, servicePeriod: serviceMonth,
        currency: invoice.currency, amount: invoice.totalMinor / 100, dueDate: invoice.dueDate, test: true,
        pdfBase64: pdf.toString('base64') } };
    } catch (error) {
      console.error('Invoice test PDF generation failed:', error?.message || 'Unknown error');
      await testRef.update({ status: 'failed', failedAt: FieldValue.serverTimestamp() }).catch(() => {});
      throw new HttpsError('internal', 'The test PDF could not be stored. Try again or check the function logs.');
    }
  });

  const sendInvoiceTestEmail = onCall({ ...options, ...invoiceOptions, secrets: [gmailOAuthConfig] }, async request => {
    const caller = await requireCurrentAdmin(request);
    const previewId = required(request.data?.previewId, 100);
    const recipient = required(request.data?.recipient, 320).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) throw new HttpsError('invalid-argument', 'Enter a valid test recipient email.');
    const config = gmailOAuthConfig.value();
    if (!config?.clientId || !config?.clientSecret || !config?.refreshToken || !config?.sender)
      throw new HttpsError('failed-precondition', 'Gmail test delivery is not authorized yet.');
    const testRef = db.doc('invoice_tests/' + previewId);
    const logRef = db.collection('email_logs').doc();
    let test;
    await db.runTransaction(async tx => {
      const snapshot = await tx.get(testRef);
      if (!snapshot.exists || snapshot.data()?.createdBy !== caller.uid)
        throw new HttpsError('not-found', 'Invoice preview not found. Create a new preview.');
      test = snapshot.data();
      if (test.status !== 'ready') throw new HttpsError('failed-precondition', 'The PDF preview is not ready.');
      if (test.emailLogId) throw new HttpsError('failed-precondition', 'This test PDF was already sent or attempted. Generate a new preview to send again.');
      tx.update(testRef, { emailLogId: logRef.id, emailStatus: 'sending' });
      tx.create(logRef, { type: 'invoice_test', testId: previewId, recipient, status: 'sending', createdBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
    });
    let gmailMessageId;
    try {
      const [pdf] = await getStorage().bucket(invoiceBucket).file(test.storagePath).download();
      gmailMessageId = await sendTestInvoiceWithGmail(config, { recipient, invoice: test.invoice, pdf });
    } catch (error) {
      console.error('Invoice test Gmail delivery failed:', error?.message || 'Unknown error');
      const message = error?.response?.status === 401 ? 'Gmail authorization expired. Reconnect the sender account.' : 'Gmail could not accept the test email. Check the function logs and generate a new preview.';
      const batch = db.batch();
      batch.update(testRef, { emailStatus: 'failed' });
      batch.update(logRef, { status: 'failed', error: message, failedAt: FieldValue.serverTimestamp() });
      await batch.commit();
      throw new HttpsError('unavailable', message);
    }
    const batch = db.batch();
    batch.update(testRef, { emailStatus: 'accepted_by_gmail', emailedAt: FieldValue.serverTimestamp() });
    batch.update(logRef, { status: 'accepted_by_gmail', gmailMessageId, acceptedAt: FieldValue.serverTimestamp() });
    try { await batch.commit(); }
    catch (error) {
      console.error('Gmail accepted test email but logging failed:', error?.message || 'Unknown error');
      throw new HttpsError('internal', 'Gmail accepted the test email, but its status could not be saved. Check the recipient inbox before generating another preview.');
    }
    return { ok: true, mailId: logRef.id };
  });

  const getInvoiceTestEmailStatus = onCall({ ...options, ...invoiceOptions }, async request => {
    const caller = await requireCurrentAdmin(request);
    const mailId = required(request.data?.mailId, 100);
    const snapshot = await db.doc('email_logs/' + mailId).get();
    if (!snapshot.exists || snapshot.data()?.createdBy !== caller.uid || snapshot.data()?.type !== 'invoice_test')
      throw new HttpsError('not-found', 'Test email record not found.');
    return { status: snapshot.data().status, error: snapshot.data().error || null };
  });
  return { sendInvoicePreview, sendInvoiceTestEmail, getInvoiceTestEmailStatus };
}
