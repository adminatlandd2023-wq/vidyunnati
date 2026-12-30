import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AdminBillingService, BillingCustomer, InvoiceTestPreview } from './admin-billing.service';
import { AdminWorkspaceService } from './admin-workspace.service';
import { AuthService } from '../../core/services/auth.service';

@Component({ selector: 'app-admin-invoice-test', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, FormsModule], templateUrl: './invoice-test.component.html', styleUrl: './invoice-test.component.scss' })
export class InvoiceTestComponent implements OnInit, OnDestroy {
  private readonly billing = inject(AdminBillingService);
  private readonly auth = inject(AuthService);
  private readonly sanitizer = inject(DomSanitizer);
  readonly workspace = inject(AdminWorkspaceService);
  readonly customers = signal<BillingCustomer[]>([]);
  readonly loading = signal(true);
  readonly generating = signal(false);
  readonly emailing = signal(false);
  readonly error = signal('');
  readonly preview = signal<InvoiceTestPreview | null>(null);
  readonly pdfUrl = signal('');
  readonly safePdfUrl = signal<SafeResourceUrl | null>(null);
  readonly deliveryStatus = signal('');
  readonly membershipEmailing = signal<'account_creation' | 'access_approval' | ''>('');
  readonly membershipEmailStatus = signal('');
  customerId = '';
  serviceMonth = new Date().toISOString().slice(0, 7);
  testRecipient = '';
  mailId = '';
  membershipRecipient = '';

  ngOnInit(): void { void this.load(); }
  ngOnDestroy(): void { this.clearPreview(); }

  clearPreview(): void {
    if (this.pdfUrl()) URL.revokeObjectURL(this.pdfUrl());
    this.pdfUrl.set('');
    this.safePdfUrl.set(null);
    this.preview.set(null);
    this.deliveryStatus.set('');
    this.mailId = '';
  }

  async generate(): Promise<void> {
    if (!this.customerId || !/^20\d{2}-(0[1-9]|1[0-2])$/.test(this.serviceMonth)) {
      this.error.set('Select a learner and a valid service month.'); return;
    }
    this.clearPreview(); this.generating.set(true); this.error.set('');
    try {
      const item = await this.billing.invoicePreview(this.customerId, this.serviceMonth);
      const binary = atob(item.pdfBase64);
      const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      this.pdfUrl.set(url);
      this.safePdfUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(url));
      this.preview.set(item);
      this.testRecipient = this.auth.currentUser()?.email || '';
    } catch (error: unknown) {
      this.error.set(error instanceof Error ? error.message : 'The test PDF could not be generated.');
    } finally { this.generating.set(false); }
  }

  async emailPreview(): Promise<void> {
    const item = this.preview();
    if (!item) return;
    this.emailing.set(true); this.error.set('');
    try {
      this.mailId = await this.billing.sendInvoiceTestEmail(item.previewId, this.testRecipient.trim());
      this.deliveryStatus.set('Gmail accepted the test email. Check the recipient inbox for delivery.');
    } catch (error: unknown) {
      this.error.set(error instanceof Error ? error.message : 'Gmail could not accept the test email.');
    } finally { this.emailing.set(false); }
  }

  async checkDelivery(): Promise<void> {
    if (!this.mailId) return;
    try {
      const result = await this.billing.invoiceTestEmailStatus(this.mailId);
      this.deliveryStatus.set(result.status === 'accepted_by_gmail' ? 'Gmail accepted the test email. Check the recipient inbox for delivery.' :
        result.status === 'failed' ? `Test send failed: ${result.error || 'Generate a new preview and try again.'}` : 'Test send is in progress.');
    } catch { this.error.set('Could not check the test email status.'); }
  }

  async sendMembershipEmail(kind: 'account_creation' | 'access_approval'): Promise<void> {
    if (!this.customerId || !this.membershipRecipient.trim()) {
      this.error.set('Select a learner and enter a test recipient email.'); return;
    }
    this.membershipEmailing.set(kind); this.error.set(''); this.membershipEmailStatus.set('');
    try {
      await this.billing.sendMembershipEmailTest(kind, this.customerId, this.membershipRecipient.trim());
      this.membershipEmailStatus.set(`${kind === 'account_creation' ? 'Account-creation' : 'Access-approval'} test email accepted by Gmail. Check the recipient inbox.`);
    } catch (error: unknown) {
      this.error.set(error instanceof Error ? error.message : 'Gmail could not accept the test email.');
    } finally { this.membershipEmailing.set(''); }
  }

  private async load(): Promise<void> {
    this.loading.set(true);
    try { this.customers.set((await this.billing.list()).customers); }
    catch { this.error.set('Customers could not be loaded.'); }
    finally { this.loading.set(false); }
  }
}
