import { Routes } from '@angular/router';

export const IDENTITY_ROUTES: Routes = [
  {
    path: 'users',
    loadComponent: () =>
      import('./pages/users/users.component')
        .then(m => m.UsersComponent)
  },
  {
    path: 'roles',
    loadComponent: () =>
      import('./pages/roles/roles.component')
        .then(m => m.RolesComponent)
  }
];
