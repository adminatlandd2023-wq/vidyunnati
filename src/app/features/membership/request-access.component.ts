import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AccessTier, MembershipService } from '../../core/services/membership.service';

@Component({
  selector: 'app-request-access', standalone: true, imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './request-access.component.html', styleUrl: './request-access.component.scss'
})
export class RequestAccessComponent {
  private readonly membership = inject(MembershipService);
  email = ''; name = ''; phoneNumber = ''; billingName = ''; billingAddressLine1 = ''; billingAddressLine2 = '';
  city = ''; stateProvince = ''; postalCode = ''; country = ''; countryCode = ''; countryOfResidence = ''; servicesCountry = '';
  tier: AccessTier = 'trial';
  readonly busy = signal(false); readonly submitted = signal(false); readonly error = signal('');
  readonly attempted = signal(false);

  get monthlyPrice(): string { return /^(india|in|bharat)$/i.test(this.country.trim()) ? '₹2,000/month' : '$800/month'; }
  get monthlySelected(): boolean { return this.tier === 'monthly'; }

  fieldError(control: NgModel, label: string): string {
    if (!(control.touched || this.attempted()) || !control.invalid) return '';
    return control.errors?.['email'] ? 'Enter a valid email address.' : `${label} is required.`;
  }

  async submit(form: NgForm): Promise<void> {
    this.attempted.set(true);
    if (form.invalid) { form.control.markAllAsTouched(); return; }
    this.error.set(''); this.busy.set(true);
    try {
      await this.membership.requestAccess(this.email, this.name, {
        legalName: this.name, billingName: this.billingName, phoneNumber: this.phoneNumber,
        billingAddressLine1: this.billingAddressLine1, billingAddressLine2: this.billingAddressLine2,
        city: this.city, stateProvince: this.stateProvince, postalCode: this.postalCode,
        country: this.country, countryCode: this.countryCode, countryOfResidence: this.countryOfResidence || this.country,
        servicesCountry: this.servicesCountry || this.country
      }, this.tier);
      this.submitted.set(true);
    }
    catch (error: unknown) {
      const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
      this.error.set(code.includes('already-exists')
        ? 'An account with this email already exists. Sign in with Google instead.'
        : error instanceof Error ? error.message : 'We could not save your request. Please try again.');
    }
    finally { this.busy.set(false); }
  }
}
