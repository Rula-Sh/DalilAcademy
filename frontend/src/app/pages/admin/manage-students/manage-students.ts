import { Component, inject, OnInit, signal } from '@angular/core';
import { StudentService } from '../../../core/services/student-service';
import { StudentDto } from '../../../models/student-dto.model';
import { delay, finalize } from 'rxjs';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  imports: [Pagination],
  selector: 'app-manage-students',
  styleUrl: './manage-students.css',
  templateUrl: './manage-students.html',
})
export class ManageStudents implements OnInit {
  ngOnInit(): void {
    this.loadStudents();
  }

  private studentService = inject(StudentService);
  students = signal<StudentDto[]>([]);
  currentPage = signal(1);
  pageSize = signal(5);
  totalCount = signal(0);
  totalPages = signal(0);

  loading = signal(false);
  error = signal('');
  isFetching = signal(false);

  loadStudents() {
    this.loading.set(true);
    this.error.set('');
    this.isFetching.set(true);

    this.studentService
      .getAllStudents(this.currentPage(), this.pageSize())
      .pipe(
        delay(500),
        finalize(() => {
          this.loading.set(false);
          this.isFetching.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          console.log(response);
          // response.items = [];
          // response.page = 0;
          // response.totalCount = 0;
          // response.totalPages = 0;
          this.students.set(response.items);
          this.currentPage.set(response.page);
          this.totalCount.set(response.totalCount);
          this.totalPages.set(response.totalPages);
          this.error.set('');
        },
        error: (error) => {
          console.log(error);
          this.error.set('Failed to load students. Please try again');
        },
      });
  }

  nextPage() {
    if (this.currentPage() < this.totalPages() && !this.loading()) {
      this.currentPage.update((page) => page + 1);
      this.loadStudents();
    }
  }
  prevPage() {
    if (this.currentPage() > 1 && !this.loading()) {
      this.currentPage.update((page) => page - 1);
      this.loadStudents();
    }
  }
}
