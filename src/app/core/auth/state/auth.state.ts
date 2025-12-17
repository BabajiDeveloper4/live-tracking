import { signal, computed } from '@angular/core';
import { User } from '../../models/user.model';

export const tokenSignal = signal<string | null>(
  localStorage.getItem('token')
);

export const userSignal = signal<User | null>(
  localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user')!)
    : null
);

export const isAuthenticated = computed(() => !!tokenSignal());

export const role = computed(() => userSignal()?.role ?? null);

export const permissions = computed(
  () => userSignal()?.permissions ?? []
);

export function setToken(token: string) {
  localStorage.setItem('token', token);
  tokenSignal.set(token);
}

export function setUser(user: User) {
  localStorage.setItem('user', JSON.stringify(user));
  userSignal.set(user);
}

export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  tokenSignal.set(null);
  userSignal.set(null);
}
