import { Routes } from '@angular/router';

export const courseDetailsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./overview/overview').then((m) => m.Overview),
    pathMatch: 'full',
  },
  {
    path: 'overview',
    loadComponent: () => import('./overview/overview').then((m) => m.Overview),
  },
  {
    path: 'lessons',
    loadComponent: () => import('./lessons/lessons').then((m) => m.Lessons),
  },
  {
    path: 'reviews',
    loadComponent: () => import('./reviews/reviews').then((m) => m.Reviews),
  },
];
