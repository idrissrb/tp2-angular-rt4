import { Component, signal } from '@angular/core';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { blacklist } from '../validators/blacklist.validator';

/** Formulaire d'authentification (Signal Forms) */
@Component({
  selector: 'app-login',
  imports: [FormRoot, FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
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
    console.log(this.credentials());
  }
}
