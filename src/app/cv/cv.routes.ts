import { Routes } from '@angular/router';
import { CvComponent } from './cv/cv';
import { DetailsCv } from './details-cv/details-cv';
import { authGuard } from '../auth/guards/auth.guard';

/** Slice de routes de la feature Cv */
export const CV_ROUTES: Routes = [
  {
    path: 'cv',
    children: [
      { path: '', component: CvComponent },
      // la page détail (et donc la suppression) nécessite d'être authentifié
      { path: ':id', component: DetailsCv, canActivate: [authGuard] },
    ],
  },
];
