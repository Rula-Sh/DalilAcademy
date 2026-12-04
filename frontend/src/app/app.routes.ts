import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Courses } from './pages/courses/courses';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'contact-us', component: Contact },
  { path: 'about-us', component: About },
  { path: 'courses', component: Courses },
  { path: '**', component: NotFound },
];
