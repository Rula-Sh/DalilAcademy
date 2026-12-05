import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home }, // Eagerly loaded: because it's the default landing route. lazy loading it would just add an extra fetch on app startup with no benefit.
  {
    path: 'courses',
    loadComponent: () => import('./pages/courses/courses').then((m) => m.Courses),
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./pages/course-details/course-details').then((m) => m.CourseDetails),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/course-details/overview/overview').then((m) => m.Overview),
        pathMatch: 'full',
      },
      {
        path: 'overview',

        loadComponent: () =>
          import('./pages/course-details/overview/overview').then((m) => m.Overview),
      },
      {
        path: 'lessons',
        loadComponent: () =>
          import('./pages/course-details/lessons/lessons').then((m) => m.Lessons),
      },
      {
        path: 'reviews',
        loadComponent: () =>
          import('./pages/course-details/reviews/reviews').then((m) => m.Reviews),
      },
    ],
  },
  {
    path: 'contact-us',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: 'about-us', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
