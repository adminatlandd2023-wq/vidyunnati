import { describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard, adminGuard, guestOnlyGuard } from './guards';
import { AuthService } from './services/auth.service';

const auth = (authenticated: boolean, admin = false) => ({
  waitUntilReady: vi.fn().mockResolvedValue(undefined),
  isAuthenticated: vi.fn(() => authenticated),
  isAdmin: vi.fn(() => admin)
});

describe('route guards', () => {
  it('redirects unauthenticated users to login with the return URL', async () => {
    const router = { createUrlTree: vi.fn((commands: string[], extras: unknown) => ({ commands, extras })) };
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: auth(false) }, { provide: Router, useValue: router }] });
    const result = await TestBed.runInInjectionContext(() => authGuard({} as never, { url: '/catalogue' } as never));
    expect(router.createUrlTree).toHaveBeenCalledWith(['/login'], { queryParams: { returnUrl: '/catalogue' } });
    expect(result).toEqual({ commands: ['/login'], extras: { queryParams: { returnUrl: '/catalogue' } } });
  });

  it('keeps authenticated users out of guest pages and non-admins out of admin pages', async () => {
    const router = { createUrlTree: vi.fn((commands: string[]) => ({ commands })) };
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: auth(true, false) }, { provide: Router, useValue: router }] });
    expect(await TestBed.runInInjectionContext(() => guestOnlyGuard({} as never, {} as never))).toEqual({ commands: ['/dashboard'] });
    expect(await TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never))).toEqual({ commands: ['/dashboard'] });
  });
});
