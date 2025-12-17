import { Routes } from '@angular/router';

export const WORKFLOWS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/workflows/workflows.component')
        .then(m => m.WorkflowsComponent)
  }
];
