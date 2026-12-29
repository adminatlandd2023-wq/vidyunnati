import { Injectable, inject } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { MembershipRequest, MembershipService } from '../../core/services/membership.service';

export interface PlatformUser {
  hasAuthAccount: boolean;
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber: string | null;
  disabled: boolean;
  membershipStatus: 'approved' | 'pending' | 'rejected' | 'revoked' | 'paused' | 'unpaid' | 'needs_review' | 'not_requested';
  role: 'Admin' | 'Advisor' | 'Learner';
  customClaims: Record<string, unknown>;
  tenantId: string | null;
  tokensValidAfterTime: string | null;
  metadata: {
    creationTime: string | null;
    lastSignInTime: string | null;
    lastRefreshTime: string | null;
  };
  providerData: Array<{
    providerId: string;
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    phoneNumber: string | null;
  }>;
  multiFactor: Array<{
    uid: string;
    factorId: string;
    displayName: string | null;
    enrollmentTime: string | null;
    phoneNumber: string | null;
  }>;
}

export interface PlatformUsersPage {
  requests: MembershipRequest[];
  users: PlatformUser[];
  nextPageToken: string | null;
}

@Injectable({ providedIn: 'root' })
export class AdminUsersService {
  private readonly membership = inject(MembershipService);
  async list(pageToken?: string): Promise<PlatformUsersPage> {
    const callable = httpsCallable<{ pageToken?: string }, PlatformUsersPage>(
      getFunctions(getApp(), 'asia-south1'), 'listPlatformUsers', { timeout: 30000 }
    );
    return (await callable(pageToken ? { pageToken } : {})).data;
  }

  async listMembershipRequests(): Promise<MembershipRequest[]> { return this.membership.listRequests(); }
  async approveMembership(email: string): Promise<void> { return this.membership.approve(email); }
  async rejectMembership(email: string): Promise<void> {
    const callable = httpsCallable<{ email: string }, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'rejectMembershipRequest');
    await callable({ email });
  }
  async setMembershipAccess(email: string, status: 'approved' | 'revoked'): Promise<void> {
    const callable = httpsCallable<{ email: string; status: string }, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'setMembershipAccess');
    await callable({ email, status });
  }
}
