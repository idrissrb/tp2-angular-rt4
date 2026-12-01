import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ToastService } from '../../toast/toast.service';

/** Page détail d'un cv : route /cv/:id */
@Component({
  selector: 'app-details-cv',
  imports: [RouterLink],
  templateUrl: './details-cv.html',
  styles: `
    .avatar { width: 150px; height: 150px; object-fit: cover; }
  `,
})
export class DetailsCv {
  private acr = inject(ActivatedRoute);
  private router = inject(Router);
  private cvService = inject(CvService);
  private toastService = inject(ToastService);

  cv = signal<Cv | null>(null);

  constructor() {
    // récupération du paramètre de la route via le snapshot
    const id = +this.acr.snapshot.params['id'];
    const cv = this.cvService.getCvById(id);
    if (cv) {
      this.cv.set(cv);
    } else {
      this.toastService.show(`Le cv d'id ${id} n'existe pas`, 'danger');
      this.router.navigate(['cv']);
    }
  }

  deleteCv(cv: Cv) {
    if (this.cvService.deleteCv(cv)) {
      this.toastService.show(`Le cv de ${cv.firstname} ${cv.name} a été supprimé`, 'success');
    }
    // retour à la liste des cvs
    this.router.navigate(['cv']);
  }
}
