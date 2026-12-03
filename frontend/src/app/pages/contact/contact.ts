import { Component } from '@angular/core';
import { RestrictInput } from '../../shared/directives/restrict-input';

@Component({
  imports: [RestrictInput],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
