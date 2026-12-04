import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { Courses } from './pages/courses/courses';
import { About } from './pages/about/about';
import { Pricing } from './pages/pricing/pricing';
import { Contact } from './pages/contact/contact';
import { Hero } from './pages/hero/hero';
import { Clients } from './pages/clients/clients';

@Component({
  imports: [
    RouterOutlet,
    Header,
    Footer,
    Courses,
    About,
    Pricing,
    Contact,
    Hero,
    Clients,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DalilAcademy.Web');
}
