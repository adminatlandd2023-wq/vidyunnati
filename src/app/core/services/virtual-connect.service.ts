import { Injectable, signal } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

@Injectable({ providedIn: 'root' })
export class VirtualConnectService {
  readonly busy = signal(false);
  readonly toast = signal('');
  private clearToast?: ReturnType<typeof setTimeout>;

  async request(): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.toast.set('');
    clearTimeout(this.clearToast);
    try {
      await httpsCallable<Record<string, never>, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'requestVirtualConnect')({});
      this.toast.set('An advisor will be in touch with you shortly');
      this.clearToast = setTimeout(() => this.toast.set(''), 7000);
    } catch {
      this.toast.set('We could not send your request. Please try again.');
      this.clearToast = setTimeout(() => this.toast.set(''), 7000);
    } finally {
      this.busy.set(false);
    }
  }
}
