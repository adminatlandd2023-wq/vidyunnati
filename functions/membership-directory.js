const normalize = value => (value || '').trim().toLowerCase();
export function membershipState(membership, request) {
  return membership?.status || request?.status || 'needs_review';
}

export function subscriptionAccessStatus(subscription, membership, request) {
  if (subscription) {
    const status = subscription.status;
    if (status === 'active') return 'approved';
    if (status === 'pending' || status === 'pending_payment') return 'pending';
    if (status === 'paused' || status === 'unpaid') return status;
    return 'revoked';
  }
  return membershipState(membership, request);
}

// Subscription controls access; legacy membership data supports pre-migration accounts.
export function buildDirectory(accounts, memberships, requests, customers = [], subscriptions = []) {
  const entries = new Map();
  const customerByEmail = new Map(customers.map(customer => [normalize(customer.email), customer]));
  const customerEmailById = new Map(customers.map(customer => [customer.customerId, normalize(customer.email)]));
  const subscriptionByEmail = new Map(subscriptions.map(subscription => [normalize(subscription.email) || customerEmailById.get(subscription.customerId), subscription]));
  for (const account of accounts) entries.set(normalize(account.email) || account.uid, { account });
  for (const membership of memberships) {
    const id = normalize(membership.email);
    if (id) entries.set(id, { ...entries.get(id), membership });
  }
  for (const request of requests) {
    const id = normalize(request.email);
    if (id) entries.set(id, { ...entries.get(id), request });
  }
  const users = [], review = [];
  for (const [id, entry] of entries) {
    const { account, membership, request } = entry;
    const customer = customerByEmail.get(id);
    const claims = account?.customClaims || {};
    const staff = claims.admin === true || ['Admin', 'Advisor'].includes(claims.role);
    const accessStatus = staff ? 'approved' : subscriptionAccessStatus(subscriptionByEmail.get(id), membership, request);
    const status = accessStatus === 'revoked' && request?.status === 'rejected' ? 'rejected' : accessStatus;
    const name = account?.displayName || request?.name || membership?.name || id;
    if (status === 'approved') {
      users.push({ user: account || {
        uid: 'email:' + id, email: id, displayName: name, emailVerified: false,
        disabled: false, metadata: {}, providerData: [], customClaims: {}
      }, membershipStatus: status, hasAuthAccount: !!account });
    } else {
      review.push({ id, email: account?.email || request?.email || membership?.email || '',
        name, status, uid: account?.uid || null, requestedAt: request?.requestedAt || null,
        legalName: customer?.legalName || request?.legalName || null,
        billingName: customer?.billingName || request?.billingName || null,
        phoneNumber: customer?.phoneNumber || request?.phoneNumber || account?.phoneNumber || null,
        billingAddress: customer?.billingAddress || { line1: request?.billingAddressLine1 || '', line2: request?.billingAddressLine2 || '', city: request?.city || '', stateProvince: request?.stateProvince || '', postalCode: request?.postalCode || '', country: request?.country || '', countryCode: request?.countryCode || '' },
        countryOfResidence: customer?.countryOfResidence || request?.countryOfResidence || null,
        servicesCountry: customer?.servicesCountry || request?.servicesCountry || null,
        customerId: customer?.customerId || null,
        accountCreatedAt: account?.metadata?.creationTime || null,
        lastSignInAt: account?.metadata?.lastSignInTime || null });
    }
  }
  return { users, requests: review.sort((a, b) => a.email.localeCompare(b.email)) };
}
