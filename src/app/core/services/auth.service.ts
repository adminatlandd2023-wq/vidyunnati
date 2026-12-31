import { computed, effect, inject, Injectable, signal } from '@angular/core';
import type { User } from 'firebase/auth';
import { AppUser, UserRole } from '../models';
import { FirebaseAuthClient } from '../firebase/firebase-auth.client';
import { MembershipService, MembershipStatus } from './membership.service';
import { AccessActivityService } from './access-activity.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly firebase = inject(FirebaseAuthClient);
  private readonly membership = inject(MembershipService);
  private readonly accessActivity = inject(AccessActivityService);
  private readonly accessLoggedThisLoad = new Set<string>();

  readonly currentUser = signal<AppUser | null>(null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'Admin');
  readonly isAdvisor = computed(() => this.currentUser()?.role === 'Advisor');
  readonly isGoogleSignInConfigured = this.firebase.isConfigured;
  readonly firebaseStatus = this.firebase.status.asReadonly();
  readonly firebaseError = this.firebase.error.asReadonly();

  private profileVersion = 0;
  private pendingProfile?: { user: User; ready: Promise<void> };
  private membershipCheck?: { uid: string; ready: Promise<{ status: MembershipStatus; tier?: 'trial' | 'monthly' | 'admin'; trialEndsAt?: unknown }> };

  constructor() {
    effect(() => {
      const status = this.firebase.status();
      const firebaseUser = this.firebase.user();

      if (status !== 'ready') return;
      if (firebaseUser) void this.applyFirebaseUser(firebaseUser);
      else this.currentUser.set(null);
    });
  }

  /** Route guards await Firebase's first auth-state result before deciding access. */
  async waitUntilReady(): Promise<void> {
    await this.firebase.ready;
    const firebaseUser = this.firebase.user();
    if (firebaseUser) await this.applyFirebaseUser(firebaseUser);
  }

  async signInWithGoogle(): Promise<void> {
    const firebaseUser = await this.firebase.signInWithGoogle();
    const token = await firebaseUser.getIdTokenResult();
    const claims = token.claims as Record<string, unknown>;
    const isAdmin = claims['admin'] === true || claims['role'] === 'Admin';
    if (!isAdmin) {
      const access = await this.membershipStatus(firebaseUser);
      if (access.status !== 'approved') {
        await this.firebase.signOut();
        this.currentUser.set(null);
        const error = new Error(access.status === 'pending'
          ? 'Your access request is awaiting approval. We will let you know when your account is ready.'
          : 'This Google account is not authorised for Vidyunnati. Request membership access first.');
        Object.assign(error, { code: access.status === 'pending' ? 'membership/pending' : 'membership/not-approved' });
        throw error;
      }
    }
    await this.applyFirebaseUser(firebaseUser);
  }

  async logout(): Promise<void> {
    try {
      await this.firebase.signOut();
    } finally {
      this.membershipCheck = undefined;
      this.currentUser.set(null);
    }
  }

  // Guards, the sign-in callback and the auth observer can arrive together.
  private applyFirebaseUser(user: User): Promise<void> {
    if (this.pendingProfile?.user === user) return this.pendingProfile.ready;
    const ready = this.loadProfile(user).finally(() => {
      if (this.pendingProfile?.ready === ready) this.pendingProfile = undefined;
    });
    this.pendingProfile = { user, ready };
    return ready;
  }

  private async loadProfile(user: User): Promise<void> {
    const version = ++this.profileVersion;
    let claims: Record<string, unknown> = {};

    try {
      const token = await user.getIdTokenResult();
      claims = token.claims as Record<string, unknown>;
    } catch {
      // A valid Firebase identity still receives the least-privileged Learner role.
      claims = {};
    }

    if (version !== this.profileVersion || this.firebase.user()?.uid !== user.uid) return;

    const displayName = user.displayName?.trim() || user.email?.split('@')[0] || 'Learner';
    const [firstName, ...lastNameParts] = displayName.split(/\s+/);
    const claimedRole = claims['role'];
    const role: UserRole = claims['admin'] === true || claimedRole === 'Admin'
      ? 'Admin'
      : claimedRole === 'Advisor' ? 'Advisor' : 'Learner';
    let accessTier: 'trial' | 'monthly' | 'admin' = role === 'Admin' ? 'admin' : 'trial';
    let trialEndsAt: string | null = null;
    if (role !== 'Admin') {
      try {
        const access = await this.membershipStatus(user);
        if (access.status !== 'approved') {
          await this.firebase.signOut();
          if (version === this.profileVersion) this.currentUser.set(null);
          return;
        }
        accessTier = access.tier || 'trial';
        trialEndsAt = this.timestampToIso(access.trialEndsAt);
      } catch {
        await this.firebase.signOut();
        if (version === this.profileVersion) this.currentUser.set(null);
        return;
      }
    }
    const createdAt = user.metadata.creationTime ? new Date(user.metadata.creationTime) : new Date();
    const dateJoined = Number.isNaN(createdAt.getTime()) ? '' : createdAt.toISOString().slice(0, 7);

    void this.membership.syncCustomerIdentity().catch(() => undefined);

    this.currentUser.set({
      firstName,
      lastName: lastNameParts.join(' '),
      email: user.email ?? '',
      photoURL: user.photoURL ?? null,
      dateJoined,
      // Firebase UID is stable and unique. Existing progress services use this field
      // as their learner key, avoiding collisions between identical email prefixes.
      username: user.uid,
      role, accessTier, trialEndsAt
    });
    if (!this.accessLoggedThisLoad.has(user.uid)) {
      this.accessLoggedThisLoad.add(user.uid);
      void this.accessActivity.recordCurrentAccess().catch(() => this.accessLoggedThisLoad.delete(user.uid));
    }
  }

  private timestampToIso(value: unknown): string | null {
    if (!value) return null;
    const data = value as { seconds?: number; _seconds?: number };
    if (typeof data.seconds === 'number') return new Date(data.seconds * 1000).toISOString();
    if (typeof data._seconds === 'number') return new Date(data._seconds * 1000).toISOString();
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }

  private membershipStatus(user: User): Promise<{ status: MembershipStatus; tier?: 'trial' | 'monthly' | 'admin'; trialEndsAt?: unknown }> {
    if (this.membershipCheck?.uid === user.uid) return this.membershipCheck.ready;
    const ready = this.membership.status().finally(() => {
      if (this.membershipCheck?.ready === ready) this.membershipCheck = undefined;
    });
    this.membershipCheck = { uid: user.uid, ready };
    return ready;
  }
}
