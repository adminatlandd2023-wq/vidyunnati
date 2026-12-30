import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { VirtualConnectService } from '../../core/services/virtual-connect.service';
import { PushService } from '../../features/advisor-messaging/push.service';
import { CourseSearchComponent } from './course-search.component';

@Component({
  selector: 'app-authenticated-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, CourseSearchComponent],
  templateUrl: './authenticated-layout.component.html',
  styleUrl: './authenticated-layout.component.scss'
})
export class AuthenticatedLayoutComponent implements OnInit, OnDestroy {
  readonly auth = inject(AuthService);
  readonly virtualConnect = inject(VirtualConnectService);
  readonly push = inject(PushService);
  private readonly router = inject(Router);
  profileOpen = false;
  mobileOpen = false;
  readonly trialNow = signal(Date.now());
  private trialTimer?: ReturnType<typeof setInterval>;

  ngOnInit(): void { this.trialTimer = setInterval(() => this.trialNow.set(Date.now()), 60_000); }
  ngOnDestroy(): void { if (this.trialTimer) clearInterval(this.trialTimer); }
  trialDaysRemaining(user: { accessTier?: string; trialEndsAt?: string | null }): number {
    if (user.accessTier !== 'trial' || !user.trialEndsAt) return 0;
    return Math.max(0, Math.ceil((new Date(user.trialEndsAt).getTime() - this.trialNow()) / 86400000));
  }
  trialProgress(user: { accessTier?: string; trialEndsAt?: string | null }): number {
    return Math.min(100, Math.round(this.trialDaysRemaining(user) / 30 * 100));
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigateByUrl('/');
  }
}
