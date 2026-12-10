import { Component } from '@angular/core';
import { RestrictInput } from '../../shared/directives/restrict-input';
import { PhoneOnly } from '../../shared/directives/phone-only';

@Component({
  imports: [RestrictInput, PhoneOnly],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
