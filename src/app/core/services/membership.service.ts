import { Injectable } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

export type MembershipStatus = 'approved' | 'pending' | 'rejected' | 'revoked' | 'not_requested' | 'needs_review';
export interface MembershipRequest { id: string; email: string; name?: string | null; status: MembershipStatus; requestedAt?: unknown; updatedAt?: unknown; }

@Injectable({ providedIn: 'root' })
export class MembershipService {
  private functions() { return getFunctions(getApp(), 'asia-south1'); }

  async requestAccess(email: string, name = ''): Promise<{ status: MembershipStatus }> {
    const callable = httpsCallable<{ email: string; name?: string }, { status: MembershipStatus }>(this.functions(), 'requestMembershipAccess');
    return (await callable({ email, name })).data;
  }

  async status(): Promise<{ status: MembershipStatus; email: string | null }> {
    const callable = httpsCallable<void, { status: MembershipStatus; email: string | null }>(this.functions(), 'getMembershipStatus');
    return (await callable()).data;
  }

  async listRequests(): Promise<MembershipRequest[]> {
    const callable = httpsCallable<void, { requests: MembershipRequest[] }>(this.functions(), 'listMembershipRequests');
    return (await callable()).data.requests;
  }

  async approve(email: string): Promise<void> {
    const callable = httpsCallable<{ email: string }, { ok: boolean }>(this.functions(), 'approveMembershipRequest');
    await callable({ email });
  }
}
