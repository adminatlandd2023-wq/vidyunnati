import { Injectable, signal } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import type { Auth, User } from 'firebase/auth';
import { firebaseConfig, isFirebaseConfigured } from './firebase.config';

type FirebaseClientStatus = 'loading' | 'ready' | 'unconfigured' | 'error';
const SESSION_KEY = 'vidyunnati.auth.expires';
const SESSION_LENGTH_MS = 7 * 24 * 60 * 60 * 1000;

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
  private expiryTimer?: ReturnType<typeof setTimeout>;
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

      // Keep the Firebase identity available when a push notification opens a new tab.
      void setPersistence(this.auth, browserLocalPersistence)
        .then(() => {
          const auth = this.auth;
          if (!auth) return;
          onAuthStateChanged(
            auth,
            (user) => void this.restoreUser(auth, user).catch((error: unknown) => {
              this.error.set(this.toMessage(error));
              this.status.set('error');
              this.resolveReadyOnce();
            }),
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
    this.setExpiry(credential.user.uid, Date.now() + SESSION_LENGTH_MS);
    this.user.set(credential.user);
    this.status.set('ready');
    return credential.user;
  }

  async signOut(): Promise<void> {
    if (!this.auth) return;
    await signOut(this.auth);
    this.clearExpiry();
    this.user.set(null);
  }

  private async restoreUser(auth: Auth, user: User | null): Promise<void> {
    clearTimeout(this.expiryTimer);
    if (!user) {
      this.clearExpiry();
      this.user.set(null);
    } else {
      const saved = this.readExpiry();
      if (saved?.uid === user.uid && saved.expiresAt <= Date.now()) {
        await signOut(auth);
        this.clearExpiry();
        this.user.set(null);
      } else {
        const expiresAt = saved?.uid === user.uid && Number.isFinite(saved.expiresAt)
          ? saved.expiresAt : Date.now() + SESSION_LENGTH_MS;
        this.setExpiry(user.uid, expiresAt);
        this.user.set(user);
      }
    }
    this.status.set('ready');
    this.resolveReadyOnce();
  }

  private readExpiry(): { uid: string; expiresAt: number } | null {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null'); }
    catch { return null; }
  }

  private setExpiry(uid: string, expiresAt: number): void {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ uid, expiresAt }));
    clearTimeout(this.expiryTimer);
    this.expiryTimer = setTimeout(() => { if (this.auth?.currentUser?.uid === uid) void this.signOut(); }, Math.max(0, expiresAt - Date.now()));
  }

  private clearExpiry(): void {
    clearTimeout(this.expiryTimer);
    localStorage.removeItem(SESSION_KEY);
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
