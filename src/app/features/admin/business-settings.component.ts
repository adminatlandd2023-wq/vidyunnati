import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminBillingService, BusinessSettings } from './admin-billing.service';
import { AdminWorkspaceService } from './admin-workspace.service';

type SettingField = { key: string; label: string; required?: boolean };

@Component({ selector: 'app-business-settings', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, ReactiveFormsModule], templateUrl: './business-settings.component.html', styleUrl: './business-settings.component.scss' })
export class BusinessSettingsComponent implements OnInit {
  private readonly billing = inject(AdminBillingService);
  readonly workspace = inject(AdminWorkspaceService);
  readonly loading = signal(true); readonly saving = signal(false); readonly error = signal(''); readonly notice = signal(''); readonly showBankAccount = signal(false);
  settings: BusinessSettings = {};
  readonly settingsForm = new FormGroup<Record<string, FormControl<string>>>({});
  readonly groups: Array<{ title: string; fields: SettingField[] }> = [
    { title: 'Legal identity', fields: [
      { key: 'legalEntityName', label: 'Legal entity name', required: true }, { key: 'entityConstitution', label: 'Entity constitution' },
      { key: 'registeredAddress', label: 'Registered address', required: true }, { key: 'pan', label: 'PAN', required: true },
      { key: 'businessEmail', label: 'Business email', required: true }, { key: 'authorisedSignatory', label: 'Authorised signatory', required: true },
      { key: 'gstRegistrationStatus', label: 'GST registration status' }, { key: 'gstin', label: 'GSTIN, if applicable' }
    ] },
    { title: 'Bank and remittance', fields: [
      { key: 'bankName', label: 'Bank name', required: true }, { key: 'bankAccountNumber', label: 'Bank account number', required: true },
      { key: 'ifscCode', label: 'IFSC code', required: true }, { key: 'bankBranchAddress', label: 'Bank branch address' },
      { key: 'defaultPurposeCode', label: 'Default RBI purpose code' }
    ] },
    { title: 'Invoice defaults', fields: [
      { key: 'defaultInvoiceCurrency', label: 'Invoice currency' }, { key: 'defaultServiceDescription', label: 'Service description' },
      { key: 'defaultSacCode', label: 'Default SAC code' }, { key: 'financialYearStart', label: 'Financial year start (MM-DD)' },
      { key: 'invoiceNumberPrefix', label: 'Invoice prefix' }, { key: 'businessTimezone', label: 'Business time zone' },
      { key: 'invoiceTemplate', label: 'Invoice template reference' }, { key: 'emailTemplate', label: 'Email template reference' }
    ] }
  ];
  ngOnInit(): void { for (const field of this.groups.flatMap(group => group.fields)) this.settingsForm.addControl(field.key, new FormControl('', { nonNullable: true, validators: field.required ? Validators.required : [] })); void this.load(); }
  fieldType(key: string): string { return key === 'bankAccountNumber' && !this.showBankAccount() ? 'password' : key === 'businessEmail' ? 'email' : 'text'; }
  change(): void { this.workspace.markDirty(); this.notice.set(''); }
  async save(): Promise<void> {
    this.saving.set(true); this.error.set('');
    try { await this.billing.saveBusinessSettings(this.settingsForm.getRawValue()); this.workspace.markClean(); this.notice.set('Business settings saved.'); }
    catch (error: unknown) { this.error.set(error instanceof Error ? error.message : 'Business settings could not be saved.'); }
    finally { this.saving.set(false); }
  }
  private async load(): Promise<void> {
    this.loading.set(true);
    try { this.settings = await this.billing.businessSettings() || {}; this.settingsForm.patchValue(this.settings); }
    catch { this.error.set('Business settings could not be loaded.'); }
    finally { this.loading.set(false); }
  }
}
