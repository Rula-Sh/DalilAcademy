import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CourseService } from '../../../core/services/course-service';
import { MatButtonModule } from '@angular/material/button';

export enum Targets {
  User,
  Course,
  Enrollement,
}

export interface ConfirmationDialogData {
  mode: 'delete' | 'disable';
  id: number;
  target: Targets;
  nameOrTitle: string;
}
@Component({
  imports: [MatDialogModule, MatButtonModule],
  selector: 'app-confirmation-dialog',
  styleUrl: './confirmation-dialog.css',
  templateUrl: './confirmation-dialog.html',
})
export class ConfirmationDialog {
  private dialogRef = inject(MatDialogRef<ConfirmationDialog>);
  data = inject<ConfirmationDialogData>(MAT_DIALOG_DATA);
  private courseService = inject(CourseService);
  readonly Targets = Targets;

  confirm() {
    switch (this.data.target) {
      case Targets.User:
        this.disableUser(this.data.id);
        break;
      case Targets.Course:
        this.deleteCourse(this.data.id);
        break;
      case Targets.Enrollement:
        this.deleteEnrollement(this.data.id);
        break;
    }
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }

  disableUser(id: number) {}

  deleteCourse(id: number) {
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        console.log('Course Deleted Successfully.');
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  deleteEnrollement(id: number) {}
}
