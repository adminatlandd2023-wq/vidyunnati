import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { AdminUsersService, PlatformUser } from './admin-users.service';
import { AccessTier, MembershipRequest } from '../../core/services/membership.service';

@Component({
  selector: 'app-users',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {
  private readonly usersService = inject(AdminUsersService);
  private generation = 0;

  readonly users = signal<PlatformUser[]>([]);
  readonly loading = signal(true);
  readonly loadingMore = signal(false);
  readonly error = signal('');
  readonly membershipRequests = signal<MembershipRequest[]>([]);
  readonly membershipError = signal('');
  readonly approvingEmail = signal('');
  readonly rejectingEmail = signal('');
  readonly accessBusyUid = signal('');
  readonly tierBusyUid = signal('');
  readonly nextPageToken = signal<string | null>(null);
  readonly searchTerm = signal('');
  readonly roleFilter = signal('all');
  readonly statusFilter = signal('all');
  readonly selectedUid = signal<string | null>(null);

  readonly directoryUsers = computed(() => this.users().filter(user => user.role !== 'Learner' || user.membershipStatus === 'approved'));

  readonly visibleUsers = computed(() => {
    const search = this.searchTerm().trim().toLocaleLowerCase();
    return this.directoryUsers()
      .filter(user => this.roleFilter() === 'all' || user.role === this.roleFilter())
      .filter(user => this.statusFilter() === 'all' || (this.statusFilter() === 'disabled') === user.disabled)
      .filter(user => !search || [user.uid, user.email, user.displayName, user.phoneNumber,
        ...user.providerData.map(provider => provider.providerId)].some(value => value?.toLocaleLowerCase().includes(search)))
      .sort((a, b) => (Date.parse(b.metadata.creationTime || '') || 0) - (Date.parse(a.metadata.creationTime || '') || 0));
  });

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    const generation = ++this.generation;
    this.users.set([]);
    this.selectedUid.set(null);
    this.nextPageToken.set(null);
    this.error.set('');
    this.membershipError.set('');
    this.membershipRequests.set([]);
    this.loading.set(true);
    void this.loadPage(undefined, generation);
  }

  async approveMembership(request: MembershipRequest): Promise<void> {
    this.approvingEmail.set(request.email); this.membershipError.set('');
    try {
      await this.usersService.approveMembership(request.email);
      this.refresh();
    } catch { this.membershipError.set('The membership could not be approved. Please try again.'); }
    finally { this.approvingEmail.set(''); }
  }

  async rejectMembership(request: MembershipRequest): Promise<void> {
    if (!window.confirm(`Reject the membership request from ${request.email}?`)) return;
    this.rejectingEmail.set(request.email); this.membershipError.set('');
    try {
      await this.usersService.rejectMembership(request.email);
      this.refresh();
    } catch { this.membershipError.set('The membership request could not be rejected. Please try again.'); }
    finally { this.rejectingEmail.set(''); }
  }

  async setMembershipAccess(user: PlatformUser): Promise<void> {
    const revoke = user.membershipStatus === 'approved' && !user.disabled;
    const nextStatus = revoke ? 'revoked' : 'approved';
    const action = revoke ? 'Revoke' : 'Restore';
    if (!window.confirm(`${action} Vidyunnati access for ${this.displayName(user)}?`)) return;
    this.accessBusyUid.set(user.uid); this.membershipError.set('');
    try {
      await this.usersService.setMembershipAccess(user.email!, nextStatus);
      this.refresh();
    } catch { this.membershipError.set(`Access could not be ${revoke ? 'revoked' : 'restored'}. Please try again.`); }
    finally { this.accessBusyUid.set(''); }
  }

  async setTier(user: PlatformUser, tier: AccessTier): Promise<void> {
    if (!user.email || tier === user.subscriptionTier) return;
    if (!window.confirm(`Change ${this.displayName(user)} to the ${tier} tier?`)) return;
    this.tierBusyUid.set(user.uid); this.membershipError.set('');
    try { await this.usersService.setUserTier(user.email, tier); this.refresh(); }
    catch { this.membershipError.set('The access tier could not be changed. Please try again.'); }
    finally { this.tierBusyUid.set(''); }
  }

  requestStatusLabel(status: string): string {
    return ({ pending: 'Pending review', revoked: 'Revoked', rejected: 'Rejected', expired: 'Trial expired', paused: 'Paused', unpaid: 'Unpaid', needs_review: 'Needs review' } as Record<string, string>)[status] || 'Needs review';
  }

  loadMore(): void {
    const token = this.nextPageToken();
    if (token && !this.loadingMore()) void this.loadPage(token, this.generation);
  }

  toggleDetails(uid: string): void {
    this.selectedUid.update(current => current === uid ? null : uid);
  }

  displayName(user: PlatformUser): string {
    return user.displayName || user.email?.split('@')[0] || 'Unnamed account';
  }

  initials(user: PlatformUser): string {
    return this.displayName(user).split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join('').toLocaleUpperCase();
  }

  formatDate(value: string | null): string {
    if (!value) return 'Not available';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Not available' : date.toLocaleString();
  }

  formatRequestDate(value: unknown): string {
    if (typeof value === 'string') return this.formatDate(value);
    if (value && typeof value === 'object') {
      const data = value as { seconds?: number; _seconds?: number };
      const seconds = data.seconds ?? data._seconds;
      if (typeof seconds === 'number') return this.formatDate(new Date(seconds * 1000).toISOString());
    }
    return 'Not available';
  }

  private async loadPage(pageToken: string | undefined, generation: number): Promise<void> {
    if (pageToken) this.loadingMore.set(true);
    try {
      const page = await this.usersService.list(pageToken);
      if (generation !== this.generation) return;
      this.users.update(users => [...users, ...page.users]);
      this.membershipRequests.set(page.requests);
      this.nextPageToken.set(page.nextPageToken);
      this.error.set('');
    } catch (error: unknown) {
      if (generation !== this.generation) return;
      const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
      this.error.set(code.includes('permission-denied')
        ? 'Your Admin access could not be verified. Sign out and sign in again if your role was just changed.'
        : 'User accounts could not be loaded. Check your connection and try again.');
      this.membershipError.set(this.error());
    } finally {
      if (generation === this.generation) {
        this.loading.set(false);
        this.loadingMore.set(false);
      }
    }
  }
}
