import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './pages/header/header';
import { Footer } from './pages/footer/footer';
import { Feature } from './pages/feature/feature';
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
    Feature,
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
