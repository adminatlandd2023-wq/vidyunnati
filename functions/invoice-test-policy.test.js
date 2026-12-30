import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoiceTestSnapshot, buildIssuedInvoiceSnapshot, financialYearCode, firstBillableMonth, issuedInvoiceNumber, servicePeriod, testInvoiceNumber } from './invoice-test-policy.js';
import { renderInvoicePdf, renderInvoiceTestPdf } from './invoice-pdf.js';
import { buildInvoiceMessage, buildTestInvoiceMessage } from './gmail-delivery.js';
import { buildMembershipTestMessage } from './gmail-delivery.js';
import { billingDate, invoiceDocumentId, invoiceEligibility, runBillingMonth } from './invoice-production.js';

const customer = { email: 'learner@example.com', legalName: 'Learner Name', billingName: 'Learner Name',
  billingAddress: { line1: '1 Main Street', city: 'Dallas', stateProvince: 'Texas', postalCode: '75001', country: 'United States' },
  countryOfResidence: 'United States', servicesCountry: 'United States' };
const subscription = { subscriptionId: 'SUB-0001', startDate: '2026-12-26', paymentDueDay: 5, currency: 'USD',
  monthlyFeeMinor: 80000, pricingTerms: [
    { effectiveFrom: '2026-12-26', currency: 'USD', monthlyFeeMinor: 80000 },
    { effectiveFrom: '2027-06-01', currency: 'USD', monthlyFeeMinor: 90000 }
  ] };
const settings = { legalEntityName: 'SA HUF', registeredAddress: '61 Example Road, Chennai', pan: 'ABCDE1234F',
  bankName: 'Example Bank', bankAccountNumber: '12345678', ifscCode: 'EXAM0000001', invoiceNumberPrefix: 'SAHUF',
  gstRegistrationStatus: 'Unregistered', defaultServiceDescription: 'Online educational services' };
const args = { customer, subscription, settings, sac: { code: '999293', description: 'Commercial training', verified: false },
  customerId: 'CUST-0001', number: 'TEST-SAHUF/2627/0001', generatedAt: '2026-12-29T10:00:00.000Z' };

test('membership after the 25th has a free remainder and month-end due dates roll over', () => {
  assert.equal(firstBillableMonth('2026-12-25'), '2026-12');
  assert.equal(firstBillableMonth('2026-12-26'), '2027-01');
  assert.equal(firstBillableMonth('2027-02-31'), null);
  assert.equal(servicePeriod('2026-12').dueDate, '2027-01-05');
  assert.equal(servicePeriod('2027-02').end, '2027-02-28');
  assert.equal(financialYearCode('2027-03'), '2627');
  assert.equal(financialYearCode('2027-04'), '2728');
  assert.equal(testInvoiceNumber('SAHUF', '2627', 2), 'TEST-SAHUF/2627/0002');
});

test('test snapshot blocks free months and preserves future monthly prices', () => {
  assert.throws(() => buildInvoiceTestSnapshot({ ...args, serviceMonth: '2026-12' }), /first billable month is 2027-01/);
  const may = buildInvoiceTestSnapshot({ ...args, serviceMonth: '2027-05' });
  const june = buildInvoiceTestSnapshot({ ...args, serviceMonth: '2027-06' });
  assert.equal(may.totalMinor, 80000);
  assert.equal(june.totalMinor, 90000);
  assert.equal(june.dueDate, '2027-07-05');
  assert.equal(june.test, true);
  assert.equal(june.customer.billingAddress.line1, '1 Main Street');
  assert.throws(() => buildInvoiceTestSnapshot({ ...args, customer: { ...customer, billingAddress: { ...customer.billingAddress, stateProvince: 'TO BE PROVIDED' } }, serviceMonth: '2027-06' }), /Complete the customer billing details/);
});

test('renders a PDF and attaches those exact bytes to a test MIME message', async () => {
  const invoice = buildInvoiceTestSnapshot({ ...args, serviceMonth: '2027-05' });
  const pdf = await renderInvoiceTestPdf(invoice);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.ok(pdf.length > 1000);
  assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g) || []).length, 1);
  const raw = Buffer.from(buildTestInvoiceMessage({ sender: 'admin@example.com', recipient: 'test@example.com', invoice, pdf }), 'base64url').toString();
  assert.match(raw, /Subject: TEST invoice preview TEST-SAHUF\/2627\/0001/);
  assert.match(raw, /Content-Type: application\/pdf/);
  assert.ok(raw.includes(pdf.toString('base64').slice(0, 76)));
  assert.match(raw, /To: test@example.com/);
});

