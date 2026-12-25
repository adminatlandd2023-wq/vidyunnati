import { Injectable, inject } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { MembershipRequest, MembershipService } from '../../core/services/membership.service';

export interface PlatformUser {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber: string | null;
  disabled: boolean;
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
}
