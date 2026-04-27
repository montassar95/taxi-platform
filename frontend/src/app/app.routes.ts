import { Routes } from '@angular/router';
import { adminGuard } from './admin/guards/admin.guard';

export const routes: Routes = [
  // ── Site public ──
  {
    path: '',
    loadComponent: () =>
      import('./home/home').then(m => m.HomeComponent),
  },
  {
    path: 'suivi',
    loadComponent: () =>
      import('./taxi-map/taxi-map').then(m => m.TaxiMapComponent),
  },

  // ── Admin ──
  {
    path: 'admin',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./admin/login/login').then(m => m.AdminLoginComponent),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./admin/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [adminGuard]
      },
      {
        path: 'rides',
        loadComponent: () =>
          import('./admin/rides/rides').then(m => m.Rides),
        canActivate: [adminGuard]
      },
      {
        path: 'map',
        loadComponent: () =>
          import('./admin/map/admin-map').then(m => m.AdminMapComponent),
        canActivate: [adminGuard]
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  { path: '**', redirectTo: '' }
];