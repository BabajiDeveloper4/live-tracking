import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

import { API_CONFIG } from '../../api/api.config';
import { API_ENDPOINTS } from '../../api/api-endpoints';
import { setToken, setUser, clearAuth } from '../state/auth.state';
import { decodeJwt } from '../../utils/jwt.util';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly baseUrl = API_CONFIG.baseUrl;

  constructor(private http: HttpClient) { }

  login(payload: { UsernameOrEmail: string; password: string }) {
    return this.http
      .post<{ token: string }>(
        `${this.baseUrl}${API_ENDPOINTS.auth.login}`,
        payload
      )
      .pipe(
        tap(res => this.handleLoginSuccess(res.token))
      );
  }

  private handleLoginSuccess(token: string): void {
    setToken(token);
    const decoded = decodeJwt(token);
    const user: User = {
      username: decoded?.username,
      email: decoded?.email,
      role: decoded?.roles,
      permissions: decoded?.permissions ?? []
    };
    setUser(user);
  }

  logout(): void {
    clearAuth();
  }
}
