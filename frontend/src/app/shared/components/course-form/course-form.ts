// import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  // FormControl,
  // FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { englishOnly } from '../validators/english-only';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { InstructorService } from '../../../core/services/instructor-service';
import { InstructorDto } from '../../../models/instructor-dto.model';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CreateCourseDto } from '../../../models/create-course-dto.model';
import { CourseService } from '../../../core/services/course-service';
import { UpdateCourseDto } from '../../../models/update-course-dto.model';

@Component({
  imports: [
    ReactiveFormsModule /*JsonPipe*/,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  selector: 'app-course-form',
  styleUrl: './course-form.css',
  templateUrl: './course-form.html',
})
export class CourseForm implements OnInit {
  private dialogRef = inject(MatDialogRef<CourseForm>);
  private instructorService = inject(InstructorService);
  private courseService = inject(CourseService);

  ngOnInit(): void {
    if (this.isEdit) {
      this.form.controls.instructorId.disable();

      if (this.data.id != undefined) this.loadCourse(this.data.id);
    } else {
      this.loadInstructors();
    }
  }

  // form = new FormGroup({
  //   title: new FormControl('', {
  //     nonNullable: true,
  //     validators: [Validators.required, Validators.minLength(3), Validators.maxLength(200)],
  //   }),
  //   price: new FormControl(0, {
  //     nonNullable: true,
  //     validators: [Validators.required, Validators.min(0), Validators.max(9999)],
  //   }),
  //   instructorId: new FormControl(0, {
  //     nonNullable: true,
  //     validators: [Validators.required, Validators.min(1)],
  //   }),
  // });

  private fb = inject(FormBuilder);
  form = this.fb.nonNullable.group({
    title: [
      '',
      [Validators.required, Validators.minLength(3), Validators.maxLength(200), englishOnly()],
    ],
    price: [0, [Validators.required, Validators.min(0), Validators.max(9999.99)]],
    capacity: [0, [Validators.required, Validators.min(15), Validators.max(9999)]],
    instructorId: [0, [Validators.required, Validators.min(1)]],
    imageUrl: ['', [Validators.maxLength(500)]],
  });

  loadCourse(id: number) {
    this.courseService.getCourseById(id).subscribe({
      next: (response) => {
        this.form.patchValue({
          title: response.title,
          price: response.price,
          capacity: response.capacity,
          imageUrl: response.imageUrl,
        });
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  setDefaultValues(): void {
    this.form.setValue({
      title: 'Angular Course',
      price: 100,
      capacity: 15,
      instructorId: 1,
      imageUrl: '',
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

    const formValue = this.form.getRawValue();
    if (this.isEdit) {
      const course: UpdateCourseDto = {
        title: formValue.title,
        price: formValue.price,
        capacity: formValue.capacity,
        imageUrl: formValue.imageUrl,
      };
      if (this.data.id == undefined) return;
      this.courseService.updateCourse(this.data.id, course).subscribe({
        next: () => {
          console.log(`Course Updated Successfully.`);
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.log(error);
        },
      });
    } else {
      const course: CreateCourseDto = {
        title: formValue.title,
        price: formValue.price,
        capacity: formValue.capacity,
        instructorId: formValue.instructorId,
      };

      // debugger;

      this.courseService.createCourse(course).subscribe({
        next: (response) => {
          console.log(`'${response.title}' course has been created.`);
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.log(error);
        },
      });
    }
  }

  disableInstructor(): void {
    this.form.controls.instructorId.disable();
  }

  instructors = signal<InstructorDto[]>([]);
  loadInstructors() {
    this.instructorService.getAllInstructors().subscribe({
      next: (response) => {
        this.instructors.set(response.items);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  data = inject<{
    mode: 'create' | 'edit';
    id?: number;
  }>(MAT_DIALOG_DATA);
  isEdit = this.data.mode == 'edit';
}
