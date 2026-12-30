import { FieldValue } from 'firebase-admin/firestore';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { defineJsonSecret } from 'firebase-functions/params';
import { sendMembershipTestEmail } from './gmail-delivery.js';

const gmailOAuthConfig = defineJsonSecret('GMAIL_OAUTH_CONFIG');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const options = { region: 'asia-south1', cpu: 'gcf_gen1', maxInstances: 2 };
const required = (value, max) => {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new HttpsError('invalid-argument', 'Invalid input.');
  return value.trim();
};

export function createMembershipEmailTestCallables({ db, requireCurrentAdmin }) {
  const sendMembershipEmailTest = onCall({ ...options, secrets: [gmailOAuthConfig] }, async request => {
    const caller = await requireCurrentAdmin(request);
    const kind = required(request.data?.kind, 40);
    if (!['account_creation', 'access_approval'].includes(kind)) throw new HttpsError('invalid-argument', 'Choose a supported membership email.');
    const customerId = typeof request.data?.customerId === 'string' && request.data.customerId.trim()
      ? required(request.data.customerId, 40) : null;
    const recipient = required(request.data?.recipient, 320).toLowerCase();
    if (!emailPattern.test(recipient)) throw new HttpsError('invalid-argument', 'Enter a valid test recipient email.');
    const config = gmailOAuthConfig.value();
    if (!config?.clientId || !config?.clientSecret || !config?.refreshToken || !config?.sender)
      throw new HttpsError('failed-precondition', 'Gmail test delivery is not authorized yet.');
    const [customerSnapshot, subscriptionSnapshot] = customerId
      ? await Promise.all([db.doc('customers/' + customerId).get(), db.doc('subscriptions/' + customerId).get()])
      : [null, null];
    if (customerId && !customerSnapshot.exists) throw new HttpsError('not-found', 'Customer not found.');
    const customer = customerSnapshot?.data() || {};
    const subscription = subscriptionSnapshot?.exists ? subscriptionSnapshot.data() : {};
    const logRef = db.collection('email_logs').doc();
    await logRef.set({ type: `${kind}_test`, recipient, customerId: customerId || null, status: 'sending', createdBy: caller.uid, createdAt: FieldValue.serverTimestamp() });
    try {
      const gmailMessageId = await sendMembershipTestEmail(config, {
        kind, recipient, name: customer.billingName || customer.legalName || recipient.split('@')[0],
        tier: subscription.tier || 'monthly', startDate: subscription.startDate || null
      });
      await logRef.update({ status: 'accepted_by_gmail', gmailMessageId, acceptedAt: FieldValue.serverTimestamp() });
      return { ok: true, mailId: logRef.id };
    } catch (error) {
      const message = error?.response?.status === 401 ? 'Gmail authorization expired. Reconnect the sender account.' : 'Gmail could not accept the test email. Check the function logs and try again.';
      await logRef.update({ status: 'failed', error: message, failedAt: FieldValue.serverTimestamp() });
      throw new HttpsError('unavailable', message);
    }
  });
  return { sendMembershipEmailTest };
}
