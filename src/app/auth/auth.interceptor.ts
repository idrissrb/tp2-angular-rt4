import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth.service';

/** Ajoute le token à chaque requête si l'utilisateur est authentifié */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token) {
    return next(req);
  }
  // la requête est immutable : on la clone en lui ajoutant le header
  const cloneReq = req.clone({
    setHeaders: { Authorization: token },
  });
  return next(cloneReq);
};
