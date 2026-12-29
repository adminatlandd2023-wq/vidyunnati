import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoiceTestSnapshot, financialYearCode, firstBillableMonth, servicePeriod, testInvoiceNumber } from './invoice-test-policy.js';
import { renderInvoiceTestPdf } from './invoice-pdf.js';
import { buildTestInvoiceMessage } from './gmail-delivery.js';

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
