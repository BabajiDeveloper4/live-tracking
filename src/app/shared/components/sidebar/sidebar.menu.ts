import { MenuItem } from './sidebar.model';

export const SIDEBAR_MENU: MenuItem[] = [
    { label: 'Dashboard', route: '/dashboard' },
    {
        label: 'Identity',
        children: [
            { label: 'Users', route: '/identity/users' },
            { label: 'Roles', route: '/identity/roles' }
        ]
    },
    { label: 'Workflows', route: '/workflows' },
    { label: 'CRM', route: '/crm' },
    {
        label: 'Masters',
        children: [
            { label: 'Geography', route: '/masters/geography' },
            { label: 'Business', route: '/masters/business' },
            { label: 'Finances', route: '/masters/finances' }
        ]
    }
];
