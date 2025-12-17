import { Routes } from '@angular/router';

export const MASTERS_ROUTES: Routes = [
  {
    path: 'geography',
    loadComponent: () =>
      import('./pages/geography/geography.component')
        .then(m => m.GeographyComponent)
  },
  {
    path: 'business',
    loadComponent: () =>
      import('./pages/business/business.component')
        .then(m => m.BusinessComponent)
  },
  {
    path: 'finances',
    loadComponent: () =>
      import('./pages/finances/finances.component')
        .then(m => m.FinancesComponent)
  }
];
