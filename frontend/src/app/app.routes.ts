import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Courses } from './pages/courses/courses';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { CourseDetails } from './pages/course-details/course-details';
import { Lessons } from './pages/course-details/lessons/lessons';
import { Overview } from './pages/course-details/overview/overview';
import { Reviews } from './pages/course-details/reviews/reviews';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'contact-us', component: Contact },
  { path: 'about-us', component: About },
  { path: 'courses', component: Courses },
  {
    path: 'courses/:id',
    component: CourseDetails,
    children: [
      {
        path: '',
        component: Overview,
        pathMatch: 'full',
      },
      {
        path: 'overview',
        component: Overview,
      },
      {
        path: 'lessons',
        component: Lessons,
      },
      {
        path: 'reviews',
        component: Reviews,
      },
    ],
  },
  { path: '**', component: NotFound },
];
