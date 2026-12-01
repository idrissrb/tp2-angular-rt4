import { Component, input, output } from '@angular/core';
import { Cv } from '../model/cv';

import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
  selector: 'app-item',
  imports: [DefaultImagePipe],
  template: `
    <div class="d-flex align-items-center gap-2 p-2 item" (click)="onClick()">
      <img
        class="rounded-circle avatar"
        [src]="cv().path | defaultImage"
        [alt]="cv().firstname"
      />
      <span>{{ cv().firstname }} {{ cv().name }}</span>
    </div>
  `,
  styles: `
    .item { cursor: pointer; }
    .avatar { width: 40px; height: 40px; object-fit: cover; }
  `,
})
export class Item {
  cv = input.required<Cv>();
  selectCv = output<Cv>();

  onClick() {
    this.selectCv.emit(this.cv());
  }
}
