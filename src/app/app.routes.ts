import { Routes } from '@angular/router';
import { Principal } from '../app/paginas/principal/principal';

export const routes: Routes = [
  {
    path: '',
    component: Principal
  },
  {
    path: '**',
    redirectTo: ''
  }
];
