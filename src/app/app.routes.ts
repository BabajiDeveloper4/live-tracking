import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/auth/auth.routes')
                .then(m => m.AUTH_ROUTES)
    },
    {
        path: '',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./layouts/app-layout/app-layout.component')
                .then(m => m.AppLayoutComponent),
        children: [
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./features/dashboard/dashboard.component')
                        .then(m => m.DashboardComponent)
            },
            {
                path: 'identity',
                loadChildren: () =>
                    import('./features/identity/identity.routes')
                        .then(m => m.IDENTITY_ROUTES)
            },
            {
                path: 'masters',
                loadChildren: () =>
                    import('./features/masters/masters.routes')
                        .then(m => m.MASTERS_ROUTES)
            },
            {
                path: 'workflows',
                loadChildren: () =>
                    import('./features/workflows/workflows.routes')
                        .then(m => m.WORKFLOWS_ROUTES)
            },
            {
                path: 'crm',
                loadChildren: () =>
                    import('./features/crm/crm.routes')
                        .then(m => m.CRM_ROUTES)
            },
        ]
    },
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