test('membership email previews are clearly labeled and personalized', () => {
  const account = buildMembershipTestMessage({ kind: 'account_creation', recipient: 'learner@example.com', name: 'Learner Example' });
  assert.match(account.subject, /^TEST:/);
  assert.match(account.html, /Learner Example/);
  assert.match(account.html, /TEST ONLY/);
  const approval = buildMembershipTestMessage({ kind: 'access_approval', recipient: 'learner@example.com', name: 'Learner Example', tier: 'trial', startDate: '2027-01-01' });
  assert.match(approval.subject, /access is approved/);
  assert.match(approval.html, /trial/);
  assert.match(approval.html, /2027-01-01/);
});

test('production invoices use a separate financial-year sequence and actual issue date', async () => {
  const number = issuedInvoiceNumber('SAHUF', '2627', 1);
  const invoice = buildIssuedInvoiceSnapshot({ ...args, subscription: { ...subscription, startDate: '2026-12-25', status: 'active',
    billingFrequency: 'Monthly', billingCycle: 'Calendar month', billingTiming: 'Arrears' },
    serviceMonth: '2026-12', number, issueDate: '2026-12-29' });
  assert.equal(number, 'SAHUF/2627/001');
  assert.equal(invoice.test, false);
  assert.equal(invoice.issueDate, '2026-12-29');
  assert.equal(invoice.dueDate, '2027-01-05');
  const pdf = await renderInvoicePdf(invoice);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g) || []).length, 1);
  const mime = Buffer.from(buildInvoiceMessage({ sender: 'admin@example.com', recipient: 'learner@example.com', invoice, pdf }), 'base64url').toString();
  assert.match(mime, /Subject: Your Vidyunnati invoice SAHUF\/2627\/001 - December 2026/);
  assert.ok(mime.includes(pdf.toString('base64').slice(0, 76)));
  assert.doesNotMatch(mime, /Subject: TEST/);
});

test('production billing excludes after-25 starts and is stable under reruns', () => {
  const active = { ...subscription, status: 'active' };
  assert.equal(invoiceEligibility(active, '2026-12'), 'First billable month is 2027-01.');
  assert.equal(invoiceEligibility({ ...active, startDate: '2026-12-25' }, '2026-12'), null);
  assert.equal(invoiceEligibility({ ...active, startDate: null }, '2026-12'), 'Subscription start date needs review.');
  assert.equal(invoiceEligibility({ ...subscription, status: 'revoked' }, '2026-12'), 'Subscription is not active.');
  assert.equal(invoiceDocumentId('CUST-0003', '2026-12'), 'CUST-0003_2026-12');
  assert.equal(billingDate(new Date('2026-12-24T20:00:00Z')), '2026-12-25');
});

test('the approved December cutoff exception does not change later monthly eligibility', () => {
  const active = { ...subscription, status: 'active', billingFrequency: 'Monthly', billingCycle: 'Calendar month', billingTiming: 'Arrears' };
  assert.equal(invoiceEligibility(active, '2026-12'), 'First billable month is 2027-01.');
  assert.equal(invoiceEligibility(active, '2026-12', { cutoffOverride: true }), null);
  assert.equal(invoiceEligibility(active, '2027-01'), null);
  const invoice = buildIssuedInvoiceSnapshot({ ...args, subscription: active, serviceMonth: '2026-12',
    number: 'SAHUF/2627/003', issueDate: '2026-12-29', cutoffOverride: true });
  assert.match(invoice.billingException, /December 2026/);
  assert.throws(() => buildIssuedInvoiceSnapshot({ ...args, subscription: active, serviceMonth: '2026-12',
    number: 'SAHUF/2627/003', issueDate: '2026-12-29' }), /first billable month/);
});

test('the cutoff exception cannot be used by scheduled or later-month billing', async () => {
  await assert.rejects(runBillingMonth({}, { serviceMonth: '2026-12', source: 'scheduled', cutoffOverride: true }), /only authorized/);
  await assert.rejects(runBillingMonth({}, { serviceMonth: '2027-01', source: 'manual-december-override', cutoffOverride: true }), /only authorized/);
});
