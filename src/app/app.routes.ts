import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'grid19',
    loadComponent: () =>
      import('./grid.component').then((m) => m.GridComponent),
  },
  {
    path: '**',
    redirectTo: 'grid19',
  },
];
