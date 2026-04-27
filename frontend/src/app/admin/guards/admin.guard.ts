import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const role   = localStorage.getItem('role');
  const token  = localStorage.getItem('token');

  if (token && role === 'ADMIN') return true;

  router.navigate(['/admin/login']);
  return false;
};