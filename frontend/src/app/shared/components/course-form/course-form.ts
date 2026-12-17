// import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, /*JsonPipe*/],
  selector: 'app-course-form',
  styleUrl: './course-form.css',
  templateUrl: './course-form.html',
})
export class CourseForm {
  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(200)],
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(9999)],
    }),
    instructorId: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  setDefaultValues(): void {
    this.form.setValue({
      title: 'Angular Course',
      price: 100,
      instructorId: 1,
    });
  }

  patchPriceValue(): void {
    this.form.patchValue({
      price: 50,
    });
  }
  resetFrom(): void {
    this.form.reset(); // sets the values as null if i did not use { nonNullable: true }, with using it, it will reset the fields to their default values
  }

  createCourse() {
    // if (this.form.invalid) return; // if i wanted to implement the disabled approach on the submit button
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.value);
  }

  disableInstructor(): void {
    this.form.controls.instructorId.disable();
  }
}
