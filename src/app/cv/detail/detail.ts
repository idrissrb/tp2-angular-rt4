import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Cv } from '../model/cv';
import { EmbaucheService } from '../services/embauche.service';

import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
  selector: 'app-detail',
  imports: [DefaultImagePipe],
  template: `
    <div class="card text-center">
      <div class="card-body">
        <img
          class="rounded-circle mb-3 avatar"
          [src]="cv().path | defaultImage"
          [alt]="cv().firstname"
        />
        <h5 class="card-title">{{ cv().firstname }} {{ cv().name }}</h5>
        <h6 class="card-subtitle mb-3 text-muted">{{ cv().job }}</h6>
        <ul class="list-group list-group-flush text-start">
          <li class="list-group-item">Id : {{ cv().id }}</li>
          <li class="list-group-item">Age : {{ cv().age }} ans</li>
          <li class="list-group-item">Cin : {{ cv().cin }}</li>
        </ul>
      </div>
      <div class="card-footer d-flex justify-content-center gap-2">
        <button class="btn btn-primary" (click)="embaucher()">embaucher</button>
        <!-- Exercice TP2 : envoie vers la page détails du cv -->
        <button class="btn btn-outline-primary" (click)="showDetails()">Détails</button>
      </div>
    </div>
  `,
  styles: `
    .avatar { width: 100px; height: 100px; object-fit: cover; }
  `,
})
export class Detail {
  private embaucheService = inject(EmbaucheService);
  private router = inject(Router);

  cv = input.required<Cv>();

  embaucher() {
    this.embaucheService.embaucher(this.cv());
  }

  showDetails() {
    this.router.navigate(['cv', this.cv().id]);
  }
}
