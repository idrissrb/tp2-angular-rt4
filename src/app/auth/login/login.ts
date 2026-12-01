import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { blacklist } from '../validators/blacklist.validator';
import { AuthService } from '../auth.service';
import { ToastService } from '../../toast/toast.service';

/** Formulaire d'authentification (Signal Forms) */
@Component({
  selector: 'app-login',
  imports: [FormRoot, FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private acr = inject(ActivatedRoute);

  /** Message d'erreur affiché à l'utilisateur (échec du login) */
  protected readonly errorMessage = signal('');
  // 1. le signal qui porte la valeur du formulaire
  private readonly credentials = signal({
    email: '',
    password: '',
  });

  // 2. le FieldTree créé à partir du signal, avec ses validateurs
  protected readonly loginForm = form(this.credentials, (form) => {
    required(form.email, { message: "L'email est obligatoire" });
    email(form.email, { message: "L'email n'est pas valide" });
    // validateur personnalisé
    blacklist(form.email);
    required(form.password, { message: 'Le mot de passe est obligatoire' });
    minLength(form.password, 4, {
      message: (password) =>
        `Le mot de passe doit contenir au moins 4 caractères (actuellement ${password.value().length})`,
    });
  });

  login() {
    if (this.loginForm().invalid()) return;
    this.errorMessage.set('');
    this.authService.login(this.credentials()).subscribe({
      next: () => {
        this.toastService.show('Vous êtes connecté', 'success');
        // retour à la page demandée avant le login (envoyée par l'authGuard), sinon la liste
        const returnUrl = this.acr.snapshot.queryParams['returnUrl'] ?? 'cv';
        this.router.navigate([returnUrl]);
      },
      error: () => this.errorMessage.set('Email ou mot de passe incorrect'),
    });
  }
}
