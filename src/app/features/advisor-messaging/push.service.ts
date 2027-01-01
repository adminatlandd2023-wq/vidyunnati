import { Injectable, OnDestroy, signal } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';
import type { MessagePayload, Messaging } from 'firebase/messaging';
import { messagingConfig } from './messaging.config';

type PushPayload = Pick<MessagePayload, 'data'>;
type OnMessage = typeof import('firebase/messaging').onMessage;

@Injectable({ providedIn: 'root' })
export class PushService implements OnDestroy {
  readonly busy = signal(false);
  readonly status = signal('');
  private stop?: () => void;
  private worker?: ServiceWorkerRegistration;

  constructor() { void this.listenIfPermissionGranted(); }

  async enable(): Promise<void> {
    this.busy.set(true);
    try {
      if (!messagingConfig.vapidKey) { this.status.set('Notifications will be available once messaging setup is complete.'); return; }
      const { isSupported, getMessaging, getToken, onMessage } = await import('firebase/messaging');
      if (!(await isSupported())) { this.status.set('Notifications are unavailable in this browser. You can still use the inbox.'); return; }
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') { this.status.set('Notifications are off. You can change this in your browser settings.'); return; }
      const worker = await this.registerWorker();
      const messaging = getMessaging(getApp());
      const token = await getToken(messaging, { vapidKey: messagingConfig.vapidKey, serviceWorkerRegistration: worker });
      await this.registerToken(token);
      this.listenForMessages(messaging, onMessage, worker);
      this.status.set('Notifications are enabled on this device.');
    } catch { this.status.set('Notifications could not be enabled. You can still use the inbox.'); }
    finally { this.busy.set(false); }
  }

  private async listenIfPermissionGranted(): Promise<void> {
    if (!messagingConfig.vapidKey || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    try {
      const { isSupported, getMessaging, getToken, onMessage } = await import('firebase/messaging');
      if (!(await isSupported())) return;
      const worker = await this.registerWorker();
      const messaging = getMessaging(getApp());
      const token = await getToken(messaging, { vapidKey: messagingConfig.vapidKey, serviceWorkerRegistration: worker });
      await this.registerToken(token);
      this.listenForMessages(messaging, onMessage, worker);
    } catch { /* Background service-worker delivery remains available. */ }
  }

  private async registerWorker(): Promise<ServiceWorkerRegistration> {
    this.worker ??= await navigator.serviceWorker.register(new URL('firebase-messaging-sw.js', document.baseURI));
    await navigator.serviceWorker.ready;
    return this.worker;
  }

  private async registerToken(token: string): Promise<void> {
    await httpsCallable<Record<string, string>, { ok: boolean }>(getFunctions(getApp(), 'asia-south1'), 'registerPushDevice')({ token });
  }

  private listenForMessages(messaging: Messaging, onMessage: OnMessage, worker: ServiceWorkerRegistration): void {
    this.stop?.();
    this.stop = onMessage(messaging, payload => {
      const data = payload.data || {};
      const connectRequest = data['kind'] === 'virtual-connect';
      const adminReview = data['kind'] === 'jen-admin-review';
      const lessonDigest = data['kind'] === 'lesson-digest';
      const body = lessonDigest ? (data['body'] || 'A new lesson is ready.') : connectRequest ? `${data['userName'] || 'A learner'} wants to connect` : adminReview ? 'Jen could not answer a learner. Please review the chat.' : 'You have a new message in your inbox.';
      this.status.set(connectRequest ? body : 'A new message has arrived. Check your inbox.');
      void worker.showNotification('Vidyunnati', {
        body,
        tag: lessonDigest ? `vidyunnati-lesson-${data['lessonId']}` : connectRequest ? 'vidyunnati-virtual-connect' : (data['conversationId'] || 'vidyunnati-message'),
        data: { url: lessonDigest ? new URL(`./#/courses/${data['courseId']}/${data['moduleId']}/${data['lessonId']}`, document.baseURI).href : new URL(connectRequest ? './#/dashboard' : './#/messages', document.baseURI).href }
      });
    });
  }

  ngOnDestroy(): void { this.stop?.(); }
}
