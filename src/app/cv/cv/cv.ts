import { Component, inject, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { Liste } from '../liste/liste';
import { Detail } from '../detail/detail';
import { Embauche } from '../embauche/embauche';

/**
 * Composant "intelligent" de la feature Cv.
 * Il détient l'état partagé entre la liste et le détail : le cv sélectionné.
 * Liste -> (output selectCv) -> Cv -> (input cv) -> Detail
 */
@Component({
  selector: 'app-cv',
  imports: [Liste, Detail, Embauche],
  template: `
    <h3>CvTech</h3>
    <div class="row g-3">
      <div class="col-md-6">
        <app-liste [cvs]="cvs()" [selectedCv]="selectedCv()" (selectCv)="onSelectCv($event)" />
        <app-embauche />
      </div>
      <div class="col-md-6">
        @if (selectedCv(); as cv) {
          <app-detail [cv]="cv" />
        } @else {
          <p class="text-muted">Cliquez sur un cv pour afficher ses détails.</p>
        }
      </div>
    </div>
  `,
})
export class CvComponent {
  private cvService = inject(CvService);

  cvs = this.cvService.getCvs();
  selectedCv = signal<Cv | null>(null);

  onSelectCv(cv: Cv) {
    this.selectedCv.set(cv);
  }
}
