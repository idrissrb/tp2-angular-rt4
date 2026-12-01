import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

/** Laisse passer uniquement un utilisateur authentifié, sinon redirige vers le login */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }
  // on garde l'url demandée pour y revenir après le login
  router.navigate(['login'], { queryParams: { returnUrl: state.url } });
  return false;
};
