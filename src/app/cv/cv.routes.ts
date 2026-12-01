import { Routes } from '@angular/router';
import { CvComponent } from './cv/cv';

/** Slice de routes de la feature Cv */
export const CV_ROUTES: Routes = [
  {
    path: 'cv',
    children: [{ path: '', component: CvComponent }],
  },
];
