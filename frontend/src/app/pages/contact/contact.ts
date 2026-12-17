import { Component } from '@angular/core';
import { RestrictInput } from '../../shared/directives/restrict-input';
import { PhoneOnly } from '../../shared/directives/phone-only';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [RestrictInput, PhoneOnly, FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  contact = {
    name: '',
    email: '',
    number: '',
    subject: '',
    message: '',
  };

  send(form: NgForm) {
    if (form.invalid) return;

    console.log(this.contact);

    form.resetForm({
      name: '',
      email: '',
      number: '',
      subject: '',
      message: '',
    });
  }
}
