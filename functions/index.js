import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { EMAIL_PATTERN, EMAIL_REQUEST_LIMIT, IP_REQUEST_LIMIT, nextWindow } from './membership-policy.js';
import { buildDirectory, membershipState, subscriptionAccessStatus } from './membership-directory.js';
import { missingRequiredCustomerFields, customerDetailsForApproval, subscriptionDetailsForApproval, pricingTermsWithChange, priceForServiceMonth, monthlyTermsForCountry } from './billing-policy.js';
import { createInvoiceTestCallables } from './invoice-callables.js';
import { createProductionInvoiceFunctions } from './invoice-production.js';
import { createInvoiceRegisterCallables } from './invoice-register-callables.js';
import { createMembershipEmailTestCallables } from './membership-email-test-callables.js';
import { createJenChatCallables } from './jen-chat.js';
initializeApp();
const db = getFirestore();
const courses = JSON.parse(readFileSync(new URL('./courses.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const options = { region: 'asia-south1', maxInstances: 5 };
const membershipAdminOptions = { ...options, cpu: 'gcf_gen1', maxInstances: 2 };
const admin = token => token.admin === true || token.role === 'Admin';
function identity(request) {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
  return request.auth;
}
function field(value, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new HttpsError('invalid-argument', 'Invalid input.');
  return value.trim();
}
function courseFor(id) {
  const course = courses.find(c => c.id === id);
  if (!course) throw new HttpsError('invalid-argument', 'Unknown course.');
  return course;
}
const key = value => createHash('sha256').update(value).digest('hex');
const email = value => field(String(value || '').toLowerCase(), 320).toLowerCase();
const membershipRef = value => db.doc('memberships/' + key(email(value)));
const customerIndexRef = value => db.doc('customerEmailIndex/' + key(email(value)));
const sequenceRef = name => db.doc('billingSequences/' + name);
const billingDefaults = { monthlyFeeMinor: 80000, currency: 'USD', billingFrequency: 'Monthly', billingCycle: 'Calendar month', billingTiming: 'Arrears', paymentDueDay: 5 };
function billingToday(at = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(at);
  return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
}
const customerFields = data => ({
  legalName: typeof data?.legalName === 'string' ? data.legalName.trim().slice(0, 160) : '',
  billingName: typeof data?.billingName === 'string' ? data.billingName.trim().slice(0, 160) : '',
  phoneNumber: typeof data?.phoneNumber === 'string' ? data.phoneNumber.trim().slice(0, 40) : '',
  billingAddressLine1: typeof data?.billingAddressLine1 === 'string' ? data.billingAddressLine1.trim().slice(0, 200) : '',
  billingAddressLine2: typeof data?.billingAddressLine2 === 'string' ? data.billingAddressLine2.trim().slice(0, 200) : '',
  city: typeof data?.city === 'string' ? data.city.trim().slice(0, 100) : '',
  stateProvince: typeof data?.stateProvince === 'string' ? data.stateProvince.trim().slice(0, 100) : '',
  postalCode: typeof data?.postalCode === 'string' ? data.postalCode.trim().slice(0, 40) : '',
  country: typeof data?.country === 'string' ? data.country.trim().slice(0, 100) : '',
  countryCode: typeof data?.countryCode === 'string' ? data.countryCode.trim().toUpperCase().slice(0, 3) : '',
  countryOfResidence: typeof data?.countryOfResidence === 'string' ? data.countryOfResidence.trim().slice(0, 100) : '',
  servicesCountry: typeof data?.servicesCountry === 'string' ? data.servicesCountry.trim().slice(0, 100) : ''
});
function nextCode(prefix, number) { return prefix + String(number).padStart(4, '0'); }
async function ensureCustomerAndSubscription(tx, requestedEmail, account, application, callerUid, legacyApprovalDate = null, legacyMigration = false, requestedTier = null) {
  const index = customerIndexRef(requestedEmail);
  const existingIndex = await tx.get(index);
  const requested = { ...customerFields(application?.data()), uid: application?.data()?.uid || null };
  const today = billingToday();
  const todayText = `${today.year}-${today.month}-${today.day}`;
  const startDate = legacyMigration && !legacyApprovalDate ? null : legacyApprovalDate || todayText;
  let customerId = existingIndex.exists ? existingIndex.data()?.customerId : null;
  let sequenceSnapshot = null;
  if (!customerId) {
    const sequence = sequenceRef('customer');
    sequenceSnapshot = await tx.get(sequence);
    customerId = nextCode('CUST-', Number(sequenceSnapshot.data()?.next || 1));
  }
  const customerRef = db.doc('customers/' + customerId);
  const subscriptionRef = db.doc('subscriptions/' + customerId);
  const [customerSnapshot, subscription] = await Promise.all([tx.get(customerRef), tx.get(subscriptionRef)]);
  const customerSequence = sequenceRef('customer');
  if (!existingIndex.exists || !existingIndex.data()?.customerId) {
    const next = Number(sequenceSnapshot?.data()?.next || 1);
    tx.set(customerSequence, { next: next + 1, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(index, { customerId, email: requestedEmail, createdAt: FieldValue.serverTimestamp() });
  }
  tx.set(customerRef, {
    customerId, email: requestedEmail,
    ...customerDetailsForApproval(customerSnapshot.exists ? customerSnapshot.data() : null, requested, account, requestedEmail, todayText),
    updatedAt: FieldValue.serverTimestamp(), updatedBy: callerUid
  }, { merge: true });
  const selectedTier = requestedTier || application?.data()?.tier || (subscription.exists ? subscription.data()?.tier : null) || 'monthly';
  const countryPrice = monthlyTermsForCountry(requested.country);
  const defaults = selectedTier === 'monthly' ? { ...billingDefaults, ...countryPrice } : billingDefaults;
  tx.set(subscriptionRef, {
    ...subscriptionDetailsForApproval(subscription.exists ? subscription.data() : null, defaults, customerId, requestedEmail, startDate, todayText, legacyMigration, selectedTier),
    updatedAt: FieldValue.serverTimestamp(), updatedBy: callerUid
  }, { merge: true });
  return { customerId };
}
function requestIp(request) {
  const forwarded = request.rawRequest?.headers?.['x-forwarded-for'];
  return request.rawRequest?.ip || (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '');
}
export const assignAdvisor = onCall(options, async request => {
  const caller = identity(request);
  if (!admin(caller.token)) throw new HttpsError('permission-denied', 'Admin access required.');
  const course = courseFor(field(request.data?.courseId));
  let user;
  try { user = await getAuth().getUserByEmail(field(request.data?.email, 320)); }
  catch { throw new HttpsError('not-found', 'Account not found.'); }
  if (user.disabled || (!admin(user.customClaims || {}) && user.customClaims?.role !== 'Advisor'))
    throw new HttpsError('permission-denied', 'Assign an Advisor or Admin account.');
  await db.doc('courseAdvisorAssignments/' + course.id).set({
    advisorId: user.uid, advisorName: user.displayName || 'Advisor', courseTitle: course.title,
    updatedAt: FieldValue.serverTimestamp()
  });
  return { ok: true };
});
export const listPlatformUsers = onCall(options, async request => {
  const caller = identity(request);
  if (!admin(caller.token)) throw new HttpsError('permission-denied', 'Admin access required.');
  const currentAccount = await getAuth().getUser(caller.uid).catch(() => null);
  if (!currentAccount || currentAccount.disabled || !admin(currentAccount.customClaims || {}))
    throw new HttpsError('permission-denied', 'Admin access required.');

  const directory = await loadDirectory();
  const users = directory.users;
  return {
    requests: directory.requests,
    users: users.map(({ user, membershipStatus, subscriptionTier, trialEndsAt, hasAuthAccount }) => ({
      hasAuthAccount,
      uid: user.uid,
      email: user.email || null,
      emailVerified: user.emailVerified,
      displayName: user.displayName || null,
      photoURL: user.photoURL || null,
      phoneNumber: user.phoneNumber || null,
      disabled: user.disabled,
      role: admin(user.customClaims || {}) ? 'Admin' : user.customClaims?.role === 'Advisor' ? 'Advisor' : 'Learner',
      membershipStatus,
      subscriptionTier: subscriptionTier || (admin(user.customClaims || {}) ? 'admin' : 'monthly'),
      trialEndsAt: trialEndsAt || null,
      customClaims: user.customClaims || {},
      tenantId: user.tenantId || null,
      tokensValidAfterTime: user.tokensValidAfterTime || null,
      metadata: {
        creationTime: user.metadata.creationTime || null,
        lastSignInTime: user.metadata.lastSignInTime || null,
        lastRefreshTime: user.metadata.lastRefreshTime || null
      },
      providerData: user.providerData.map(provider => ({
        providerId: provider.providerId,
        uid: provider.uid,
        email: provider.email || null,
        displayName: provider.displayName || null,
        photoURL: provider.photoURL || null,
        phoneNumber: provider.phoneNumber || null
      })),
      multiFactor: (user.multiFactor?.enrolledFactors || []).map(factor => ({
        uid: factor.uid,
        factorId: factor.factorId,
        displayName: factor.displayName || null,
        enrollmentTime: factor.enrollmentTime || null,
        phoneNumber: factor.phoneNumber || null
      }))
    })),
    nextPageToken: null
  };
});
export const recordPlatformAccess = onCall(options, async request => {
  const caller = identity(request);
  const user = await getAuth().getUser(caller.uid).catch(() => null);
  if (!user || user.disabled) throw new HttpsError('permission-denied', 'An enabled account is required.');
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const ref = db.doc('platformAccessEvents/' + caller.uid + '_' + day);
  const recorded = await db.runTransaction(async tx => {
    const existing = await tx.get(ref);
    if (existing.exists) return false;
    tx.create(ref, { uid: caller.uid, email: user.email || null, displayName: user.displayName || user.email || 'Learner', day, accessedAt: FieldValue.serverTimestamp() });
    return true;
  });
  return { recorded };
});
export const listPlatformAccessEvents = onCall(options, async request => {
  await requireCurrentAdmin(request);
  const snapshot = await db.collection('platformAccessEvents').orderBy('accessedAt', 'desc').limit(10000).get();
  return { events: snapshot.docs.map(doc => { const value = doc.data(); return { uid: value.uid, email: value.email || '', displayName: value.displayName || value.email || 'Learner', day: value.day, accessedAt: value.accessedAt?.toDate?.().toISOString() || null }; }) };
});
export const requestMembershipAccess = onCall(options, async request => {
  const requestedEmail = email(request.data?.email);
  if (!EMAIL_PATTERN.test(requestedEmail))
    throw new HttpsError('invalid-argument', 'Enter a valid email address.');
  const details = customerFields(request.data);
  const requestedTier = request.data?.tier === 'trial' || request.data?.tier === 'monthly' ? request.data.tier : null;
  if (!requestedTier) throw new HttpsError('invalid-argument', 'Choose Trial or Monthly access.');
  if (missingRequiredCustomerFields(details, requestedTier).length)
    throw new HttpsError('invalid-argument', 'Complete all required name and billing address fields.');
  details.countryOfResidence ||= details.country;
  details.servicesCountry ||= details.country;
  let existingAccount = null;
  try {
    existingAccount = await getAuth().getUserByEmail(requestedEmail);
  } catch (error) {
    if (error?.code !== 'auth/user-not-found') throw new HttpsError('unavailable', 'Account availability could not be checked. Try again later.');
  }
  // Keep the public request endpoint non-enumerating. An attacker must not be
  // able to distinguish a registered Firebase account from a new email by its
  // response. Existing accounts are handled by the normal Google sign-in flow.
  if (existingAccount) {
    console.info('membership request suppressed for existing account', { emailHash: key(requestedEmail) });
    return { ok: true, status: 'pending' };
  }
  const name = typeof request.data?.name === 'string' ? request.data.name.trim().slice(0, 160) : '';
  const ref = db.doc('membershipRequests/' + key(requestedEmail));
  const existing = await ref.get();
  const existingIndex = await customerIndexRef(requestedEmail).get();
  const existingSubscription = existingIndex.exists && existingIndex.data()?.customerId
    ? await db.doc('subscriptions/' + existingIndex.data().customerId).get() : null;
  if (requestedTier === 'trial' && existingSubscription?.exists && subscriptionAccessStatus(existingSubscription.data(), null, null) === 'approved' && existingSubscription.data()?.tier === 'trial') {
    console.info('membership request suppressed for active trial', { emailHash: key(requestedEmail) });
    return { ok: true, status: 'pending' };
  }
  if (existingSubscription?.exists && existingSubscription.data()?.tier === 'monthly' && subscriptionAccessStatus(existingSubscription.data(), null, null) === 'approved') {
    console.info('membership request suppressed for active subscription', { emailHash: key(requestedEmail) });
    return { ok: true, status: 'pending' };
  }
  if (existing.exists && existing.data()?.status === 'pending')
    return { ok: true, status: existing.data().status };
  const now = Date.now();
  const ip = requestIp(request);
  await db.runTransaction(async tx => {
    const emailRateRef = db.doc('membershipRequestRates/email-' + key(requestedEmail));
    const ipRateRef = ip ? db.doc('membershipRequestRates/ip-' + key(ip)) : null;
    const [emailRate, ipRate] = await Promise.all([tx.get(emailRateRef), ipRateRef ? tx.get(ipRateRef) : Promise.resolve(null)]);
    const nextEmail = nextWindow(emailRate.data(), now, EMAIL_REQUEST_LIMIT);
    if (!nextEmail.allowed) throw new HttpsError('resource-exhausted', 'Too many requests. Please try again later.');
    tx.set(emailRateRef, { windowStart: nextEmail.windowStart, count: nextEmail.count, updatedAt: FieldValue.serverTimestamp() });
    if (ipRateRef) {
      const nextIp = nextWindow(ipRate.data(), now, IP_REQUEST_LIMIT);
      if (!nextIp.allowed) throw new HttpsError('resource-exhausted', 'Too many requests. Please try again later.');
      tx.set(ipRateRef, { windowStart: nextIp.windowStart, count: nextIp.count, updatedAt: FieldValue.serverTimestamp() });
    }
  });
  await ref.set({
    email: requestedEmail, name: name || null, tier: requestedTier, status: 'pending',
    ...details,
    requestedAt: existing.data()?.requestedAt || FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });
  return { ok: true, status: 'pending' };
});
export const getMembershipStatus = onCall(options, async request => {
  const caller = identity(request);
  const account = await getAuth().getUser(caller.uid).catch(() => null);
  if (!account) throw new HttpsError('permission-denied', 'Account unavailable.');
  if (admin(caller.token) || admin(account.customClaims || {})) return { status: 'approved', email: account.email || null };
  if (account.disabled) return { status: 'revoked', email: account.email || null };
  const requestedEmail = account.email?.toLowerCase();
  if (!requestedEmail) return { status: 'not_requested', email: null };
  const [snapshot, application, customerIndex] = await Promise.all([membershipRef(requestedEmail).get(), db.doc('membershipRequests/' + key(requestedEmail)).get(), customerIndexRef(requestedEmail).get()]);
  const customerId = customerIndex.data()?.customerId;
  const subscription = customerId ? await db.doc('subscriptions/' + customerId).get() : null;
  if (subscription?.exists) {
    const data = subscription.data();
    return { status: subscriptionAccessStatus(data, snapshot.data(), application.data()), email: requestedEmail, tier: data.tier || 'monthly', trialEndsAt: data.trialEndsAt || null };
  }
  const legacyStatus = membershipState(snapshot.data(), application.data());
  if (legacyStatus === 'approved') {
    // Backfill an approved account from before subscriptions existed, once.
    const status = await db.runTransaction(async tx => {
      const [currentMember, currentApplication, currentIndex] = await Promise.all([
        tx.get(membershipRef(requestedEmail)), tx.get(db.doc('membershipRequests/' + key(requestedEmail))), tx.get(customerIndexRef(requestedEmail))
      ]);
      const currentSubscription = currentIndex.data()?.customerId ? await tx.get(db.doc('subscriptions/' + currentIndex.data().customerId)) : null;
      if (currentSubscription?.exists) return subscriptionAccessStatus(currentSubscription.data(), currentMember.data(), currentApplication.data());
      const currentStatus = membershipState(currentMember.data(), currentApplication.data());
      if (currentStatus !== 'approved') return currentStatus;
      const approvalTimestamp = currentMember.data()?.updatedAt || currentApplication.data()?.updatedAt;
      const approved = typeof approvalTimestamp?.toDate === 'function' ? billingToday(approvalTimestamp.toDate()) : null;
      const approvalDate = approved ? `${approved.year}-${approved.month}-${approved.day}` : null;
      await ensureCustomerAndSubscription(tx, requestedEmail, account, currentApplication, caller.uid, approvalDate, true);
      return 'approved';
    });
    return { status, email: requestedEmail };
  }
  return { status: legacyStatus, email: requestedEmail };
});
export const syncCustomerIdentity = onCall(options, async request => {
  const caller = identity(request);
  const account = await getAuth().getUser(caller.uid).catch(() => null);
  if (!account?.email) return { ok: false };
  const index = await customerIndexRef(account.email).get();
  if (!index.exists || !index.data()?.customerId) return { ok: false };
  await db.doc('customers/' + index.data().customerId).set({ uid: account.uid, email: account.email.toLowerCase(), emailVerified: !!account.emailVerified, displayName: account.displayName || null, photoURL: account.photoURL || null, lastSignInAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true, customerId: index.data().customerId };
});
async function requireCurrentAdmin(request) {
  const caller = identity(request);
  const account = await getAuth().getUser(caller.uid);
  if (account.disabled || !admin(account.customClaims || {}))
    throw new HttpsError('permission-denied', 'Admin access required.');
  return caller;
}
async function loadDirectory() {
  const accounts = [];
  let pageToken;
  do {
    const page = await getAuth().listUsers(1000, pageToken);
    accounts.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken);
  const [memberships, requests, customers, subscriptions] = await Promise.all([
    db.collection('memberships').get(), db.collection('membershipRequests').get(), db.collection('customers').get(), db.collection('subscriptions').get()
  ]);
  return buildDirectory(accounts, memberships.docs.map(d => d.data()), requests.docs.map(d => d.data()), customers.docs.map(d => d.data()), subscriptions.docs.map(d => d.data()));
}
export const listMembershipRequests = onCall(options, async request => {
  await requireCurrentAdmin(request);
  return { requests: (await loadDirectory()).requests };
});
async function changeMembership(request, status) {
  const caller = await requireCurrentAdmin(request);
  const requestedEmail = email(request.data?.email);
  if (!EMAIL_PATTERN.test(requestedEmail)) throw new HttpsError('invalid-argument', 'Enter a valid email address.');
  let account;
  try { account = await getAuth().getUserByEmail(requestedEmail); }
  catch (error) { if (error.code !== 'auth/user-not-found') throw error; }
  if (account && (account.uid === caller.uid || admin(account.customClaims || {}) || account.customClaims?.role === 'Advisor'))
    throw new HttpsError('failed-precondition', 'Staff access is managed through account roles.');
  const memberRef = membershipRef(requestedEmail);
  const requestRef = db.doc('membershipRequests/' + key(requestedEmail));
  await db.runTransaction(async tx => {
    const [member, application, customerIndex] = await Promise.all([tx.get(memberRef), tx.get(requestRef), tx.get(customerIndexRef(requestedEmail))]);
    const subscriptionRef = customerIndex.data()?.customerId ? db.doc('subscriptions/' + customerIndex.data().customerId) : null;
    const subscription = subscriptionRef ? await tx.get(subscriptionRef) : null;
    if (!member.exists && !application.exists && !account)
      throw new HttpsError('not-found', 'No account or access request exists for this email.');
    const current = subscriptionAccessStatus(subscription?.data(), member.data(), application.data());
    if (status === 'revoked' && current !== 'approved')
      throw new HttpsError('failed-precondition', 'Only approved access can be revoked.');
    if (status === 'rejected' && current === 'approved')
      throw new HttpsError('failed-precondition', 'Revoke approved access before rejecting.');
    const data = { email: requestedEmail, uid: account?.uid || null, status,
      name: account?.displayName || application.data()?.name || member.data()?.name || requestedEmail,
      updatedBy: caller.uid, updatedAt: FieldValue.serverTimestamp() };
    if (status === 'approved') await ensureCustomerAndSubscription(tx, requestedEmail, account, application, caller.uid);
    if (status === 'revoked' && subscriptionRef)
      tx.set(subscriptionRef, { status: 'revoked', updatedAt: FieldValue.serverTimestamp(), updatedBy: caller.uid }, { merge: true });
    tx.set(memberRef, data, { merge: true });
    tx.set(requestRef, data, { merge: true });
  });
  if (account && status === 'approved' && account.disabled) await getAuth().updateUser(account.uid, { disabled: false });
  if (account && status === 'revoked') await getAuth().revokeRefreshTokens(account.uid);
  return { ok: true, status };
}
export const approveMembershipRequest = onCall(options, request => changeMembership(request, 'approved'));
export const rejectMembershipRequest = onCall(membershipAdminOptions, request => changeMembership(request, 'rejected'));
export const setMembershipAccess = onCall(membershipAdminOptions, async request => {
  const status = request.data?.status;
  if (!['approved', 'revoked'].includes(status)) throw new HttpsError('invalid-argument', 'Invalid membership status.');
  // Accept older deployed clients while the new frontend rolls out.
  if (!request.data?.email && request.data?.uid) {
    await requireCurrentAdmin(request);
    const account = await getAuth().getUser(field(request.data.uid));
    request.data.email = account.email;
  }
  return changeMembership(request, status);
});
export const setUserTier = onCall(membershipAdminOptions, async request => {
  const caller = await requireCurrentAdmin(request);
  const requestedTier = request.data?.tier;
  if (!['trial', 'monthly', 'admin'].includes(requestedTier)) throw new HttpsError('invalid-argument', 'Invalid access tier.');
  const requestedEmail = email(request.data?.email);
  let account;
  try { account = await getAuth().getUserByEmail(requestedEmail); }
  catch (error) { if (error?.code !== 'auth/user-not-found') throw error; }
  const accountIsAdmin = account ? admin(account.customClaims || {}) : false;
  if (requestedTier === 'admin' && !accountIsAdmin) throw new HttpsError('permission-denied', 'Only an Admin role can receive the Admin tier.');
  const index = customerIndexRef(requestedEmail);
  const indexSnapshot = await index.get();
  if (!indexSnapshot.exists || !indexSnapshot.data()?.customerId) throw new HttpsError('not-found', 'Customer subscription not found.');
  const subscriptionRef = db.doc('subscriptions/' + indexSnapshot.data().customerId);
  const customerRef = db.doc('customers/' + indexSnapshot.data().customerId);
  const now = new Date();
  const ends = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  await db.runTransaction(async tx => {
    const [subscriptionSnapshot, customerSnapshot] = await Promise.all([tx.get(subscriptionRef), tx.get(customerRef)]);
    if (!subscriptionSnapshot.exists) throw new HttpsError('not-found', 'Subscription not found.');
    const current = subscriptionSnapshot.data();
    const customer = customerSnapshot.data() || {};
    const price = monthlyTermsForCountry(customer.billingAddress?.country || customer.country);
    const patch = { tier: requestedTier, status: 'active', updatedAt: FieldValue.serverTimestamp(), updatedBy: caller.uid };
    if (requestedTier === 'trial') {
      const history = Array.isArray(current.trialPeriods) ? current.trialPeriods : [];
      patch.trialStartedAt = now; patch.trialEndsAt = ends;
      patch.trialPeriods = [...history, { startedAt: now, endsAt: ends, changedBy: caller.uid }];
      patch.monthlyFeeMinor = 0;
    } else if (requestedTier === 'monthly') {
      patch.currency = current.currency || price.currency;
      patch.monthlyFeeMinor = current.monthlyFeeMinor || price.monthlyFeeMinor;
      if (!Array.isArray(current.pricingTerms) || !current.pricingTerms.length)
        patch.pricingTerms = [{ effectiveFrom: billingToday(now).year + '-' + billingToday(now).month + '-' + billingToday(now).day, monthlyFeeMinor: patch.monthlyFeeMinor, currency: patch.currency }];
    } else {
      patch.monthlyFeeMinor = 0;
    }
    tx.set(subscriptionRef, patch, { merge: true });
    tx.create(db.collection('audit_logs').doc(), { type: 'tier_changed', email: requestedEmail, customerId: indexSnapshot.data().customerId, fromTier: current.tier || 'monthly', toTier: requestedTier, changedBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
  });
  return { ok: true, tier: requestedTier };
});
const todoFeatures = [
  { id: 'payment-integration', title: 'Payment integration and verification', status: 'deferred', requirementsVersion: 1, requirements: ['Show the member price and expected review time before requesting access.', 'Show billing and payment verification details and require deliberate confirmation before approval.'] },
  { id: 'learner-onboarding-pathways', title: 'Learner onboarding and learning pathways', status: 'deferred', description: 'Capture learner goals, role, level and available time after approval, then recommend a calm starting pathway.' },
  { id: 'jen-feedback-loop', title: 'Jen answer feedback and review queue', status: 'deferred', description: 'Add helpfulness feedback, source links and an Admin workflow for resolving reported answers and improving lessons.' },
  { id: 'advisor-workspace', title: 'Advisor workspace', status: 'deferred', description: 'Give Advisors an assigned learner/course workspace with unread conversations, learner progress and Jen escalations.' },
  { id: 'automated-membership-billing', title: 'Automated membership billing controls', status: 'deferred', description: 'Add payment webhooks, renewal reminders, failed-payment grace periods and automatic access suspension/restoration.' },
  { id: 'advisor-scheduling', title: 'Advisor scheduling', status: 'deferred', description: 'Replace offline connection requests with availability, time-zone-aware booking, calendar invites and meeting links.' },
  { id: 'course-cms-plan', title: 'Course CMS implementation plan', status: 'planned', description: 'Phase 1: preserve Markdown as an exportable source and define course/lesson version schemas. Phase 2: add Admin draft editing, preview, ordering, tags and media metadata. Phase 3: publish immutable versions and trigger course-summary sync. Phase 4: add rollback, scheduled publishing and audit history. Start only after progress, analytics and billing workflows are stable.' },
  { id: 'customer-billing-editing', title: 'Customer billing detail editing', status: 'deferred' },
  { id: 'test-account-creation-email', title: 'Test account-creation email', status: 'implemented' },
  { id: 'test-access-approval-email', title: 'Test access-approval email', status: 'implemented' },
  { id: 'exercise-gif-editor', title: 'Accurate exercise GIF editor', status: 'deferred', description: 'Build an editor for exercise motion, joint poses, muscle highlighting, and GIF export using the human-muscle-rig model as a reference. Validate exercise form and attribution before publishing.', sourceUrl: 'https://github.com/robin38n/human-muscle-rig' }
];
const billingMasters = [
  { id: 'sac-999293', type: 'sac', code: '999293', description: 'Commercial training and coaching services', verified: false },
  { id: 'purpose-P1107', type: 'purpose', code: 'P1107', description: 'Educational services received from non-residents / online learning receipts', verified: false }
];
async function ensureBillingTodos() {
  const refs = todoFeatures.map(item => db.doc('todo_features/' + item.id));
  const snapshots = await db.getAll(...refs);
  const batch = db.batch();
  let missing = 0;
  snapshots.forEach((snapshot, index) => {
    if (!snapshot.exists) {
      batch.create(refs[index], { ...todoFeatures[index], createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
      missing++;
    } else if (['test-account-creation-email', 'test-access-approval-email'].includes(todoFeatures[index].id) && snapshot.data()?.status !== 'implemented') {
      batch.update(refs[index], { status: 'implemented', updatedAt: FieldValue.serverTimestamp() });
      missing++;
    } else if (todoFeatures[index].id === 'payment-integration' && (snapshot.data()?.requirementsVersion || 0) < 1) {
      batch.update(refs[index], { requirements: FieldValue.arrayUnion(...todoFeatures[index].requirements), requirementsVersion: 1, updatedAt: FieldValue.serverTimestamp() });
      missing++;
    }
  });
  if (missing) await batch.commit();
}
async function ensureBillingMasters() {
  const refs = billingMasters.map(item => db.doc('billingMasters/' + item.id));
  await db.runTransaction(async tx => {
    const snapshots = await Promise.all(refs.map(ref => tx.get(ref)));
    snapshots.forEach((snapshot, index) => {
      if (!snapshot.exists) tx.create(refs[index], { ...billingMasters[index], createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    });
  });
}
export const listBillingData = onCall(options, async request => {
  await requireCurrentAdmin(request);
  await ensureBillingTodos();
  await ensureBillingMasters();
  const [customers, subscriptions, masters, todos] = await Promise.all([
    db.collection('customers').get(), db.collection('subscriptions').get(), db.collection('billingMasters').get(), db.collection('todo_features').get()
  ]);
  const today = billingToday();
  const currentMonth = `${today.year}-${today.month}`;
  return {
    customers: customers.docs.map(doc => ({ id: doc.id, ...doc.data() })),
    subscriptions: subscriptions.docs.map(doc => {
      const data = doc.data();
      const currentPrice = priceForServiceMonth(data, currentMonth);
      return { id: doc.id, ...data, monthlyFeeMinor: currentPrice.monthlyFeeMinor };
    }),
    masters: masters.docs.map(doc => ({ id: doc.id, ...doc.data() })),
    todos: todos.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  };
});
export const saveSubscriptionPricing = onCall(options, async request => {
  const caller = await requireCurrentAdmin(request);
  const customerId = field(request.data?.customerId, 40);
  const effectiveFrom = field(request.data?.effectiveFrom, 10);
  const monthlyFee = Number(request.data?.monthlyFee);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveFrom) || !Number.isFinite(monthlyFee) || monthlyFee < 0 || monthlyFee > 100000000)
    throw new HttpsError('invalid-argument', 'Enter a valid effective date and monthly amount.');
  const ref = db.doc('subscriptions/' + customerId);
  await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists) throw new HttpsError('not-found', 'Subscription not found.');
    const current = snapshot.data();
    const terms = pricingTermsWithChange(current, effectiveFrom, monthlyFee);
    const today = billingToday();
    const currentPrice = priceForServiceMonth({ ...current, pricingTerms: terms }, `${today.year}-${today.month}`);
    tx.set(ref, { pricingTerms: terms, monthlyFeeMinor: currentPrice.monthlyFeeMinor, updatedAt: FieldValue.serverTimestamp(), updatedBy: caller.uid }, { merge: true });
  });
  return { ok: true };
});
export const saveBillingMaster = onCall(options, async request => {
  const caller = await requireCurrentAdmin(request);
  const type = field(request.data?.type, 30);
  const code = field(request.data?.code, 40).toUpperCase();
  const description = field(request.data?.description, 300);
  if (!['sac', 'purpose'].includes(type)) throw new HttpsError('invalid-argument', 'Invalid master type.');
  await db.doc('billingMasters/' + type + '-' + code).set({ type, code, description, verified: request.data?.verified === true, updatedBy: caller.uid, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true };
});
const businessSettingKeys = [
  'legalEntityName', 'entityConstitution', 'registeredAddress', 'pan', 'businessEmail',
  'gstRegistrationStatus', 'gstin', 'authorisedSignatory', 'bankName', 'bankAccountNumber',
  'ifscCode', 'bankBranchAddress', 'defaultInvoiceCurrency', 'defaultServiceDescription',
  'defaultSacCode', 'defaultPurposeCode', 'financialYearStart', 'invoiceNumberPrefix',
  'businessTimezone', 'invoiceTemplate', 'emailTemplate'
];
const requiredBusinessSettings = ['legalEntityName', 'registeredAddress', 'pan', 'businessEmail', 'authorisedSignatory', 'bankName', 'bankAccountNumber', 'ifscCode'];
export const getBusinessSettings = onCall(options, async request => {
  await requireCurrentAdmin(request);
  const snapshot = await db.doc('business_settings/default').get();
  return { settings: snapshot.exists ? Object.fromEntries(businessSettingKeys.map(name => [name, snapshot.data()?.[name] || ''])) : null };
});
export const saveBusinessSettings = onCall(options, async request => {
  const caller = await requireCurrentAdmin(request);
  const settings = Object.fromEntries(businessSettingKeys.map(name => [name, typeof request.data?.settings?.[name] === 'string' ? request.data.settings[name].trim().slice(0, 2000) : '']));
  if (requiredBusinessSettings.some(name => !settings[name]) || !EMAIL_PATTERN.test(settings.businessEmail))
    throw new HttpsError('invalid-argument', 'Complete all required business, bank, and email fields.');
  const ref = db.doc('business_settings/default');
  const existing = await ref.get();
  const changedFields = businessSettingKeys.filter(name => settings[name] !== (existing.data()?.[name] || ''));
  const batch = db.batch();
  batch.set(ref, { ...settings, updatedAt: FieldValue.serverTimestamp(), updatedBy: caller.uid, ...(existing.exists ? {} : { createdAt: FieldValue.serverTimestamp() }) }, { merge: true });
  batch.create(db.collection('audit_logs').doc(), { type: 'business_settings_updated', changedFields, updatedBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
  await batch.commit();
  return { ok: true };
});
export const { sendInvoicePreview, sendInvoiceTestEmail, getInvoiceTestEmailStatus } = createInvoiceTestCallables({ db, requireCurrentAdmin, options });
export const { sendMembershipEmailTest } = createMembershipEmailTestCallables({ db, requireCurrentAdmin });
export const { runInvoiceMonth, scheduledInvoiceRun, retryInvoiceEmail } = createProductionInvoiceFunctions({ db, requireCurrentAdmin });
export const { listInvoiceRegister, recordPayment } = createInvoiceRegisterCallables({ db, requireCurrentAdmin, options });
export const { startJenConversation, sendJenMessage, reportJenAnswer } = createJenChatCallables({
  db, getAuth, identity, admin, courses, options, membershipRef, customerIndexRef,
  membershipState, subscriptionAccessStatus, key, FieldValue
});

const progressRef = uid => db.doc('learnerProgress/' + uid);
const progressState = data => ({
  exists: !!data,
  completedLessons: Array.isArray(data?.completedLessons) ? data.completedLessons : [],
  lastVisited: data?.lastVisited && typeof data.lastVisited === 'object' ? data.lastVisited : {},
  recentlyAccessed: Array.isArray(data?.recentlyAccessed) ? data.recentlyAccessed : [],
  completedCourses: data?.completedCourses && typeof data.completedCourses === 'object' ? data.completedCourses : {},
  weeklySummary: data?.weeklySummary || { weekStart: '', lessonVisits: 0, lessonsCompleted: 0, coursesCompleted: 0 }
});
function localDate(at = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(at);
}
function weekStart(at = new Date()) {
  const date = new Date(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata' }).format(at));
  const day = date.getDay();
  date.setDate(date.getDate() - (day === 0 ? 6 : day - 1));
  return date.toISOString().slice(0, 10);
}
function lessonFor(courseId, moduleId, lessonId) {
  const course = courseFor(courseId);
  const module = course.modules.find(item => item.id === moduleId) || course.modules.find(item => item.lessons.some(lesson => lesson.id === lessonId));
  const lesson = module?.lessons.find(item => item.id === lessonId);
  if (!module || !lesson) throw new HttpsError('invalid-argument', 'Unknown lesson.');
  return { course, module, lesson };
}
function progressPayload(data) { return progressState(data); }

export const getLearnerProgress = onCall(options, async request => {
  const caller = identity(request);
  const snapshot = await progressRef(caller.uid).get();
  return progressPayload(snapshot.exists ? snapshot.data() : null);
});

export const updateLearnerProgress = onCall(options, async request => {
  const caller = identity(request);
  const action = field(request.data?.action, 20);
  if (!['visit', 'complete', 'touch'].includes(action)) throw new HttpsError('invalid-argument', 'Invalid progress action.');
  const courseId = field(request.data?.courseId, 120);
  const course = courseFor(courseId);
  const location = action === 'touch' ? null : lessonFor(courseId, field(request.data?.moduleId, 120), field(request.data?.lessonId, 120));
  const ref = progressRef(caller.uid);
  let result;
  await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    const current = progressState(snapshot.exists ? snapshot.data() : null);
    const completedLessons = [...current.completedLessons];
    const lastVisited = { ...current.lastVisited };
    const recentlyAccessed = [...current.recentlyAccessed];
    const completedCourses = { ...current.completedCourses };
    const summary = current.weeklySummary?.weekStart === weekStart() ? { ...current.weeklySummary } : { weekStart: weekStart(), lessonVisits: 0, lessonsCompleted: 0, coursesCompleted: 0 };
    recentlyAccessed.splice(0, recentlyAccessed.length, courseId, ...recentlyAccessed.filter(id => id !== courseId));
    recentlyAccessed.splice(10);
    if (location) lastVisited[courseId] = { courseId, moduleId: location.module.id, lessonId: location.lesson.id };
    if (action === 'visit') summary.lessonVisits++;
    if (action === 'complete' && location) {
      const lessonKey = `${courseId}/${location.lesson.id}`;
      const wasComplete = completedLessons.includes(lessonKey);
      if (!wasComplete) { completedLessons.push(lessonKey); summary.lessonsCompleted++; }
      const allLessons = course.modules.flatMap(item => item.lessons).map(item => `${courseId}/${item.id}`);
      if (allLessons.every(item => completedLessons.includes(item)) && !completedCourses[courseId]) {
        completedCourses[courseId] = { completedAt: Date.now() };
        summary.coursesCompleted++;
      }
    }
    const data = { uid: caller.uid, completedLessons, lastVisited, recentlyAccessed, completedCourses, weeklySummary: summary, updatedAt: FieldValue.serverTimestamp() };
    tx.set(ref, data, { merge: true });
    result = progressPayload(data);
  });
  return result;
});

export const getLearningAnalytics = onCall(options, async request => {
  const caller = identity(request);
  if (!admin(caller.token)) throw new HttpsError('permission-denied', 'Admin access required.');
  const snapshots = await db.collection('learnerProgress').get();
  const currentWeek = weekStart();
  const courseStats = new Map();
  let activeThisWeek = 0, lessonsCompletedThisWeek = 0, coursesCompletedThisWeek = 0;
  for (const snapshot of snapshots.docs) {
    const data = progressState(snapshot.data());
    if (data.weeklySummary?.weekStart === currentWeek) {
      activeThisWeek++;
      lessonsCompletedThisWeek += Number(data.weeklySummary.lessonsCompleted || 0);
      coursesCompletedThisWeek += Number(data.weeklySummary.coursesCompleted || 0);
    }
    for (const course of courses) {
      const completed = data.completedLessons.filter(id => id.startsWith(`${course.id}/`)).length;
      const total = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
      const stats = courseStats.get(course.id) || { courseId: course.id, title: course.title, learnersStarted: 0, learnersCompleted: 0, completionPercentage: 0, totalPercentage: 0, learnerCount: 0 };
      if (completed) stats.learnersStarted++;
      if (data.completedCourses?.[course.id]) stats.learnersCompleted++;
      stats.totalPercentage += total ? completed / total * 100 : 0;
      stats.learnerCount++;
      stats.completionPercentage = stats.learnerCount ? Math.round(stats.totalPercentage / stats.learnerCount) : 0;
      courseStats.set(course.id, stats);
    }
  }
  return { learnersWithProgress: snapshots.size, activeThisWeek, lessonsCompletedThisWeek, coursesCompletedThisWeek, courses: [...courseStats.values()].map(({ totalPercentage, learnerCount, ...course }) => course) };
});

export const startConversation = onCall(options, async request => {
  const caller = identity(request);
  const course = courseFor(field(request.data?.courseId));
  const ref = db.doc('conversations/' + key(caller.uid + ':' + course.id));
  const result = await db.runTransaction(async tx => {
    const existing = await tx.get(ref);
    if (existing.exists) return existing.data();
    const assignment = await tx.get(db.doc('courseAdvisorAssignments/' + course.id));
    if (!assignment.exists) throw new HttpsError('failed-precondition', 'No advisor assigned.');
    const advisor = assignment.data();
    if (advisor.advisorId === caller.uid) throw new HttpsError('failed-precondition', 'Choose a course with another advisor.');
    const data = { courseId: course.id, courseTitle: course.title, learnerId: caller.uid,
      learnerName: caller.token.name || 'Learner', advisorId: advisor.advisorId,
      advisorName: advisor.advisorName, participants: [caller.uid, advisor.advisorId],
      updatedAt: FieldValue.serverTimestamp(), createdAt: FieldValue.serverTimestamp() };
    tx.create(ref, data);
    return data;
  });
  return { id: ref.id, courseTitle: result.courseTitle, learnerName: result.learnerName, advisorName: result.advisorName, participants: result.participants };
});
export const sendMessage = onCall(options, async request => {
  const caller = identity(request);
  const id = field(request.data?.conversationId);
  const messageId = field(request.data?.messageId);
  if (!/^[a-zA-Z0-9_-]+$/.test(id) || !/^[a-zA-Z0-9-]+$/.test(messageId)) throw new HttpsError('invalid-argument', 'Invalid identifier.');
  const text = field(request.data?.text, 4000);
  const ref = db.doc('conversations/' + id);
  const message = ref.collection('messages').doc(messageId);
  const rate = db.doc('messageLimits/' + caller.uid);
  await db.runTransaction(async tx => {
    const [conversation, prior, limit] = await Promise.all([tx.get(ref), tx.get(message), tx.get(rate)]);
    if (!conversation.exists || (!admin(caller.token) && !conversation.data().participants.includes(caller.uid)))
      throw new HttpsError('permission-denied', 'Conversation unavailable.');
    if (prior.exists) return;
    if (Date.now() - (limit.data()?.lastSent || 0) < 1000) throw new HttpsError('resource-exhausted', 'Please wait a moment.');
    tx.create(message, { senderId: caller.uid, senderName: caller.token.name || 'Member', senderType: admin(caller.token) ? 'admin' : caller.token.role === 'Advisor' ? 'advisor' : 'user', text, createdAt: FieldValue.serverTimestamp() });
    tx.update(ref, { updatedAt: FieldValue.serverTimestamp(), ...(admin(caller.token) ? { needsAdmin: false } : {}) });
    tx.set(rate, { lastSent: Date.now() });
  });
  return { ok: true };
});
export const registerPushDevice = onCall(options, async request => {
  const caller = identity(request);
  const token = field(request.data?.token, 4096);
  const data = { token, uid: caller.uid, isAdmin: admin(caller.token), updatedAt: FieldValue.serverTimestamp() };
  await db.doc('pushDevices/' + key(token)).set(data);
  if (data.isAdmin) await db.doc('adminPushDevices/' + key(token)).set(data);
  else await db.doc('adminPushDevices/' + key(token)).delete();
  return { ok: true };
});

function dailyLesson(at = new Date()) {
  const all = courses.flatMap(course => course.modules.flatMap(module => module.lessons.map(lesson => ({ course, module, lesson }))));
  const seed = Number(localDate(at).replaceAll('-', ''));
  return all[seed % all.length];
}

export const sendDailyLessonNotification = onSchedule({ region: 'asia-south1', schedule: '0 9 * * *', timeZone: 'Asia/Kolkata' }, async () => {
  const selected = dailyLesson();
  if (!selected) return;
  const devices = (await db.collection('pushDevices').where('isAdmin', '==', false).limit(10000).get()).docs;
  const unique = [...new Map(devices.map(device => [device.data().token, device])).values()];
  const body = `Five-minute idea: ${selected.lesson.title}. Open today's lesson to learn the concept.`;
  for (let offset = 0; offset < unique.length; offset += 500) {
    const batch = unique.slice(offset, offset + 500);
    const result = await getMessaging().sendEachForMulticast({
      tokens: batch.map(device => device.data().token),
      data: { kind: 'lesson-digest', courseId: selected.course.id, moduleId: selected.module.id, lessonId: selected.lesson.id, body },
      webpush: { headers: { TTL: '86400' } }
    });
    await Promise.all(result.responses.map((response, index) =>
      ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
        ? batch[index].ref.delete() : Promise.resolve()));
  }
  console.info('daily lesson notification sent', { lessonId: selected.lesson.id, devices: unique.length });
});
export const requestVirtualConnect = onCall(options, async request => {
  const caller = identity(request);
  if (admin(caller.token)) throw new HttpsError('failed-precondition', 'Admins do not need to request a call.');
  const account = await getAuth().getUser(caller.uid).catch(() => null);
  if (!account || account.disabled) throw new HttpsError('permission-denied', 'Account unavailable.');
  const name = (account.displayName || caller.token.name || account.email?.split('@')[0] || 'A learner').trim().slice(0, 160);
  const requestRef = db.doc('virtualConnectRequests/' + caller.uid);
  const now = Date.now();
  const alreadyNotified = await db.runTransaction(async tx => {
    const previous = await tx.get(requestRef);
    const lastRequestedAt = previous.data()?.lastRequestedAt;
    const notifiedAt = previous.data()?.notifiedAt;
    if (typeof lastRequestedAt === 'number' && now - lastRequestedAt < 10 * 60 * 1000
      && typeof notifiedAt === 'number' && now - notifiedAt < 10 * 60 * 1000) return true;
    tx.set(requestRef, { uid: caller.uid, name, email: account.email || null, lastRequestedAt: now, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return false;
  });
  if (alreadyNotified) return { ok: true, alreadyRequested: true, notifiedDevices: 0 };
  let deviceDocs = (await db.collection('adminPushDevices').limit(500).get()).docs;
  if (!deviceDocs.length) {
    const adminIds = [];
    let pageToken;
    do {
      const page = await getAuth().listUsers(1000, pageToken);
      adminIds.push(...page.users.filter(user => !user.disabled && admin(user.customClaims || {})).map(user => user.uid));
      pageToken = page.pageToken;
    } while (pageToken);
    const deviceSnapshots = await Promise.all(adminIds.map(uid => db.collection('pushDevices').where('uid', '==', uid).limit(20).get()));
    deviceDocs = deviceSnapshots.flatMap(snapshot => snapshot.docs);
  }
  const uniqueDevices = [...new Map(deviceDocs.map(device => [device.data().token, device])).values()];
  console.info('virtual connect push targets', { learnerId: caller.uid, devices: uniqueDevices.length });
  if (!uniqueDevices.length) throw new HttpsError('failed-precondition', 'No admin notification device is registered yet.');
  const result = await getMessaging().sendEachForMulticast({
    tokens: uniqueDevices.map(device => device.data().token),
    data: { kind: 'virtual-connect', userName: name },
    webpush: { headers: { TTL: '3600' } }
  });
  await Promise.all(result.responses.map((response, i) =>
    ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
      ? uniqueDevices[i].ref.delete() : Promise.resolve()));
  console.info('virtual connect push result', { learnerId: caller.uid, success: result.successCount, failure: result.failureCount });
  if (!result.successCount) throw new HttpsError('unavailable', 'The admin notification could not be delivered.');
  await requestRef.set({ notifiedAt: now, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true, alreadyRequested: false, notifiedDevices: result.successCount };
});
export const notifyNewMessage = onDocumentCreated({ ...membershipAdminOptions, document: 'conversations/{conversationId}/messages/{messageId}' }, async event => {
  const message = event.data?.data();
  if (!message) return;
  const conversation = (await db.doc('conversations/' + event.params.conversationId).get()).data();
  if (!conversation) return;
  for (const uid of conversation.participants.filter(id => id !== message.senderId)) {
    const devices = await db.collection('pushDevices').where('uid', '==', uid).limit(20).get();
    if (devices.empty) continue;
    const result = await getMessaging().sendEachForMulticast({
      tokens: devices.docs.map(d => d.data().token),
      data: { kind: 'advisor-message', conversationId: event.params.conversationId },
      webpush: { headers: { TTL: '3600' } }
    });
    await Promise.all(result.responses.map((response, i) =>
      ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
        ? devices.docs[i].ref.delete() : Promise.resolve()));
  }
  if (conversation.type === 'jen' && message.aiStatus === 'failed') {
    const adminDevices = await db.collection('adminPushDevices').get();
    const devices = [...new Map(adminDevices.docs.map(device => [device.data().token, device])).values()];
    for (let offset = 0; offset < devices.length; offset += 500) {
      const batch = devices.slice(offset, offset + 500);
      const result = await getMessaging().sendEachForMulticast({
        tokens: batch.map(device => device.data().token),
        data: { kind: 'jen-admin-review', conversationId: event.params.conversationId },
        webpush: { headers: { TTL: '3600' } }
      });
      await Promise.all(result.responses.map((response, index) =>
        ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)
          ? batch[index].ref.delete() : Promise.resolve()));
    }
  }
});
