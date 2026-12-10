import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-property-binding',
  styleUrl: './property-binding.css',
  templateUrl: './property-binding.html',
})
export class PropertyBinding {
  stdName: string = 'Lina';
  course: string = 'Angular';
  age: number = 20;
  isDisabled = true;
  imgUrl: string = 'assets/img/logo/logo.svg';

  clickCount = 0;
  handleCount() {
    this.clickCount++;
  }

  stdNameInput: string = '';
  emailInput: string = '';
  salaryInput: number = 0;
  oldHandleChange(ev: any) {
    console.log(ev);
    this.stdNameInput = ev.target.value;
  }
  newHandleChange(val: any) {
    console.log(val);
    if (val.length > 10) alert('Stop Writing !!');
  }

  clear() {
    this.stdNameInput = '';
    this.emailInput = '';
    this.salaryInput = 0;
  }
}
