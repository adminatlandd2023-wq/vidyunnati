import { OAuth2Client } from 'google-auth-library';
import { escapeInvoiceHtml } from './billing-policy.js';

const cleanHeader = value => String(value).replace(/[\r\n]/g, ' ').trim();
const wrapBase64 = value => value.match(/.{1,76}/g)?.join('\r\n') || '';

export function buildInvoiceMessage({ sender, recipient, invoice, pdf }) {
  const test = invoice.test === true;
  const boundary = `vidyunnati_${invoice.number.replace(/[^A-Za-z0-9]/g, '_')}`;
  const month = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${invoice.serviceMonth}-01T00:00:00Z`));
  const subject = test ? `TEST invoice preview ${invoice.number} - Vidyunnati` : `Your Vidyunnati invoice ${invoice.number} - ${month}`;
  const amount = `${invoice.currency} ${(invoice.totalMinor / 100).toFixed(2)}`;
  const plain = test ? `Hello ${invoice.customer.billingName},\n\nAttached is a TEST preview for ${invoice.serviceMonth} (${amount}). This is not an issued invoice or a request for payment.\n\nVidyunnati` :
    `Hello ${invoice.customer.billingName},\n\nThank you for learning with Vidyunnati. Your invoice for ${invoice.servicePeriodStart} to ${invoice.servicePeriodEnd} is attached.\n\nAmount due: ${amount}\nPayment due: ${invoice.dueDate}\nInvoice number: ${invoice.number}\n\nYou can find the service details and payment information in the attached PDF. If anything in your billing details needs correcting, reply to this email before paying.\n\nWarm regards,\nVidyunnati - SA HUF`;
  const html = test ? `<div style="background:#17111d;color:#f9edf4;padding:32px;font:15px Arial,sans-serif;max-width:640px;margin:auto"><div style="color:#ed75a5;font-weight:bold;letter-spacing:2px">VIDYUNNATI</div><h1 style="font-size:25px">Your invoice test preview</h1><p>Hello ${escapeInvoiceHtml(invoice.customer.billingName)},</p><p>Attached is a preview for the ${escapeInvoiceHtml(invoice.serviceMonth)} learning service period.</p><p style="font-size:21px;color:#ed75a5"><strong>${escapeInvoiceHtml(amount)}</strong></p><p style="border-top:1px solid #493547;padding-top:16px">TEST ONLY. This is not an issued invoice or a request for payment.</p></div>` :
    `<div style="background:#17111d;color:#f9edf4;padding:32px;font:15px Manrope,Arial,sans-serif;max-width:640px;margin:auto"><div style="color:#ed75a5;font-weight:bold;letter-spacing:2px">VIDYUNNATI</div><h1 style="font-size:25px;font-weight:700">Your ${escapeInvoiceHtml(month)} invoice</h1><p>Hello ${escapeInvoiceHtml(invoice.customer.billingName)},</p><p>Thank you for learning with Vidyunnati. Your invoice for the <strong>${escapeInvoiceHtml(invoice.servicePeriodStart)} to ${escapeInvoiceHtml(invoice.servicePeriodEnd)}</strong> service period is attached.</p><div style="border:1px solid #493547;border-radius:8px;padding:18px;margin:24px 0"><p style="margin:0 0 12px">Amount due: <strong style="color:#ed75a5">${escapeInvoiceHtml(amount)}</strong></p><p style="margin:0 0 12px">Payment due: <strong>${escapeInvoiceHtml(invoice.dueDate)}</strong></p><p style="margin:0">Invoice number: <strong>${escapeInvoiceHtml(invoice.number)}</strong></p></div><p>You can find the service details and payment information in the attached PDF. If anything in your billing details needs correcting, reply to this email before paying.</p><p style="margin-top:28px">Warm regards,<br>Vidyunnati · SA HUF</p></div>`;
  const attachmentName = cleanHeader(invoice.number.replaceAll('/', '-') + '.pdf');
  const lines = [
    `From: Vidyunnati <${cleanHeader(sender)}>`, `To: ${cleanHeader(recipient)}`, `Subject: ${cleanHeader(subject)}`,
    'MIME-Version: 1.0', `Content-Type: multipart/mixed; boundary="${boundary}"`, '',
    `--${boundary}`, 'Content-Type: multipart/alternative; boundary="' + boundary + '_body"', '',
    `--${boundary}_body`, 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '',
    wrapBase64(Buffer.from(plain).toString('base64')), '',
    `--${boundary}_body`, 'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64', '',
    wrapBase64(Buffer.from(html).toString('base64')), '', `--${boundary}_body--`, '',
    `--${boundary}`, `Content-Type: application/pdf; name="${attachmentName}"`,
    `Content-Disposition: attachment; filename="${attachmentName}"`, 'Content-Transfer-Encoding: base64', '',
    wrapBase64(pdf.toString('base64')), '', `--${boundary}--`, ''
  ];
  return Buffer.from(lines.join('\r\n')).toString('base64url');
}

export function buildTestInvoiceMessage(args) { return buildInvoiceMessage(args); }

function buildPlainTestEmail({ kind, recipient, name, tier, startDate }) {
  const greeting = name || recipient.split('@')[0];
  if (kind === 'account_creation') {
    return {
      subject: 'TEST: Your Vidyunnati account is ready',
      plain: `Hello ${greeting},\n\nYour Vidyunnati account has been created. You can sign in with the approved Google account ${recipient}.\n\nTEST ONLY - this message was sent from the Admin email test screen.\n\nVidyunnati`
    };
  }
  return {
    subject: 'TEST: Your Vidyunnati access is approved',
    plain: `Hello ${greeting},\n\nYour Vidyunnati ${tier || 'membership'} access has been approved${startDate ? ` from ${startDate}` : ''}. Sign in with the approved Google account ${recipient}.\n\nTEST ONLY - this message was sent from the Admin email test screen.\n\nVidyunnati`
  };
}

export function buildMembershipTestMessage({ kind, recipient, name, tier, startDate }) {
  const copy = buildPlainTestEmail({ kind, recipient, name, tier, startDate });
  const safeName = escapeInvoiceHtml(name || recipient.split('@')[0]);
  const title = kind === 'account_creation' ? 'Your account is ready' : 'Your access is approved';
  const body = kind === 'account_creation'
    ? `Your Vidyunnati account has been created. Sign in with the approved Google account <strong>${escapeInvoiceHtml(recipient)}</strong>.`
    : `Your Vidyunnati <strong>${escapeInvoiceHtml(tier || 'membership')}</strong> access has been approved${startDate ? ` from <strong>${escapeInvoiceHtml(startDate)}</strong>` : ''}. Sign in with the approved Google account <strong>${escapeInvoiceHtml(recipient)}</strong>.`;
  const html = `<div style="background:#17111d;color:#f9edf4;padding:32px;font:15px Manrope,Arial,sans-serif;max-width:640px;margin:auto"><div style="color:#ed75a5;font-weight:bold;letter-spacing:2px">VIDYUNNATI</div><h1 style="font-size:25px;font-weight:700">${title}</h1><p>Hello ${safeName},</p><p>${body}</p><p style="border-top:1px solid #493547;padding-top:16px;color:#ed75a5;font-weight:700">TEST ONLY. Sent from the Admin email test screen.</p><p style="margin-top:28px">Warm regards,<br>Vidyunnati · SA HUF</p></div>`;
  return { subject: copy.subject, plain: copy.plain, html };
}

export async function sendMembershipTestEmail(config, { kind, recipient, name, tier, startDate }) {
  if (!config?.clientId || !config?.clientSecret || !config?.refreshToken || !config?.sender)
    throw new Error('Gmail API authorization is incomplete.');
  const message = buildMembershipTestMessage({ kind, recipient, name, tier, startDate });
  const raw = Buffer.from([
    `From: ${cleanHeader(config.sender)}`,
    `To: ${cleanHeader(recipient)}`,
    `Subject: ${cleanHeader(message.subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8', '', message.html,
  ].join('\r\n')).toString('base64url');
  const auth = new OAuth2Client(config.clientId, config.clientSecret);
  auth.setCredentials({ refresh_token: config.refreshToken });
  const response = await auth.request({ url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send', method: 'POST', data: { raw } });
  if (!response.data?.id) throw new Error('Gmail did not acknowledge the message.');
  return response.data.id;
}

export async function sendInvoiceWithGmail(config, { recipient, invoice, pdf }) {
  if (!config?.clientId || !config?.clientSecret || !config?.refreshToken || !config?.sender)
    throw new Error('Gmail API authorization is incomplete.');
  const auth = new OAuth2Client(config.clientId, config.clientSecret);
  auth.setCredentials({ refresh_token: config.refreshToken });
  const response = await auth.request({
    url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send', method: 'POST',
    data: { raw: buildInvoiceMessage({ sender: config.sender, recipient, invoice, pdf }) }
  });
  if (!response.data?.id) throw new Error('Gmail did not acknowledge the message.');
  return response.data.id;
}

export async function sendTestInvoiceWithGmail(config, args) { return sendInvoiceWithGmail(config, args); }
