import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MembershipService } from '../../core/services/membership.service';

@Component({
  selector: 'app-request-access', standalone: true, imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './request-access.component.html', styleUrl: './request-access.component.scss'
})
export class RequestAccessComponent {
  private readonly membership = inject(MembershipService);
  email = ''; name = ''; readonly busy = signal(false); readonly submitted = signal(false); readonly error = signal('');

  async submit(): Promise<void> {
    this.error.set(''); this.busy.set(true);
    try { await this.membership.requestAccess(this.email, this.name); this.submitted.set(true); }
    catch (error: unknown) {
      const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
      this.error.set(code.includes('already-exists')
        ? 'An account with this email already exists. Sign in with Google instead.'
        : error instanceof Error ? error.message : 'We could not save your request. Please try again.');
    }
    finally { this.busy.set(false); }
  }
}
