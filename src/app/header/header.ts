import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/** Header de l'application : affiche l'ensemble des liens */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly links = [
    { path: '/cv', label: 'Cv' },
    { path: '/color', label: 'Color' },
    { path: '/ttc', label: 'TTC' },
    { path: '/mini-word', label: 'Mini word' },
    { path: '/rainbow', label: 'Rainbow' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'Week Todo' },
    { path: '/login', label: 'Login' },
  ];
}
