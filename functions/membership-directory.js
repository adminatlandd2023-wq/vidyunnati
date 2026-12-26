const normalize = value => (value || '').trim().toLowerCase();
export function membershipState(membership, request) {
  return membership?.status || request?.status || 'needs_review';
}

// Membership is authoritative; the request document also preserves request history.
export function buildDirectory(accounts, memberships, requests) {
  const entries = new Map();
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
    const claims = account?.customClaims || {};
    const staff = claims.admin === true || ['Admin', 'Advisor'].includes(claims.role);
    const status = staff ? 'approved' : membershipState(membership, request);
    const name = account?.displayName || request?.name || membership?.name || id;
    if (status === 'approved') {
      users.push({ user: account || {
        uid: 'email:' + id, email: id, displayName: name, emailVerified: false,
        disabled: false, metadata: {}, providerData: [], customClaims: {}
      }, membershipStatus: status, hasAuthAccount: !!account });
    } else {
      review.push({ id, email: account?.email || request?.email || membership?.email || '',
        name, status, uid: account?.uid || null, requestedAt: request?.requestedAt || null });
    }
  }
  return { users, requests: review.sort((a, b) => a.email.localeCompare(b.email)) };
}
