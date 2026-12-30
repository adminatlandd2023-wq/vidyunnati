import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminBillingService, BillingMaster } from './admin-billing.service';
import { AdminWorkspaceService } from './admin-workspace.service';

@Component({ selector: 'app-admin-billing-masters', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, FormsModule, ReactiveFormsModule], templateUrl: './billing-masters.component.html', styleUrl: './billing-masters.component.scss' })
export class BillingMastersComponent implements OnInit {
  private readonly billing = inject(AdminBillingService); readonly workspace = inject(AdminWorkspaceService);
  private readonly formBuilder = inject(FormBuilder);
  readonly masterForm = this.formBuilder.nonNullable.group({ code: ['', [Validators.required, Validators.maxLength(40)]], description: ['', [Validators.required, Validators.maxLength(300)]], verified: false });
  readonly masters = signal<BillingMaster[]>([]); readonly loading = signal(true); readonly saving = signal(false); readonly error = signal(''); readonly notice = signal('');
  readonly codeError = signal(''); readonly descriptionError = signal(''); readonly saveError = signal('');
  type: 'sac' | 'purpose' = 'sac';
  ngOnInit(): void { void this.load(); }
  filtered(): BillingMaster[] { return this.masters().filter(item => item.type === this.type); }
  choose(item: BillingMaster): void { if (!this.workspace.confirmDiscard()) return; this.masterForm.reset({ code: item.code, description: item.description, verified: !!item.verified }); this.workspace.markClean(); this.notice.set(''); }
  changed(): void { this.workspace.markDirty(); this.notice.set(''); this.codeError.set(''); this.descriptionError.set(''); this.saveError.set(''); }
  switchType(type: 'sac' | 'purpose'): void { if (!this.workspace.confirmDiscard()) return; this.type = type; this.masterForm.reset({ code: '', description: '', verified: false }); this.workspace.markClean(); }
  async save(): Promise<void> { const value = this.masterForm.getRawValue(); this.codeError.set(value.code.trim() ? '' : 'Enter a code.'); this.descriptionError.set(value.description.trim() ? '' : 'Enter a description.'); this.masterForm.markAllAsTouched(); if (this.masterForm.invalid || this.codeError() || this.descriptionError()) return; this.saving.set(true); this.error.set(''); try { await this.billing.saveMaster(this.type, value.code, value.description, value.verified); this.workspace.markClean(); this.notice.set('Master record saved.'); await this.load(); } catch { this.saveError.set('Could not save this record. Review its code and description, then try again.'); } finally { this.saving.set(false); } }
  private async load(): Promise<void> { this.loading.set(true); try { this.masters.set((await this.billing.list()).masters); } catch { this.error.set('Billing masters could not be loaded.'); } finally { this.loading.set(false); } }
}
