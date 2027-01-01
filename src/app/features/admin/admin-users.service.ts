import { Injectable, inject } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { AccessTier, MembershipRequest, MembershipService } from '../../core/services/membership.service';
import { AccessEvent, AccessActivityService } from '../../core/services/access-activity.service';

export interface PlatformUser {
  hasAuthAccount: boolean;
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber: string | null;
  disabled: boolean;
  membershipStatus: 'approved' | 'pending' | 'rejected' | 'revoked' | 'paused' | 'unpaid' | 'expired' | 'needs_review' | 'not_requested';
  subscriptionTier?: AccessTier;
  trialEndsAt?: unknown;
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
export interface LearningAnalytics { learnersWithProgress: number; activeThisWeek: number; lessonsCompletedThisWeek: number; coursesCompletedThisWeek: number; courses: Array<{ courseId: string; title: string; learnersStarted: number; learnersCompleted: number; completionPercentage: number }> }

@Injectable({ providedIn: 'root' })
export class AdminUsersService {
  private readonly membership = inject(MembershipService);
  private readonly activity = inject(AccessActivityService);
  listAccessEvents(): Promise<AccessEvent[]> { return this.activity.list(); }
  async list(pageToken?: string): Promise<PlatformUsersPage> {
    const callable = httpsCallable<{ pageToken?: string }, PlatformUsersPage>(
      getFunctions(getApp(), 'asia-south1'), 'listPlatformUsers', { timeout: 30000 }
    );
    return (await callable(pageToken ? { pageToken } : {})).data;
  }

  async listMembershipRequests(): Promise<MembershipRequest[]> { return this.membership.listRequests(); }
  async learningAnalytics(): Promise<LearningAnalytics> {
    const callable = httpsCallable<Record<string, never>, LearningAnalytics>(getFunctions(getApp(), 'asia-south1'), 'getLearningAnalytics', { timeout: 30000 });
    return (await callable({})).data;
  }
  async approveMembership(email: string): Promise<void> { return this.membership.approve(email); }
  async rejectMembership(email: string): Promise<void> {
    const callable = httpsCallable<{ email: string }, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'rejectMembershipRequest');
    await callable({ email });
  }
  async setMembershipAccess(email: string, status: 'approved' | 'revoked'): Promise<void> {
    const callable = httpsCallable<{ email: string; status: string }, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'setMembershipAccess');
    await callable({ email, status });
  }
  async setUserTier(email: string, tier: AccessTier): Promise<void> { return this.membership.setUserTier(email, tier); }
}
