import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { ToastService } from '../toast/toast.service';

/** Header de l'application : affiche l'ensemble des liens */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private router = inject(Router);
  private toastService = inject(ToastService);
  protected authService = inject(AuthService);

  readonly links = [
    { path: '/cv', label: 'Cv' },
    { path: '/color', label: 'Color' },
    { path: '/ttc', label: 'TTC' },
    { path: '/mini-word', label: 'Mini word' },
    { path: '/rainbow', label: 'Rainbow' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'Week Todo' },
  ];

  logout() {
    this.authService.logout();
    this.toastService.show('Vous êtes déconnecté', 'info');
    this.router.navigate(['login']);
  }
}
