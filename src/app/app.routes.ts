import { Routes } from '@angular/router';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { MiniWord } from './mini-word/mini-word';
import { RainbowDemo } from './rainbow/rainbow-demo';
import { TodoComponent } from './todo/todo';
import { WeekTodo } from './week-todo/week-todo';
import { NotFound } from './not-found/not-found';
import { CV_ROUTES } from './cv/cv.routes';

export const routes: Routes = [
  { path: '', redirectTo: 'cv', pathMatch: 'full' },
  // slice de routes de la feature Cv
  ...CV_ROUTES,
  { path: 'color', component: Color },
  { path: 'ttc', component: Ttc },
  { path: 'mini-word', component: MiniWord },
  { path: 'rainbow', component: RainbowDemo },
  { path: 'todo', component: TodoComponent },
  { path: 'week-todo', component: WeekTodo },
  // route joker : toute route inexistante
  { path: '**', component: NotFound },
];
