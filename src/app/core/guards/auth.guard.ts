import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { tokenSignal } from '../auth/state/auth.state';

export const authGuard: CanActivateFn = () => {
    const token = tokenSignal();
    const router = inject(Router);

    if (!token) {
        router.navigate(['/login']);
        return false;
    }

    return true;
};
