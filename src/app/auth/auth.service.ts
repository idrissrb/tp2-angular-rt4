import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API } from '../config/api.config';

export interface Credentials {
  email: string;
  password: string;
}

/** Réponse de l'API au login : l'id de l'AccessToken est le token */
export interface LoginResponse {
  id: string;
  ttl: number;
  created: string;
  userId: number;
}

const TOKEN_KEY = 'token';

/** Gère l'authentification : login, logout et stockage du token dans le localStorage */
@Service()
export class AuthService {
  private http = inject(HttpClient);

  readonly #token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly token = this.#token.asReadonly();
  readonly isAuthenticated = computed(() => !!this.#token());

  login(credentials: Credentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(API.login, credentials).pipe(
      tap((response) => {
        localStorage.setItem(TOKEN_KEY, response.id);
        this.#token.set(response.id);
      }),
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.#token.set(null);
  }
}
