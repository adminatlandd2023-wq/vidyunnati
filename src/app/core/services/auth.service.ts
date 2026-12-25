import { computed, effect, inject, Injectable, signal } from '@angular/core';
import type { User } from 'firebase/auth';
import { AppUser, UserRole } from '../models';
import { FirebaseAuthClient } from '../firebase/firebase-auth.client';
import { MembershipService, MembershipStatus } from './membership.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly firebase = inject(FirebaseAuthClient);
  private readonly membership = inject(MembershipService);

  readonly currentUser = signal<AppUser | null>(null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'Admin');
  readonly isAdvisor = computed(() => this.currentUser()?.role === 'Advisor');
  readonly isGoogleSignInConfigured = this.firebase.isConfigured;
  readonly firebaseStatus = this.firebase.status.asReadonly();
  readonly firebaseError = this.firebase.error.asReadonly();

  private profileVersion = 0;
  private pendingProfile?: { user: User; ready: Promise<void> };
  private approvedMembershipUid = '';
  private membershipCheck?: { uid: string; ready: Promise<MembershipStatus> };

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
    const isPrivileged = claims['admin'] === true || claims['role'] === 'Admin' || claims['role'] === 'Advisor';
    if (!isPrivileged) {
      const accessStatus = await this.membershipStatus(firebaseUser);
      if (accessStatus !== 'approved') {
        await this.firebase.signOut();
        this.currentUser.set(null);
        const error = new Error(accessStatus === 'pending'
          ? 'Your access request is awaiting approval. We will enable your account after payment is confirmed.'
          : 'This Google account is not authorised for Vidyunnati. Request membership access first.');
        Object.assign(error, { code: accessStatus === 'pending' ? 'membership/pending' : 'membership/not-approved' });
        throw error;
      }
    }
    await this.applyFirebaseUser(firebaseUser);
  }

  async logout(): Promise<void> {
    try {
      await this.firebase.signOut();
    } finally {
      this.approvedMembershipUid = '';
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
    if (role === 'Learner') {
      try {
        const accessStatus = await this.membershipStatus(user);
        if (accessStatus !== 'approved') {
          await this.firebase.signOut();
          if (version === this.profileVersion) this.currentUser.set(null);
          return;
        }
      } catch {
        await this.firebase.signOut();
        if (version === this.profileVersion) this.currentUser.set(null);
        return;
      }
    }
    const createdAt = user.metadata.creationTime ? new Date(user.metadata.creationTime) : new Date();
    const dateJoined = Number.isNaN(createdAt.getTime()) ? '' : createdAt.toISOString().slice(0, 7);

    this.currentUser.set({
      firstName,
      lastName: lastNameParts.join(' '),
      email: user.email ?? '',
      dateJoined,
      // Firebase UID is stable and unique. Existing progress services use this field
      // as their learner key, avoiding collisions between identical email prefixes.
      username: user.uid,
      role
    });
  }

  private membershipStatus(user: User): Promise<MembershipStatus> {
    if (this.approvedMembershipUid === user.uid) return Promise.resolve('approved');
    if (this.membershipCheck?.uid === user.uid) return this.membershipCheck.ready;
    const ready = this.membership.status().then(result => {
      if (result.status === 'approved') this.approvedMembershipUid = user.uid;
      return result.status;
    }).finally(() => {
      if (this.membershipCheck?.ready === ready) this.membershipCheck = undefined;
    });
    this.membershipCheck = { uid: user.uid, ready };
    return ready;
  }
}
