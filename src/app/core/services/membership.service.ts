import { Injectable } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

export type MembershipStatus = 'approved' | 'pending' | 'rejected' | 'revoked' | 'paused' | 'unpaid' | 'expired' | 'not_requested' | 'needs_review';
export type AccessTier = 'trial' | 'monthly' | 'admin';
export interface MembershipRequest { id: string; email: string; name?: string | null; status: MembershipStatus; tier?: AccessTier; trialEndsAt?: unknown; requestedAt?: unknown; updatedAt?: unknown; legalName?: string | null; billingName?: string | null; phoneNumber?: string | null; billingAddress?: { line1?: string; line2?: string; city?: string; stateProvince?: string; postalCode?: string; country?: string; countryCode?: string }; countryOfResidence?: string | null; servicesCountry?: string | null; customerId?: string | null; accountCreatedAt?: string | null; lastSignInAt?: string | null; }

@Injectable({ providedIn: 'root' })
export class MembershipService {
  private functions() { return getFunctions(getApp(), 'asia-south1'); }

  async requestAccess(email: string, name = '', customer: Record<string, string> = {}, tier: AccessTier = 'monthly'): Promise<{ status: MembershipStatus }> {
    const callable = httpsCallable<{ email: string; name?: string; tier: AccessTier; [key: string]: string | AccessTier | undefined }, { status: MembershipStatus }>(this.functions(), 'requestMembershipAccess');
    return (await callable({ email, name, tier, ...customer })).data;
  }

  async status(): Promise<{ status: MembershipStatus; email: string | null; tier?: AccessTier; trialEndsAt?: unknown }> {
    const callable = httpsCallable<void, { status: MembershipStatus; email: string | null; tier?: AccessTier; trialEndsAt?: unknown }>(this.functions(), 'getMembershipStatus');
    return (await callable()).data;
  }

  async syncCustomerIdentity(): Promise<void> {
    const callable = httpsCallable<void, { ok: boolean }>(this.functions(), 'syncCustomerIdentity');
    await callable();
  }

  async listRequests(): Promise<MembershipRequest[]> {
    const callable = httpsCallable<void, { requests: MembershipRequest[] }>(this.functions(), 'listMembershipRequests');
    return (await callable()).data.requests;
  }

  async approve(email: string): Promise<void> {
    const callable = httpsCallable<{ email: string }, { ok: boolean }>(this.functions(), 'approveMembershipRequest');
    await callable({ email });
  }

  async setUserTier(email: string, tier: AccessTier): Promise<void> {
    const callable = httpsCallable<{ email: string; tier: AccessTier }, { ok: boolean }>(this.functions(), 'setUserTier');
    await callable({ email, tier });
  }
}
