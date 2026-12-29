import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminBillingService, BillingRunRow, InvoiceRegisterRow, PaymentRow } from './admin-billing.service';

@Component({ selector: 'app-admin-invoice-register', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './invoice-register.component.html', styleUrl: './invoice-register.component.scss' })
export class InvoiceRegisterComponent implements OnInit {
  private readonly billing = inject(AdminBillingService);
  readonly invoices = signal<InvoiceRegisterRow[]>([]);
  readonly runs = signal<BillingRunRow[]>([]);
  readonly payments = signal<PaymentRow[]>([]);
  readonly loading = signal(true); readonly saving = signal(false); readonly retrying = signal('');
  readonly error = signal(''); readonly notice = signal('');
  search = ''; status = 'all'; selected: InvoiceRegisterRow | null = null;
  paymentDate = new Date().toISOString().slice(0, 10); paymentAmount = ''; paymentReference = '';

  ngOnInit(): void { void this.load(); }
  visible(): InvoiceRegisterRow[] { const term = this.search.trim().toLowerCase(); return this.invoices().filter(item => {
    const matchesText = !term || `${item.customerName} ${item.customerEmail} ${item.invoice?.number || ''}`.toLowerCase().includes(term);
    const matchesStatus = this.status === 'all' || (this.status === 'failures' ? this.isFailure(item) : (item.paymentStatus || 'Unpaid') === this.status);
    return matchesText && matchesStatus;
  }); }
  isFailure(item: InvoiceRegisterRow): boolean { return ['failed', 'generation_failed'].includes(item.emailStatus || '') || item.status === 'generation_failed'; }
  select(item: InvoiceRegisterRow): void { this.selected = item; this.paymentAmount = ''; this.paymentReference = ''; this.notice.set(''); }
  async retry(item: InvoiceRegisterRow): Promise<void> { this.retrying.set(item.id); this.error.set(''); try { await this.billing.retryInvoiceEmail(item.id); this.notice.set('Email retry accepted by Gmail.'); await this.load(); } catch (error: unknown) { this.error.set(error instanceof Error ? error.message : 'The email retry failed.'); } finally { this.retrying.set(''); } }
  async recordPayment(): Promise<void> {
    const item = this.selected;
    const amount = Number(this.paymentAmount);
    if (!item || !item.invoice?.number || !Number.isFinite(amount) || amount <= 0 || !this.paymentDate) { this.error.set('Choose an invoice, payment date, and amount greater than zero.'); return; }
    this.saving.set(true); this.error.set('');
    try {
      const result = await this.billing.recordPayment({ customerId: item.customerId, invoiceId: item.id, paymentDate: this.paymentDate, amountMinor: Math.round(amount * 100), currency: item.invoice ? 'USD' : 'USD', bankReference: this.paymentReference.trim() });
      this.notice.set(result.duplicate ? 'That bank reference was already recorded for this invoice.' : result.unallocatedMinor ? `Payment recorded; ${result.unallocatedMinor / 100} remains for manual review.` : `Payment recorded and invoice marked ${result.paymentStatus}.`);
      await this.load(); this.selected = null;
    } catch (error: unknown) { this.error.set(error instanceof Error ? error.message : 'Payment could not be recorded.'); } finally { this.saving.set(false); }
  }
  private async load(): Promise<void> { this.loading.set(true); this.error.set(''); try { const data = await this.billing.invoiceRegister(); this.invoices.set(data.invoices); this.runs.set(data.billingRuns); this.payments.set(data.payments); } catch (error: unknown) { this.error.set(error instanceof Error ? error.message : 'Invoice register could not be loaded.'); } finally { this.loading.set(false); } }
}
