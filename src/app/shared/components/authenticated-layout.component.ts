import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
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
export class AuthenticatedLayoutComponent {
  readonly auth = inject(AuthService);
  readonly virtualConnect = inject(VirtualConnectService);
  readonly push = inject(PushService);
  private readonly router = inject(Router);
  profileOpen = false;
  mobileOpen = false;

  async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigateByUrl('/');
  }
}
