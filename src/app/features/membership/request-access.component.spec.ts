import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { RequestAccessComponent } from './request-access.component';
import { MembershipService } from '../../core/services/membership.service';
import { ActivatedRoute } from '@angular/router';

describe('RequestAccessComponent', () => {
  const setup = (): { fixture: ComponentFixture<RequestAccessComponent>; requestAccess: ReturnType<typeof vi.fn> } => {
    const requestAccess = vi.fn().mockResolvedValue({ status: 'pending' });
    TestBed.configureTestingModule({ imports: [RequestAccessComponent], providers: [{ provide: MembershipService, useValue: { requestAccess } }, { provide: ActivatedRoute, useValue: {} }] });
    return { fixture: TestBed.createComponent(RequestAccessComponent), requestAccess };
  };

  it('blocks incomplete requests and reports invalid controls', async () => {
    const { fixture, requestAccess } = setup();
    const component = fixture.componentInstance;
    await component.submit();
    expect(component.form.invalid).toBe(true);
    expect(requestAccess).not.toHaveBeenCalled();
    expect(component.fieldError('name', 'Full legal name')).toBe('Full legal name is required.');
  });

  it('requires billing fields only for monthly access', async () => {
    const { fixture, requestAccess } = setup();
    const form = fixture.componentInstance.form;
    form.patchValue({ name: 'A Learner', email: 'learner@example.com', country: 'India' });
    await fixture.componentInstance.submit();
    expect(requestAccess).toHaveBeenCalledTimes(1);
    expect(requestAccess.mock.calls[0][3]).toBe('trial');

    form.controls.tier.setValue('monthly');
    fixture.componentInstance.onTierChange();
    await fixture.componentInstance.submit();
    expect(requestAccess).toHaveBeenCalledTimes(1);
    form.patchValue({ billingName: 'A Learner', billingAddressLine1: '1 Main Street', city: 'Chennai', stateProvince: 'Tamil Nadu', postalCode: '600001' });
    await fixture.componentInstance.submit();
    expect(requestAccess).toHaveBeenCalledTimes(2);
    expect(requestAccess.mock.calls[1][3]).toBe('monthly');
  });
});
