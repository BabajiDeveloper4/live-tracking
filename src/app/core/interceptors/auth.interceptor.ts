import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tokenSignal } from '../auth/state/auth.state';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = tokenSignal();

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
