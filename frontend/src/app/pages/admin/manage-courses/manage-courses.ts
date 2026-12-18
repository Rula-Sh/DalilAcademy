import { Component, inject, OnInit, signal, TemplateRef } from '@angular/core';
import { CourseService } from '../../../core/services/course-service';
import { CourseDto } from '../../../models/course-dto.model';
import { SectionCard } from '../../../shared/components/section-card/section-card';
import { CourseForm } from '../../../shared/components/course-form/course-form';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogContent, MatDialogModule } from '@angular/material/dialog';
import {
  ConfirmationDialog,
  Targets,
} from '../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  imports: [SectionCard, CourseForm, MatButtonModule, MatDialogContent, MatDialogModule],
  selector: 'app-manage-courses',
  styleUrl: './manage-courses.css',
  templateUrl: './manage-courses.html',
})
export class ManageCourses implements OnInit {
  ngOnInit(): void {
    this.loadCourses();
  }

  private courseService = inject(CourseService);
  courses = signal<CourseDto[]>([]);
  currentPage = signal(1);
  pageSize = signal(5);
  totalCount = signal(0);
  totalPages = signal(0);
  readonly dialog = inject(MatDialog);

  loadCourses() {
    this.courseService.getAllCourses(this.currentPage(), this.pageSize()).subscribe({
      next: (response) => {
        console.log(response);

        this.courses.set(response.items);
        this.currentPage.set(response.page);
        this.totalCount.set(response.totalCount);
        this.totalPages.set(response.totalPages);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((page) => page + 1);
      this.loadCourses();
    }
  }
  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update((page) => page - 1);
      this.loadCourses();
    }
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(CourseForm, {
      width: '550px',
      maxWidth: '95vw',
      data: {
        mode: 'create',
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadCourses();
    });
  }
  openUpdateDialog(id: number) {
    const dialogRef = this.dialog.open(CourseForm, {
      width: '550px',
      maxWidth: '95vw',
      data: {
        mode: 'edit',
        id: id,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadCourses();
    });
  }
  openDeleteDialog(course: CourseDto) {
    const dialogRef = this.dialog.open(ConfirmationDialog, {
      width: '550px',
      maxWidth: '95vw',
      data: {
        mode: 'delete',
        id: course.id,
        target: Targets.Course,
        nameOrTitle: course.title,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadCourses();
    });
  }

  confirmDeleteDialog(id: number, template: TemplateRef<any>) {
    const dialogRef = this.dialog.open(template, {
      width: '400px',
      maxWidth: '85vw',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteCourse(id);
      }
    });
  }
  deleteCourse(id: number) {
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        console.log('Course Deleted Successfully.');
        this.loadCourses();
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
}
