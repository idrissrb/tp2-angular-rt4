import { Pipe, PipeTransform } from '@angular/core';

/**
 * Retourne l'image du cv si c'est une url exploitable,
 * sinon une image par défaut (les cvs de l'API ont souvent un path vide ou relatif).
 */
@Pipe({ name: 'defaultImage' })
export class DefaultImagePipe implements PipeTransform {
  transform(path: string | null | undefined): string {
    return path && /^(https?:)?\/\//.test(path) ? path : 'images/cv.svg';
  }
}
