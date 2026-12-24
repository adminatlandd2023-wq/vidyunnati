import { Injectable, signal } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserSessionPersistence,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import type { Auth, User } from 'firebase/auth';
import { firebaseConfig, isFirebaseConfigured } from './firebase.config';

type FirebaseClientStatus = 'loading' | 'ready' | 'unconfigured' | 'error';

/**
 * Small Firebase adapter. The rest of Vidyunnati depends on AuthService,
 * not directly on Firebase SDK APIs.
 */
@Injectable({ providedIn: 'root' })
export class FirebaseAuthClient {
  readonly isConfigured = isFirebaseConfigured();
  readonly status = signal<FirebaseClientStatus>('loading');
  readonly user = signal<User | null>(null);
  readonly error = signal<string | null>(null);

  private auth: Auth | null = null;
  private app: FirebaseApp | null = null;
  private resolveReady!: () => void;
  private readyResolved = false;
  readonly ready = new Promise<void>((resolve) => {
    this.resolveReady = resolve;
  });

  constructor() {
    if (!this.isConfigured) {
      this.status.set('unconfigured');
      this.resolveReadyOnce();
      return;
    }

    try {
      this.app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      this.auth = getAuth(this.app);

      // Preserve the existing product preference: a login survives refreshes,
      // but is cleared when the browser tab/window session ends.
      void setPersistence(this.auth, browserSessionPersistence)
        .then(() => {
          const auth = this.auth;
          if (!auth) return;
          onAuthStateChanged(
            auth,
            (user) => {
              this.user.set(user);
              this.status.set('ready');
              this.resolveReadyOnce();
            },
            (error: unknown) => {
              this.error.set(this.toMessage(error));
              this.status.set('error');
              this.resolveReadyOnce();
            }
          );
        })
        .catch((error: unknown) => {
          this.error.set(this.toMessage(error));
          this.status.set('error');
          this.resolveReadyOnce();
        });
    } catch (error: unknown) {
      this.error.set(this.toMessage(error));
      this.status.set('error');
      this.resolveReadyOnce();
    }
  }

  async signInWithGoogle(): Promise<User> {
    if (!this.auth) {
      throw new Error('Google sign-in has not been configured for Vidyunnati yet.');
    }

    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const credential = await signInWithPopup(this.auth, provider);
    this.user.set(credential.user);
    this.status.set('ready');
    return credential.user;
  }

  async signOut(): Promise<void> {
    if (!this.auth) return;
    await signOut(this.auth);
    this.user.set(null);
  }

  private resolveReadyOnce(): void {
    if (this.readyResolved) return;
    this.readyResolved = true;
    this.resolveReady();
  }

  private toMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    return 'Firebase Authentication could not be initialised.';
  }
}
