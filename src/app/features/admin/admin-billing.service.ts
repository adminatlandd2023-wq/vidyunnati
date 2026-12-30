import { Injectable } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

export interface BillingCustomer { id: string; customerId: string; email: string; legalName?: string; billingName?: string; billingAddress?: Record<string, string>; countryOfResidence?: string; servicesCountry?: string; }
export interface Subscription { id: string; subscriptionId: string; customerId: string; status: string; currency: string; monthlyFeeMinor: number; pricingTerms?: Array<{ effectiveFrom: string; monthlyFeeMinor: number; currency: string }>; startDate: string; billingTiming: string; paymentDueDay: number; }
export interface BillingMaster { id: string; type: 'sac' | 'purpose'; code: string; description: string; verified?: boolean; }
export interface BillingData { customers: BillingCustomer[]; subscriptions: Subscription[]; masters: BillingMaster[]; todos: Array<{ id: string; title: string; status: string }>; }
export type BusinessSettings = Record<string, string>;
export interface InvoiceTestPreview { previewId: string; number: string; customerId: string; recipient: string; customerName: string; servicePeriod: string; currency: string; amount: number; dueDate: string; test: boolean; pdfBase64: string; }
export interface InvoiceRegisterRow { id: string; customerId: string; customerName: string; customerEmail: string; invoice?: { number: string; serviceMonth: string; totalMinor: number; dueDate: string; }; status: string; paymentStatus?: string; amountPaidMinor?: number; emailStatus?: string; lastError?: string; storagePath?: string; }
export interface BillingRunRow { id: string; serviceMonth: string; source: string; status: string; failedCount?: number; eligibleCount?: number; }
export interface PaymentRow { id: string; paymentId: string; customerId: string; invoiceId?: string; paymentDate: string; paymentCurrency: string; grossForeignAmountMinor: number; reconciliationStatus: string; bankReference?: string; }
export interface InvoiceRegisterData { invoices: InvoiceRegisterRow[]; billingRuns: BillingRunRow[]; payments: PaymentRow[]; }

@Injectable({ providedIn: 'root' })
export class AdminBillingService {
  private functions() { return getFunctions(getApp(), 'asia-south1'); }
  async list(): Promise<BillingData> {
    const callable = httpsCallable<void, BillingData>(this.functions(), 'listBillingData', { timeout: 30000 });
    return (await callable()).data;
  }
  async savePricing(customerId: string, effectiveFrom: string, monthlyFee: number): Promise<void> {
    const callable = httpsCallable<{ customerId: string; effectiveFrom: string; monthlyFee: number }, { ok: boolean }>(this.functions(), 'saveSubscriptionPricing');
    await callable({ customerId, effectiveFrom, monthlyFee });
  }
  async saveMaster(type: 'sac' | 'purpose', code: string, description: string, verified: boolean): Promise<void> {
    const callable = httpsCallable<{ type: string; code: string; description: string; verified: boolean }, { ok: boolean }>(this.functions(), 'saveBillingMaster');
    await callable({ type, code, description, verified });
  }
  async businessSettings(): Promise<BusinessSettings | null> {
    const callable = httpsCallable<void, { settings: BusinessSettings | null }>(this.functions(), 'getBusinessSettings');
    return (await callable()).data.settings;
  }
  async saveBusinessSettings(settings: BusinessSettings): Promise<void> {
    const callable = httpsCallable<{ settings: BusinessSettings }, { ok: boolean }>(this.functions(), 'saveBusinessSettings');
    await callable({ settings });
  }
  async invoicePreview(customerId: string, serviceMonth: string): Promise<InvoiceTestPreview> {
    const callable = httpsCallable<{ customerId: string; serviceMonth: string }, { ok: boolean; preview: InvoiceTestPreview }>(this.functions(), 'sendInvoicePreview', { timeout: 60000 });
    return (await callable({ customerId, serviceMonth })).data.preview;
  }
  async sendInvoiceTestEmail(previewId: string, recipient: string): Promise<string> {
    const callable = httpsCallable<{ previewId: string; recipient: string }, { mailId: string }>(this.functions(), 'sendInvoiceTestEmail');
    return (await callable({ previewId, recipient })).data.mailId;
  }
  async invoiceTestEmailStatus(mailId: string): Promise<{ status: string; error: string | null }> {
    const callable = httpsCallable<{ mailId: string }, { status: string; error: string | null }>(this.functions(), 'getInvoiceTestEmailStatus');
    return (await callable({ mailId })).data;
  }
  async sendMembershipEmailTest(kind: 'account_creation' | 'access_approval', customerId: string, recipient: string): Promise<string> {
    const callable = httpsCallable<{ kind: string; customerId: string; recipient: string }, { mailId: string }>(this.functions(), 'sendMembershipEmailTest');
    return (await callable({ kind, customerId, recipient })).data.mailId;
  }
  async invoiceRegister(): Promise<InvoiceRegisterData> {
    const callable = httpsCallable<void, InvoiceRegisterData>(this.functions(), 'listInvoiceRegister', { timeout: 30000 });
    return (await callable()).data;
  }
  async retryInvoiceEmail(invoiceId: string): Promise<string> {
    const callable = httpsCallable<{ invoiceId: string }, { status: string }>(this.functions(), 'retryInvoiceEmail', { timeout: 60000 });
    return (await callable({ invoiceId })).data.status;
  }
  async recordPayment(input: { customerId: string; invoiceId?: string; paymentDate: string; amountMinor: number; currency: string; bankReference: string; }): Promise<{ reconciliationStatus: string; paymentStatus?: string; allocatedMinor: number; unallocatedMinor: number; duplicate?: boolean }> {
    const callable = httpsCallable<typeof input, { reconciliationStatus: string; paymentStatus?: string; allocatedMinor: number; unallocatedMinor: number; duplicate?: boolean }>(this.functions(), 'recordPayment');
    return (await callable(input)).data;
  }
}
