import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },
  {
    path: 'evenements',
    loadComponent: () =>
      import('./pages/liste/liste').then(m => m.Liste)
  },
  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail/detail').then(m => m.Detail)
  },
  {
    path: '**',
    redirectTo: 'evenements'
  }
];
