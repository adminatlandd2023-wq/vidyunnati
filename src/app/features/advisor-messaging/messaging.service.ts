import { Injectable, OnDestroy, signal } from '@angular/core';
import { getApp } from 'firebase/app';
import { collection, getFirestore, limit, onSnapshot, orderBy, query, where, Unsubscribe, Timestamp } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';

export interface Conversation { id: string; type?: 'jen' | 'advisor'; courseTitle: string; learnerName: string; advisorName: string; participants: string[]; needsAdmin?: boolean; updatedAt?: Timestamp; }
export interface ChatMessage { id: string; text: string; senderId: string; senderName: string; senderType?: 'user' | 'jen' | 'admin' | 'advisor'; createdAt?: Timestamp; }
@Injectable()
export class MessagingService implements OnDestroy {
  readonly conversations = signal<Conversation[]>([]);
  readonly messages = signal<ChatMessage[]>([]);
  readonly error = signal('');
  readonly loading = signal(true);
  private subscriptions: Unsubscribe[] = [];
  private messageSubscription?: Unsubscribe;
  private timer?: ReturnType<typeof setTimeout>;

  connect(uid: string, admin: boolean): void {
    try {
      const base = collection(getFirestore(getApp()), 'conversations');
      const inbox = admin ? query(base, orderBy('updatedAt', 'desc'), limit(100))
        : query(base, where('participants', 'array-contains', uid), orderBy('updatedAt', 'desc'), limit(100));
      this.timer = setTimeout(() => { this.loading.set(false); this.error.set('Messaging is taking longer than expected. Check your connection and try again.'); }, 12000);
      this.subscriptions.push(onSnapshot(inbox, snapshot => {
        clearTimeout(this.timer);
        this.loading.set(false);
        this.error.set('');
        this.conversations.set(snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Conversation)));
      }, () => { clearTimeout(this.timer); this.loading.set(false); this.error.set('Messaging is unavailable. Please try again later.'); }));
    } catch { this.loading.set(false); this.error.set('Messaging is unavailable. Please try again later.'); }
  }
  open(id: string): void {
    this.messageSubscription?.();
    this.messages.set([]);
    this.messageSubscription = onSnapshot(query(collection(getFirestore(getApp()), 'conversations', id, 'messages'), orderBy('createdAt', 'desc'), limit(100)),
      snapshot => this.messages.set(snapshot.docs.map(d => ({ ...d.data(), id: d.id } as ChatMessage)).reverse()),
      () => this.error.set('This conversation could not be loaded.'));
  }
  async call<T>(name: string, data: unknown): Promise<T> {
    const timeout = name === 'sendJenMessage' ? 120000 : 30000;
    return (await httpsCallable<unknown, T>(getFunctions(getApp(), 'asia-south1'), name, { timeout })(data)).data;
  }
  ngOnDestroy(): void { clearTimeout(this.timer); this.subscriptions.forEach(stop => stop()); this.messageSubscription?.(); }
}
