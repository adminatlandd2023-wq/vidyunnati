import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminBillingService, BillingCustomer } from './admin-billing.service';
import { AdminWorkspaceService } from './admin-workspace.service';
import { AuthService } from '../../core/services/auth.service';

@Component({ selector: 'app-admin-invoice-test', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './invoice-test.component.html', styleUrl: './invoice-test.component.scss' })
export class InvoiceTestComponent implements OnInit {
  private readonly billing = inject(AdminBillingService); private readonly auth = inject(AuthService); readonly workspace = inject(AdminWorkspaceService);
  readonly customers = signal<BillingCustomer[]>([]); readonly loading = signal(true); readonly sending = signal(false); readonly emailing = signal(false); readonly error = signal(''); readonly preview = signal<Awaited<ReturnType<AdminBillingService['invoicePreview']>> | null>(null);
  readonly deliveryStatus = signal('');
  customerId = ''; testRecipient = ''; mailId = '';
  ngOnInit(): void { void this.load(); }
  selectCustomer(value: string): void { this.customerId = value; this.preview.set(null); this.deliveryStatus.set(''); this.mailId = ''; }
  async send(): Promise<void> { if (!this.customerId) { this.error.set('Select a learner first.'); return; } this.sending.set(true); this.error.set(''); try { this.preview.set(await this.billing.invoicePreview(this.customerId)); this.testRecipient = this.auth.currentUser()?.email || ''; this.deliveryStatus.set(''); this.mailId = ''; } catch { this.error.set('The invoice preview could not be created.'); } finally { this.sending.set(false); } }
  async emailPreview(): Promise<void> {
    const preview = this.preview();
    if (!preview) return;
    this.emailing.set(true); this.error.set('');
    try { this.mailId = await this.billing.sendInvoiceTestEmail(preview.previewId, this.testRecipient.trim()); this.deliveryStatus.set('Queued for delivery. Check the status below.'); }
    catch (error: unknown) { this.error.set(error instanceof Error ? error.message : 'Test email could not be queued.'); }
    finally { this.emailing.set(false); }
  }
  async checkDelivery(): Promise<void> {
    if (!this.mailId) return;
    try { const result = await this.billing.invoiceTestEmailStatus(this.mailId); this.deliveryStatus.set(result.status === 'SUCCESS' ? 'Email sent successfully.' : result.status === 'ERROR' ? `Delivery failed: ${result.error || 'Check the email extension logs.'}` : `Delivery status: ${result.status}`); }
    catch { this.error.set('Could not check email delivery status.'); }
  }
  private async load(): Promise<void> { this.loading.set(true); try { this.customers.set((await this.billing.list()).customers); } catch { this.error.set('Customers could not be loaded.'); } finally { this.loading.set(false); } }
}
