import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-section-card',
  styleUrl: './section-card.css',
  templateUrl: './section-card.html',
})
export class SectionCard {
  heading = input.required<string>();
}
