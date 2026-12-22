import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard-guard';
import { organisateurGuard } from './guards/organisateur-guard-guard';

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
    path: 'connexion',
    loadComponent: () =>
      import('./pages/connexion/connexion').then(m => m.Connexion)
  },
  {
    path: 'mes-reservations',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations)
  },
  {
    path: 'evenements/:id/reserver',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/reservation/reservation').then(m => m.ReservationPage)
  },
  {
    path: 'organisateur/nouveau',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement)
  },
  {
    path: '**',
    loadComponent: () =>
    import('./pages/introuvable/introuvable')
      .then(m => m.Introuvable)
  }
];