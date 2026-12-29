import { OAuth2Client } from 'google-auth-library';
import { escapeInvoiceHtml } from './billing-policy.js';

const cleanHeader = value => String(value).replace(/[\r\n]/g, ' ').trim();
const wrapBase64 = value => value.match(/.{1,76}/g)?.join('\r\n') || '';

export function buildTestInvoiceMessage({ sender, recipient, invoice, pdf }) {
  const boundary = `vidyunnati_${invoice.number.replace(/[^A-Za-z0-9]/g, '_')}`;
  const subject = `TEST invoice preview ${invoice.number} - Vidyunnati`;
  const amount = `${invoice.currency} ${(invoice.totalMinor / 100).toFixed(2)}`;
  const plain = `Hello ${invoice.customer.billingName},\n\nAttached is a TEST preview for ${invoice.serviceMonth} (${amount}). This is not an issued invoice or a request for payment.\n\nVidyunnati`;
  const html = `<div style="background:#17111d;color:#f9edf4;padding:32px;font:15px Arial,sans-serif;max-width:640px;margin:auto"><div style="color:#ed75a5;font-weight:bold;letter-spacing:2px">VIDYUNNATI</div><h1 style="font-size:25px">Your invoice test preview</h1><p>Hello ${escapeInvoiceHtml(invoice.customer.billingName)},</p><p>Attached is a preview for the ${escapeInvoiceHtml(invoice.serviceMonth)} learning service period.</p><p style="font-size:21px;color:#ed75a5"><strong>${escapeInvoiceHtml(amount)}</strong></p><p style="border-top:1px solid #493547;padding-top:16px">TEST ONLY. This is not an issued invoice or a request for payment.</p></div>`;
  const attachmentName = cleanHeader(invoice.number.replaceAll('/', '-') + '.pdf');
  const lines = [
    `From: ${cleanHeader(sender)}`, `To: ${cleanHeader(recipient)}`, `Subject: ${cleanHeader(subject)}`,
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

export async function sendTestInvoiceWithGmail(config, { recipient, invoice, pdf }) {
  if (!config?.clientId || !config?.clientSecret || !config?.refreshToken || !config?.sender)
    throw new Error('Gmail API authorization is incomplete.');
  const auth = new OAuth2Client(config.clientId, config.clientSecret);
  auth.setCredentials({ refresh_token: config.refreshToken });
  const response = await auth.request({
    url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send', method: 'POST',
    data: { raw: buildTestInvoiceMessage({ sender: config.sender, recipient, invoice, pdf }) }
  });
  if (!response.data?.id) throw new Error('Gmail did not acknowledge the message.');
  return response.data.id;
}
