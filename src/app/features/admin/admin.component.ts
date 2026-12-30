import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminWorkspaceService } from './admin-workspace.service';

@Component({
  selector: 'app-admin', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin.component.html', styleUrl: './admin.component.scss'
})
export class AdminComponent {
  readonly workspace = inject(AdminWorkspaceService);
  readonly tabs = [
    { label: 'Users', path: '/admin/users' },
    { label: 'Customers & subscriptions', path: '/admin/billing' },
    { label: 'Billing setup', path: '/admin/masters' },
    { label: 'Business settings', path: '/admin/business' },
    { label: 'Invoice register', path: '/admin/invoices' },
    { label: 'Invoice test', path: '/admin/invoice-test' }
  ];

  @HostListener('window:beforeunload', ['$event'])
  protectRefresh(event: BeforeUnloadEvent): void {
    if (this.workspace.dirty()) { event.preventDefault(); event.returnValue = ''; }
  }
}
