// Keep approval and pricing decisions independent of Firestore so they can be tested.
export function missingRequiredCustomerFields(details) {
  return ['legalName', 'billingName', 'billingAddressLine1', 'city', 'stateProvince', 'postalCode', 'country']
    .filter(name => !details[name]);
}
export function customerDetailsForApproval(existingCustomer, requested, account, requestedEmail, today) {
  if (existingCustomer) {
    return {
      uid: account?.uid || existingCustomer.uid || requested.uid || null,
      emailVerified: account ? !!account.emailVerified : !!existingCustomer.emailVerified
    };
  }
  const name = account?.displayName || requestedEmail.split('@')[0];
  return {
    uid: account?.uid || requested.uid || null,
    emailVerified: !!account?.emailVerified,
    onboardingDate: today,
    legalName: requested.legalName || name,
    billingName: requested.billingName || requested.legalName || name,
    phoneNumber: requested.phoneNumber || account?.phoneNumber || null,
    billingAddress: {
      line1: requested.billingAddressLine1 || 'TO BE PROVIDED',
      line2: requested.billingAddressLine2 || '',
      city: requested.city || 'TO BE PROVIDED',
      stateProvince: requested.stateProvince || 'TO BE PROVIDED',
      postalCode: requested.postalCode || 'TO BE PROVIDED',
      country: requested.country || 'TO BE PROVIDED',
      countryCode: requested.countryCode || ''
    },
    countryOfResidence: requested.countryOfResidence || requested.country || 'TO BE PROVIDED',
    servicesCountry: requested.servicesCountry || requested.country || 'TO BE PROVIDED'
  };
}

export function subscriptionDetailsForApproval(existingSubscription, defaults, customerId, requestedEmail, startDate, today, legacyMigration) {
  if (existingSubscription) return { email: requestedEmail, status: 'active' };
  const initialDate = startDate || today;
  return {
    subscriptionId: 'SUB-' + customerId.slice(5), customerId, email: requestedEmail,
    status: 'active', currency: defaults.currency, monthlyFeeMinor: defaults.monthlyFeeMinor,
    pricingTerms: [{ effectiveFrom: initialDate, monthlyFeeMinor: defaults.monthlyFeeMinor, currency: defaults.currency }],
    startDate, billingStartNeedsReview: legacyMigration && !startDate,
    endDate: null, billingFrequency: defaults.billingFrequency, billingCycle: defaults.billingCycle,
    billingTiming: defaults.billingTiming, paymentDueDay: defaults.paymentDueDay,
    sacCode: '999293', purposeCode: 'P1107'
  };
}

export function pricingTermsWithChange(subscription, effectiveFrom, monthlyFee) {
  const terms = Array.isArray(subscription.pricingTerms)
    ? subscription.pricingTerms.filter(term => term.effectiveFrom !== effectiveFrom)
    : [];
  terms.push({ effectiveFrom, monthlyFeeMinor: Math.round(monthlyFee * 100), currency: subscription.currency || 'USD' });
  return terms.sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom));
}

export function priceForServiceMonth(subscription, serviceMonth) {
  const applicable = (Array.isArray(subscription.pricingTerms) ? subscription.pricingTerms : [])
    .filter(term => term.effectiveFrom?.slice(0, 7) <= serviceMonth)
    .sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom))
    .at(-1);
  return {
    monthlyFeeMinor: applicable?.monthlyFeeMinor ?? subscription.monthlyFeeMinor ?? 0,
    currency: applicable?.currency || subscription.currency || 'USD'
  };
}

export function invoicePreviewForCustomer(customer, subscription, customerId, today) {
  const servicePeriod = `${today.year}-${today.month}`;
  const price = priceForServiceMonth(subscription, servicePeriod);
  return {
    customerId, recipient: customer.email, customerName: customer.billingName || customer.legalName,
    servicePeriod, currency: price.currency, amount: price.monthlyFeeMinor / 100,
    dueDate: new Date(Date.UTC(Number(today.year), Number(today.month), 5)).toISOString().slice(0, 10),
    test: true
  };
}

export function escapeInvoiceHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
