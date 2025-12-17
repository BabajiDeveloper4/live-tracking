import { Routes } from '@angular/router';

export const CRM_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/crm/crm.component')
        .then(m => m.CrmComponent)
  }
];
