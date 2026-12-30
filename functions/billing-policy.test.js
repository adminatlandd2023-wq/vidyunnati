import test from 'node:test';
import assert from 'node:assert/strict';
import {
  customerDetailsForApproval, subscriptionDetailsForApproval, monthlyTermsForCountry,
  pricingTermsWithChange, priceForServiceMonth, invoicePreviewForCustomer, escapeInvoiceHtml, missingRequiredCustomerFields
} from './billing-policy.js';

const email = 'learner@example.com';
const defaults = {
  monthlyFeeMinor: 80000, currency: 'USD', billingFrequency: 'Monthly',
  billingCycle: 'Calendar month', billingTiming: 'Arrears', paymentDueDay: 5
};

test('restoring access preserves corrected customer billing data and original onboarding date', () => {
  const existing = {
    uid: 'old-uid', legalName: 'Correct Legal Name', billingName: 'Correct Billing Name',
    billingAddress: { line1: 'Corrected street', city: 'Dallas' },
    servicesCountry: 'United States', onboardingDate: '2026-12-01'
  };
  const patch = customerDetailsForApproval(existing, {}, { uid: 'new-uid', emailVerified: true }, email, '2027-06-01');
  assert.deepEqual(patch, { uid: 'new-uid', emailVerified: true });
  assert.deepEqual({ ...existing, ...patch }.billingAddress, existing.billingAddress);
  assert.equal({ ...existing, ...patch }.onboardingDate, '2026-12-01');
});

test('customer supplied text is escaped before entering a test email', () => {
  assert.equal(escapeInvoiceHtml('<img src=x onerror="bad">'), '&lt;img src=x onerror=&quot;bad&quot;&gt;');
});

test('server-required billing fields cannot be skipped by bypassing the form', () => {
  assert.deepEqual(missingRequiredCustomerFields({ legalName: 'A', billingName: 'A' }),
    ['billingAddressLine1', 'city', 'stateProvince', 'postalCode', 'country']);
  assert.deepEqual(missingRequiredCustomerFields({ legalName: 'A', billingName: 'A', billingAddressLine1: '1 Main St', city: 'Dallas', stateProvince: 'TX', postalCode: '75001', country: 'US' }), []);
});
test('trial requests only require identity and country while monthly pricing follows country', () => {
  assert.deepEqual(missingRequiredCustomerFields({ legalName: 'A', country: 'India' }, 'trial'), []);
  assert.deepEqual(monthlyTermsForCountry('India'), { monthlyFeeMinor: 200000, currency: 'INR' });
  assert.deepEqual(monthlyTermsForCountry('United States'), { monthlyFeeMinor: 80000, currency: 'USD' });
});
test('trial approval creates a 30-day free subscription period', () => {
  const started = new Date('2027-01-01T10:00:00Z');
  const subscription = subscriptionDetailsForApproval(null, defaults, 'CUST-0001', email, '2027-01-01', '2027-01-01', false, 'trial', started);
  assert.equal(subscription.tier, 'trial');
  assert.equal(subscription.monthlyFeeMinor, 0);
  assert.equal(subscription.trialEndsAt.toISOString(), '2027-01-31T10:00:00.000Z');
});

test('a new approval creates customer billing details and an active subscription', () => {
  const request = {
    legalName: 'Learner Name', billingName: 'Business Name', billingAddressLine1: 'Main Street',
    city: 'Dallas', stateProvince: 'Texas', postalCode: '75001', country: 'United States',
    servicesCountry: 'United States'
  };
  const customer = customerDetailsForApproval(null, request, null, email, '2027-06-15');
  assert.equal(customer.billingName, 'Business Name');
  assert.equal(customer.billingAddress.line1, 'Main Street');
  assert.equal(customer.onboardingDate, '2027-06-15');
  const subscription = subscriptionDetailsForApproval(null, defaults, 'CUST-0001', email, '2027-06-15', '2027-06-15', false);
  assert.equal(subscription.status, 'active');
  assert.equal(subscription.startDate, '2027-06-15');
  assert.deepEqual(subscription.pricingTerms, [{ effectiveFrom: '2027-06-15', monthlyFeeMinor: 80000, currency: 'USD' }]);
});

test('restoring a subscription keeps its start date and negotiated prices', () => {
  const existing = {
    status: 'revoked', startDate: '2026-12-01', monthlyFeeMinor: 80000,
    pricingTerms: [{ effectiveFrom: '2026-12-01', monthlyFeeMinor: 80000, currency: 'USD' },
      { effectiveFrom: '2027-06-01', monthlyFeeMinor: 90000, currency: 'USD' }]
  };
  const patch = subscriptionDetailsForApproval(existing, defaults, 'CUST-0001', email, '2027-07-01', '2027-07-01', false);
  assert.deepEqual(patch, { email, status: 'active' });
  assert.equal({ ...existing, ...patch }.startDate, '2026-12-01');
  assert.deepEqual({ ...existing, ...patch }.pricingTerms, existing.pricingTerms);
});

test('future price starts in its service month, even if the cached amount is old', () => {
  const subscription = { currency: 'USD', monthlyFeeMinor: 80000,
    pricingTerms: [{ effectiveFrom: '2026-12-01', monthlyFeeMinor: 80000, currency: 'USD' }]
  };
  const terms = pricingTermsWithChange(subscription, '2027-06-01', 900);
  const updated = { ...subscription, pricingTerms: terms };
  assert.equal(priceForServiceMonth(updated, '2027-05').monthlyFeeMinor, 80000);
  assert.equal(priceForServiceMonth(updated, '2027-06').monthlyFeeMinor, 90000);
  assert.equal(priceForServiceMonth(updated, '2027-07').monthlyFeeMinor, 90000);
  assert.equal(subscription.pricingTerms.length, 1);
  assert.deepEqual(pricingTermsWithChange(updated, '2027-06-01', 950).map(term => term.monthlyFeeMinor), [80000, 95000]);
});

test('a zero fee stays zero and decimal fees are stored as whole cents', () => {
  const subscription = { currency: 'USD', monthlyFeeMinor: 80000, pricingTerms: [] };
  const free = { ...subscription, pricingTerms: pricingTermsWithChange(subscription, '2027-06-01', 0) };
  assert.equal(priceForServiceMonth(free, '2027-06').monthlyFeeMinor, 0);
  const paid = { ...free, pricingTerms: pricingTermsWithChange(free, '2027-07-01', 899.99) };
  assert.equal(priceForServiceMonth(paid, '2027-07').monthlyFeeMinor, 89999);
});

test('invoice preview uses the service-month price and the following month due date', () => {
  const subscription = { currency: 'USD', monthlyFeeMinor: 80000,
    pricingTerms: [{ effectiveFrom: '2026-12-01', monthlyFeeMinor: 80000, currency: 'USD' },
      { effectiveFrom: '2027-06-01', monthlyFeeMinor: 90000, currency: 'USD' }]
  };
  const customer = { email, billingName: 'Business Name' };
  const may = invoicePreviewForCustomer(customer, subscription, 'CUST-0001', { year: '2027', month: '05' });
  const june = invoicePreviewForCustomer(customer, subscription, 'CUST-0001', { year: '2027', month: '06' });
  assert.equal(may.amount, 800);
  assert.equal(june.amount, 900);
  assert.equal(june.dueDate, '2027-07-05');
  assert.equal(june.recipient, email);
  assert.equal(june.test, true);
  assert.equal(invoicePreviewForCustomer(customer, subscription, 'CUST-0001', { year: '2027', month: '12' }).dueDate, '2028-01-05');
});
