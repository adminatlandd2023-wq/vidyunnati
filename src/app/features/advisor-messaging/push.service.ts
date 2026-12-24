import { Injectable, OnDestroy, inject, signal } from '@angular/core';
import { getApp } from 'firebase/app';
import { MessagingService } from './messaging.service';
import { messagingConfig } from './messaging.config';
@Injectable()
export class PushService implements OnDestroy {
  private readonly chat = inject(MessagingService);
  readonly busy = signal(false);
  readonly status = signal('');
  private stop?: () => void;
  async enable(): Promise<void> {
    this.busy.set(true);
    try {
      if (!messagingConfig.vapidKey) { this.status.set('Notifications will be available once messaging setup is complete.'); return; }
      const { isSupported, getMessaging, getToken, onMessage } = await import('firebase/messaging');
      if (!(await isSupported())) { this.status.set('Notifications are unavailable in this browser. You can still use the inbox.'); return; }
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') { this.status.set('Notifications are off. You can change this in your browser settings.'); return; }
      const worker = await navigator.serviceWorker.register(new URL('firebase-messaging-sw.js', document.baseURI));
      await navigator.serviceWorker.ready;
      const messaging = getMessaging(getApp());
      const token = await getToken(messaging, { vapidKey: messagingConfig.vapidKey, serviceWorkerRegistration: worker });
      await this.chat.call('registerPushDevice', { token });
      this.stop?.();
      this.stop = onMessage(messaging, () => this.status.set('A new message has arrived. Check your inbox.'));
      this.status.set('Notifications are enabled on this device.');
    } catch { this.status.set('Notifications could not be enabled. You can still use the inbox.'); }
    finally { this.busy.set(false); }
  }
  ngOnDestroy(): void { this.stop?.(); }
}
