import { priceForServiceMonth } from './billing-policy.js';

const MONTH_PATTERN = /^(20\d{2})-(0[1-9]|1[0-2])$/;

export function validServiceMonth(value) {
  return typeof value === 'string' && MONTH_PATTERN.test(value);
}

export function firstBillableMonth(startDate) {
  if (typeof startDate !== 'string' || !/^20\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(startDate)) return null;
  if (new Date(`${startDate}T00:00:00Z`).toISOString().slice(0, 10) !== startDate) return null;
  const month = startDate.slice(0, 7);
  if (Number(startDate.slice(8)) <= 25) return month;
  const next = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 1));
  return next.toISOString().slice(0, 7);
}

export function servicePeriod(month, dueDay = 5) {
  if (!validServiceMonth(month)) throw new Error('Choose a valid service month.');
  const year = Number(month.slice(0, 4));
  const index = Number(month.slice(5)) - 1;
  const start = new Date(Date.UTC(year, index, 1));
  const end = new Date(Date.UTC(year, index + 1, 0));
  const due = new Date(Date.UTC(year, index + 1, dueDay));
  return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10),
    illustrativeIssueDate: `${month}-25`, dueDate: due.toISOString().slice(0, 10) };
}

export function financialYearCode(month) {
  if (!validServiceMonth(month)) throw new Error('Choose a valid service month.');
  const year = Number(month.slice(0, 4));
  const startYear = Number(month.slice(5)) >= 4 ? year : year - 1;
  return String(startYear).slice(-2) + String(startYear + 1).slice(-2);
}

export function testInvoiceNumber(prefix, financialYear, sequence) {
  if (!/^[A-Z0-9-]{2,20}$/.test(prefix) || !/^\d{4}$/.test(financialYear) || !Number.isSafeInteger(sequence) || sequence < 1)
    throw new Error('Invoice numbering settings are incomplete.');
  return `TEST-${prefix}/${financialYear}/${String(sequence).padStart(4, '0')}`;
}

export function issuedInvoiceNumber(prefix, financialYear, sequence) {
  if (!/^[A-Z0-9-]{2,20}$/.test(prefix) || !/^\d{4}$/.test(financialYear) || !Number.isSafeInteger(sequence) || sequence < 1)
    throw new Error('Invoice numbering settings are incomplete.');
  return `${prefix}/${financialYear}/${String(sequence).padStart(3, '0')}`;
}

function buildInvoiceSnapshot({ customer, subscription, settings, sac, customerId, serviceMonth, number, generatedAt, issueDate, test, cutoffOverride = false }) {
  if (!validServiceMonth(serviceMonth)) throw new Error('Choose a valid service month.');
  const firstMonth = firstBillableMonth(subscription?.startDate);
  if (!firstMonth) throw new Error('Review the subscription start date before testing an invoice.');
  const overrideApplied = !test && cutoffOverride === true && serviceMonth === '2026-12' &&
    subscription.startDate?.slice(0, 7) === serviceMonth && serviceMonth < firstMonth;
  if (serviceMonth < firstMonth && !overrideApplied) throw new Error(`The first billable month is ${firstMonth}.`);
  const present = value => typeof value === 'string' && !!value.trim() && value.trim() !== 'TO BE PROVIDED';
  if (!present(customer?.email) || !present(customer?.billingName) || !present(customer?.billingAddress?.line1) ||
      !present(customer?.billingAddress?.city) || !present(customer?.billingAddress?.stateProvince) ||
      !present(customer?.billingAddress?.postalCode) || !present(customer?.billingAddress?.country) ||
      !present(customer?.servicesCountry))
    throw new Error('Complete the customer billing details before testing an invoice.');
  if (!settings?.legalEntityName || !settings?.registeredAddress || !settings?.pan ||
      !settings?.bankName || !settings?.bankAccountNumber || !settings?.ifscCode ||
      !settings?.invoiceNumberPrefix)
    throw new Error('Complete Business settings before testing an invoice.');
  if (!sac?.code) throw new Error('Configure the SAC master before testing an invoice.');
  if (!test && settings.gstRegistrationStatus?.toLowerCase() !== 'unregistered')
    throw new Error('Automatic invoicing requires a reviewed tax setup for the current GST status.');
  if (!test && (subscription.status !== 'active' || subscription.billingFrequency !== 'Monthly' || subscription.billingCycle !== 'Calendar month' || subscription.billingTiming !== 'Arrears'))
    throw new Error('Only active monthly calendar subscriptions billed in arrears can be invoiced.');
  const price = priceForServiceMonth(subscription, serviceMonth);
  if (!Number.isSafeInteger(price.monthlyFeeMinor) || price.monthlyFeeMinor < 0)
    throw new Error('The monthly price is invalid.');
  const period = servicePeriod(serviceMonth, Number(subscription.paymentDueDay || 5));
  return {
    test, number, financialYear: financialYearCode(test ? serviceMonth : issueDate.slice(0, 7)), customerId,
    billingException: overrideApplied ? 'User-approved December 2026 after-25 cutoff exception' : null,
    subscriptionId: subscription.subscriptionId, serviceMonth,
    servicePeriodStart: period.start, servicePeriodEnd: period.end,
    illustrativeIssueDate: period.illustrativeIssueDate, issueDate: test ? null : issueDate, dueDate: period.dueDate,
    generatedAt, quantity: 1, unit: 'Month', currency: price.currency,
    unitPriceMinor: price.monthlyFeeMinor, discountMinor: 0, subtotalMinor: price.monthlyFeeMinor,
    taxAmountMinor: 0, totalMinor: price.monthlyFeeMinor,
    taxTreatment: settings.gstRegistrationStatus || 'Unregistered',
    sacCode: sac.code, sacDescription: sac.description || '', sacVerified: sac.verified === true,
    serviceDescription: settings.defaultServiceDescription || 'Online educational services',
    customer: { email: customer.email, billingName: customer.billingName,
      legalName: customer.legalName || customer.billingName, billingAddress: { ...customer.billingAddress },
      countryOfResidence: customer.countryOfResidence || '', servicesCountry: customer.servicesCountry },
    business: { legalEntityName: settings.legalEntityName, entityConstitution: settings.entityConstitution || '',
      registeredAddress: settings.registeredAddress, pan: settings.pan, businessEmail: settings.businessEmail || '',
      authorisedSignatory: settings.authorisedSignatory || '', gstRegistrationStatus: settings.gstRegistrationStatus || '',
      gstin: settings.gstin || '', bankName: settings.bankName, bankAccountNumber: settings.bankAccountNumber,
      ifscCode: settings.ifscCode, bankBranchAddress: settings.bankBranchAddress || '',
      defaultPurposeCode: settings.defaultPurposeCode || '' }
  };
}

export function buildInvoiceTestSnapshot(args) {
  return buildInvoiceSnapshot({ ...args, issueDate: args.generatedAt.slice(0, 10), test: true });
}

export function buildIssuedInvoiceSnapshot(args) {
  if (!/^20\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(args.issueDate))
    throw new Error('Invoice issue date is invalid.');
  return buildInvoiceSnapshot({ ...args, test: false });
}
