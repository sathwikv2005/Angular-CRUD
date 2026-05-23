import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (await authService.isLoggedIn()) {
    return true;
  }

  router.navigate(['/login'], {
    replaceUrl: true,
  });
  return false;
};

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/login'], {
      replaceUrl: true,
    });
    return false;
  }

  if (!authService.isAdmin()) {
    router.navigate(['/dashboard'], {
      replaceUrl: true,
    });
    return false;
  }

  return true;
};
