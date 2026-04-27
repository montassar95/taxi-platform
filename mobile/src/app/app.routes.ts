import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
 

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage),
    canActivate: [authGuard]
  },
  {
  path: 'history',
  loadComponent: () =>
    import('./pages/history/history.page').then(m => m.HistoryPage),
  canActivate: [authGuard]
},
{
  path: 'spontaneous',
  loadComponent: () =>
    import('./pages/spontaneous/spontaneous.page').then(m => m.SpontaneousPage),
  canActivate: [authGuard]
},
  {
    path: 'history',
    loadComponent: () => import('./pages/history/history.page').then( m => m.HistoryPage)
  },
  {
    path: 'spontaneous',
    loadComponent: () => import('./pages/spontaneous/spontaneous.page').then( m => m.SpontaneousPage)
  }
];