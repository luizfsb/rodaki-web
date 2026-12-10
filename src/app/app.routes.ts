import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home/container/home').then((m) => m.Home),
  },
  {
    path: 'station',
    loadComponent: () => import('./pages/station/container/stations').then((m) => m.Stations),
  },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
