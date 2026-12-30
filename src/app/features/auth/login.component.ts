import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly errorMessage = signal('');
  readonly googleSignInBusy = signal(false);

  async signInWithGoogle(): Promise<void> {
    this.errorMessage.set('');
    this.googleSignInBusy.set(true);

    try {
      await this.auth.signInWithGoogle();
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
      await this.router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/welcome');
    } catch (error: unknown) {
      this.errorMessage.set(this.toUserMessage(error));
    } finally {
      this.googleSignInBusy.set(false);
    }
  }

  private toUserMessage(error: unknown): string {
    const code = typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

    switch (code) {
      case 'auth/popup-closed-by-user': return 'The Google sign-in window was closed before sign-in completed.';
      case 'auth/popup-blocked': return 'Your browser blocked the sign-in window. Allow pop-ups for vidyunnati.in and try again.';
      case 'auth/cancelled-popup-request': return 'A sign-in request is already open. Complete it or close it before trying again.';
      case 'auth/unauthorized-domain': return 'This website domain is not authorised in Firebase Authentication. Add vidyunnati.in to Firebase Authorized domains.';
      case 'auth/operation-not-allowed': return 'Google sign-in is not enabled in the Firebase project yet.';
      case 'auth/network-request-failed': return 'A network error interrupted Google sign-in. Check your connection and try again.';
      case 'auth/too-many-requests': return 'Too many sign-in attempts were made. Please try again later.';
      case 'auth/account-exists-with-different-credential': return 'An account already exists with this email using another sign-in method. Contact support.';
      case 'membership/pending': return error instanceof Error ? error.message : 'Your membership request is awaiting approval.';
      case 'membership/not-approved': return 'This Google account is not authorised yet. Request membership access first.';
      default:
        return 'Google sign-in could not be completed. Please try again or request membership access.';
    }
  }
}
