import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminBillingService, BillingCustomer, Subscription } from './admin-billing.service';
import { AdminWorkspaceService } from './admin-workspace.service';

@Component({ selector: 'app-admin-billing', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './billing.component.html', styleUrl: './billing.component.scss' })
export class BillingComponent implements OnInit {
  private readonly billing = inject(AdminBillingService);
  readonly workspace = inject(AdminWorkspaceService);
  readonly customers = signal<BillingCustomer[]>([]);
  readonly subscriptions = signal<Subscription[]>([]);
  readonly loading = signal(true); readonly saving = signal(false); readonly error = signal(''); readonly notice = signal('');
  readonly feeError = signal(''); readonly dateError = signal(''); readonly saveError = signal('');
  selectedCustomer = ''; effectiveFrom = ''; monthlyFee = 800; search = '';

  ngOnInit(): void { void this.load(); }
  subscription(customerId: string): Subscription | undefined { return this.subscriptions().find(item => item.customerId === customerId); }
  selectedSubscription(): Subscription | undefined { return this.selectedCustomer ? this.subscription(this.selectedCustomer) : undefined; }
  visibleCustomers(): BillingCustomer[] { const term = this.search.trim().toLowerCase(); return this.customers().filter(item => !term || `${item.legalName || ''} ${item.billingName || ''} ${item.email}`.toLowerCase().includes(term)); }
  select(customer: BillingCustomer): void { if (!this.workspace.confirmDiscard()) return; const sub = this.subscription(customer.customerId); this.selectedCustomer = customer.customerId; this.effectiveFrom = ''; this.monthlyFee = Number(sub?.monthlyFeeMinor ?? 80000) / 100; this.notice.set(''); this.workspace.markClean(); }
  markChanged(): void { this.workspace.markDirty(); this.notice.set(''); this.feeError.set(''); this.dateError.set(''); this.saveError.set(''); }
  async savePricing(): Promise<void> {
    this.feeError.set(!Number.isFinite(this.monthlyFee) || this.monthlyFee < 0 ? 'Enter a valid monthly fee of zero or more.' : '');
    this.dateError.set(!this.effectiveFrom ? 'Choose the month this price starts.' : '');
    if (!this.selectedCustomer || this.feeError() || this.dateError()) return;
    this.saving.set(true); this.error.set('');
    try { await this.billing.savePricing(this.selectedCustomer, this.effectiveFrom, this.monthlyFee); this.workspace.markClean(); this.notice.set('Pricing term saved.'); await this.load(); }
    catch { this.saveError.set('Pricing could not be saved. Check the date and amount, then try again.'); }
    finally { this.saving.set(false); }
  }
  private async load(): Promise<void> { this.loading.set(true); this.error.set(''); try { const data = await this.billing.list(); this.customers.set(data.customers); this.subscriptions.set(data.subscriptions); } catch { this.error.set('Billing records could not be loaded.'); } finally { this.loading.set(false); } }
}
