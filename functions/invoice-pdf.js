import { readFileSync } from 'node:fs';
import { PDFDocument } from 'pdfkit';

const FONT = readFileSync(new URL('./assets/Manrope.ttf', import.meta.url));
const COLOR = { ink: '#17111D', muted: '#665A69', pink: '#DB4A83', pale: '#FAF2F6', line: '#E6DCE4', white: '#FFFFFF' };
const money = (minor, currency) => `${currency} ${(minor / 100).toFixed(2)}`;

function label(doc, text, x, y, width) {
  doc.font('Manrope').fontSize(8).fillColor(COLOR.muted).text(text.toUpperCase(), x, y, { width, characterSpacing: 0.7 });
}

function value(doc, text, x, y, width, size = 10) {
  doc.font('Manrope').fontSize(size).fillColor(COLOR.ink).text(String(text || '—'), x, y, { width, lineGap: 3 });
}

function addressLines(address) {
  return [address.line1, address.line2, [address.city, address.stateProvince, address.postalCode].filter(Boolean).join(', '), address.country]
    .filter(Boolean).join('\n');
}

export function renderInvoicePdf(invoice) {
  const test = invoice.test === true;
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 0, compress: true, info: {
      Title: `${invoice.number} - ${test ? 'invoice test' : 'commercial invoice'}`, Author: 'Vidyunnati',
      Subject: test ? 'Test document only; no invoice or payment obligation' : `Online educational services for ${invoice.serviceMonth}`
    } });
    const chunks = [];
    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    doc.registerFont('Manrope', FONT);

    doc.rect(0, 0, 595, 159).fill(COLOR.ink);
    doc.rect(0, 0, 595, 5).fill(COLOR.pink);
    doc.font('Manrope').fontSize(20).fillColor(COLOR.white).text('VIDYUNNATI', 42, 32);
    doc.fontSize(9).fillColor('#D7C8D2').text('SA HUF  /  ONLINE EDUCATIONAL SERVICES', 43, 65);
    doc.roundedRect(430, 29, 122, 28, 6).fill(COLOR.pink);
    doc.fontSize(9).fillColor(COLOR.white).text(test ? 'TEST DOCUMENT' : 'INVOICE', 439, 38, { width: 105, align: 'center' });
    doc.fontSize(23).fillColor(COLOR.white).text(test ? 'Invoice preview' : 'Commercial invoice', 42, 96);
    doc.fontSize(10).fillColor('#D7C8D2').text(invoice.number, 42, 129);

    if (test) doc.save().fillColor('#F7ECF2').opacity(0.45).rotate(-28, { origin: [300, 450] })
      .fontSize(42).text('TEST  •  NOT ISSUED', 32, 430, { width: 535, align: 'center' }).restore();

    label(doc, 'Bill from', 43, 184, 230);
    value(doc, invoice.business.legalEntityName, 43, 202, 235, 12);
    value(doc, invoice.business.registeredAddress, 43, 224, 235, 9);
    value(doc, `PAN: ${invoice.business.pan}`, 43, 279, 235, 9);
    value(doc, `GST: ${invoice.business.gstRegistrationStatus || 'Unregistered'}`, 43, 296, 235, 9);

    label(doc, 'Bill to', 319, 184, 230);
    value(doc, invoice.customer.billingName, 319, 202, 230, 12);
    value(doc, addressLines(invoice.customer.billingAddress), 319, 224, 230, 9);
    value(doc, invoice.customer.email, 319, 295, 230, 9);

    doc.moveTo(43, 330).lineTo(552, 330).strokeColor(COLOR.line).stroke();
    label(doc, 'Service period', 43, 345, 155);
    value(doc, `${invoice.servicePeriodStart} to ${invoice.servicePeriodEnd}`, 43, 362, 185, 9);
    label(doc, test ? 'Illustrative issue date' : 'Issue date', 257, 345, 145);
    value(doc, test ? invoice.illustrativeIssueDate : invoice.issueDate, 257, 362, 120, 9);
    label(doc, 'Payment due', 439, 345, 113);
    value(doc, invoice.dueDate, 439, 362, 113, 9);
    if (!test) value(doc, `Services received in ${invoice.customer.servicesCountry}`, 43, 385, 400, 8);

    doc.roundedRect(43, 404, 509, 39, 5).fill(COLOR.pale);
    label(doc, 'Description', 55, 416, 260);
    label(doc, 'Qty', 356, 416, 38);
    label(doc, 'Amount', 433, 416, 105);
    value(doc, invoice.serviceDescription, 55, 453, 275, 9);
    value(doc, `${invoice.quantity} ${invoice.unit}`, 352, 453, 75, 9);
    value(doc, money(invoice.unitPriceMinor, invoice.currency), 428, 453, 110, 9);
    doc.moveTo(43, 493).lineTo(552, 493).strokeColor(COLOR.line).stroke();
    if (test || invoice.sacVerified) value(doc, `SAC ${invoice.sacCode}${invoice.sacVerified ? '' : '  (verification pending)'}`, 55, 505, 310, 8);
    else value(doc, 'GST not charged - supplier unregistered', 55, 505, 310, 8);

    const amounts = [
      ['Subtotal', invoice.subtotalMinor], ['Discount', invoice.discountMinor], ['Tax', invoice.taxAmountMinor]
    ];
    amounts.forEach(([name, amount], index) => {
      value(doc, name, 352, 525 + index * 22, 80, 9);
      value(doc, money(amount, invoice.currency), 438, 525 + index * 22, 101, 9);
    });
    doc.roundedRect(340, 596, 212, 49, 6).fill(COLOR.ink);
    doc.font('Manrope').fontSize(9).fillColor('#E1D4DD').text('TOTAL', 352, 611);
    doc.fontSize(15).fillColor(COLOR.white).text(money(invoice.totalMinor, invoice.currency), 415, 607, { width: 125, align: 'right' });

    label(doc, 'Remittance details', 43, 666, 240);
    value(doc, `${invoice.business.bankName}  ·  ${invoice.business.bankAccountNumber}`, 43, 684, 290, 9);
    value(doc, `IFSC ${invoice.business.ifscCode}`, 43, 701, 290, 9);
    if (test && invoice.business.defaultPurposeCode) value(doc, `Expected purpose code ${invoice.business.defaultPurposeCode}`, 43, 718, 300, 8);
    if (!test) value(doc, `Payment reference ${invoice.number}`, 43, 718, 300, 8);
    if (!test && invoice.customer.servicesCountry !== 'India') value(doc, 'For international transfer instructions, reply to the billing email.', 43, 735, 505, 8);

    doc.moveTo(43, 755).lineTo(552, 755).strokeColor(COLOR.line).stroke();
    doc.font('Manrope').fontSize(8).fillColor(COLOR.muted)
      .text(test ? 'TEST ONLY. Not an issued invoice, tax document, or payment request.' :
        `Billing questions: ${invoice.business.businessEmail}  ·  Authorised signatory: ${invoice.business.authorisedSignatory}`, 43, 766, { width: 509 });
    doc.text(test ? `Generated ${invoice.generatedAt}  ·  ${invoice.customerId}  ·  ${invoice.subscriptionId}` :
      `Customer ${invoice.customerId}  ·  Subscription ${invoice.subscriptionId}  ·  Issued ${invoice.issueDate}`, 43, 787, { width: 509 });
    doc.end();
  });
}

export function renderInvoiceTestPdf(invoice) { return renderInvoicePdf(invoice); }
