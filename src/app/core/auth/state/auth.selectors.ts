import { computed } from '@angular/core';
import { userSignal } from './auth.state';

export const roleSignal = computed(() => userSignal()?.role ?? null);

export const permissionsSignal = computed(
    () => userSignal()?.permissions ?? []
);
