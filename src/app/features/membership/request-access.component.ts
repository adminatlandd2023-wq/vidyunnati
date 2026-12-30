import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AccessTier, MembershipService } from '../../core/services/membership.service';

@Component({
  selector: 'app-request-access',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './request-access.component.html',
  styleUrl: './request-access.component.scss'
})
export class RequestAccessComponent {
  private readonly membership = inject(MembershipService);
  private readonly formBuilder = inject(FormBuilder);
  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]], email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', Validators.maxLength(40)], country: ['', Validators.required], tier: ['trial' as AccessTier, Validators.required],
    billingName: [''], billingAddressLine1: [''], billingAddressLine2: [''], city: [''], stateProvince: [''], postalCode: [''], countryCode: ['', Validators.maxLength(3)],
    countryOfResidence: [''], servicesCountry: ['']
  });
  readonly busy = signal(false); readonly submitted = signal(false); readonly error = signal(''); readonly attempted = signal(false);

  get email(): string { return this.form.controls.email.value; }
  get monthlyPrice(): string { return /^(india|in|bharat)$/i.test(this.form.controls.country.value.trim()) ? '₹2,000/month' : '$800/month'; }
  get monthlySelected(): boolean { return this.form.controls.tier.value === 'monthly'; }

  fieldError(name: string, label: string): string {
    const control = this.form.controls[name as keyof typeof this.form.controls] as AbstractControl;
    if (!(control.touched || this.attempted()) || !control.invalid) return '';
    return control.errors?.['email'] ? 'Enter a valid email address.' : `${label} is required.`;
  }

  onTierChange(): void { this.updateBillingValidators(); }

  async submit(): Promise<void> {
    this.attempted.set(true); this.updateBillingValidators(); this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.error.set(''); this.busy.set(true);
    const value = this.form.getRawValue();
    try {
      await this.membership.requestAccess(value.email, value.name, {
        legalName: value.name, billingName: value.billingName, phoneNumber: value.phoneNumber,
        billingAddressLine1: value.billingAddressLine1, billingAddressLine2: value.billingAddressLine2,
        city: value.city, stateProvince: value.stateProvince, postalCode: value.postalCode,
        country: value.country, countryCode: value.countryCode,
        countryOfResidence: value.countryOfResidence || value.country, servicesCountry: value.servicesCountry || value.country
      }, value.tier);
      this.submitted.set(true);
    } catch (error: unknown) {
      this.error.set(error instanceof Error ? error.message : 'We could not save your request. Please try again.');
    } finally { this.busy.set(false); }
  }

  private updateBillingValidators(): void {
    const controls = ['billingName', 'billingAddressLine1', 'city', 'stateProvince', 'postalCode'] as const;
    for (const name of controls) {
      const control = this.form.controls[name];
      control.setValidators(this.monthlySelected ? Validators.required : null);
      control.updateValueAndValidity({ emitEvent: false });
    }
  }
}
