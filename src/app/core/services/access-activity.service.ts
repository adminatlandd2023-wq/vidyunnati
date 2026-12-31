import { Injectable } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

export interface AccessEvent { uid: string; displayName: string; email: string; accessedAt: string; day: string; }

@Injectable({ providedIn: 'root' })
export class AccessActivityService {
  private functions() { return getFunctions(getApp(), 'asia-south1'); }
  async recordCurrentAccess(): Promise<void> {
    await httpsCallable<void, { recorded: boolean }>(this.functions(), 'recordPlatformAccess')();
  }
  async list(): Promise<AccessEvent[]> {
    const result = await httpsCallable<void, { events: AccessEvent[] }>(this.functions(), 'listPlatformAccessEvents')();
    return result.data.events;
  }
}
