import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="text-center py-5">
      <h1 class="display-4">404</h1>
      <p class="lead">Cette page n'existe pas.</p>
      <a class="btn btn-primary" routerLink="/cv">Retour aux cvs</a>
    </div>
  `,
})
export class NotFound {}
