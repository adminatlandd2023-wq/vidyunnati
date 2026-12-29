# Production invoice template

This is the approved copy and layout used for issued commercial invoices. The invoice record freezes the customer's billing details, price, service month, and business settings at issue time.

## Email

**From:** Vidyunnati <adminatlandd2023@gmail.com>
**Subject:** Your Vidyunnati invoice {invoiceNumber} Â· {serviceMonthName} {year}

Hello {billingName},

Thank you for learning with Vidyunnati. Your invoice for the **{servicePeriodStart}â€“{servicePeriodEnd}** service period is attached.

**Amount due:** {currency} {totalAmount}
**Payment due:** {dueDate}
**Invoice number:** {invoiceNumber}

You can find the service details and payment information in the attached PDF. If anything in your billing details needs correcting, reply to this email before paying.

Warm regards,
Vidyunnati Â· SA HUF

The HTML version uses the site's dark plum background, pink accent, Manrope headings where email clients support it, and a plain text fallback. It must not suggest that payment has already been received.

## PDF attachment

**Filename:** `{invoiceNumberWithSlashesReplaced}.pdf`
**Heading:** Commercial invoice
**Header:** Vidyunnati, invoice number, actual issue date, due date
**Seller:** SA HUF legal name, registered address, PAN, business email
**Customer:** Customer ID, billing name and address, email, country where services are received
**Service:** Online educational services, monthly service period, quantity 1 month; SAC is shown only when verified
**Amounts:** Unit price, discount, subtotal, tax treatment and tax amount, total in the subscription currency
**Payment:** Bank name, account number, IFSC, and the invoice number to include as a payment reference
**Footer:** Authorised signatory and a contact email for billing questions

The issued PDF has no TEST or DRAFT watermark. Test PDFs retain their separate `TEST-` number series and prominent watermark.

## Current configuration

- The business record says SA HUF is unregistered for GST. The production PDF should therefore be a **commercial invoice**, not a GST tax invoice. [CBIC's sectoral FAQ](https://cbic-gst.gov.in/sectoral-faq.html) distinguishes ordinary commercial invoices from tax invoices issued by registered suppliers.
- The SAC master currently marks `999293` as **unverified**, so it is omitted from issued PDFs until the master record is verified.
- The expected RBI purpose code remains internal and is omitted from issued PDFs while unverified.
- International customers are directed to reply for transfer instructions because a SWIFT code is not in Business settings.

The monthly schedule runs at 10:00 AM Asia/Kolkata on the 25th. Only active subscriptions whose first billable month has begun are invoiced. Issued invoices and test previews use separate Firestore collections and numbering sequences.

For December 2026 only, the business requested invoices for all active subscribers. Two subscriptions that started after the 25th were included through an explicit, audited manual exception. The scheduled function does not use this exception; normal eligibility applies from January 2027.
