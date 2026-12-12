
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then(
            (m) => m.Dashboard
          ),
      },
      {
        path: ':section',
        loadComponent: () =>
          import('./features/section-placeholder/section-placeholder').then(
            (m) => m.SectionPlaceholder
          ),
        data: {
          title: 'Módulo electoral',
          description: 'Esta sección está preparada para continuar su implementación funcional.',
        },
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
