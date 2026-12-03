import { computed, Injectable, signal } from '@angular/core';
import { AppUser } from '../models';

const SESSION_KEY = 'vidyunnati.session.v1';

const USERS: ReadonlyArray<AppUser & { password: string }> = [
  {
    firstName: 'Kshitiz', lastName: 'Panthi', email: 'kshitizpanthi@gmail.com',
    dateJoined: '2023-05', username: 'kshitiz', role: 'Learner', password: 'kshitiz'
  },
  {
    firstName: 'Saroj', lastName: 'Khatri', email: 'ksarojkhatri@gmail.com',
    dateJoined: '2023-03', username: 'ksaroj', role: 'Learner', password: 'ksaroj'
  },
  {
    firstName: 'SA', lastName: 'HUF', email: 'adminatlandd2023@gmail.com',
    dateJoined: '2023-03', username: 'sahuf', role: 'Admin', password: 'sahuf'
  }
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly users: ReadonlyArray<AppUser> = USERS.map(({ password: _password, ...user }) => user);
  readonly currentUser = signal<AppUser | null>(this.restoreSession());
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'Admin');

  login(username: string, password: string): boolean {
    const normalized = username.trim().toLowerCase();
    const match = USERS.find((user) => user.username === normalized && user.password === password);
    if (!match) return false;

    const { password: _password, ...publicUser } = match;
    sessionStorage.setItem(SESSION_KEY, publicUser.username);
    this.currentUser.set(publicUser);
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.currentUser.set(null);
  }

  private restoreSession(): AppUser | null {
    const username = sessionStorage.getItem(SESSION_KEY);
    if (!username) return null;
    const match = USERS.find((user) => user.username === username);
    if (!match) return null;
    const { password: _password, ...publicUser } = match;
    return publicUser;
  }
}
