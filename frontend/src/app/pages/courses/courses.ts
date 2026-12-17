import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from '../../core/services/course-service';
import { CourseDto } from '../../models/course-dto.model';

@Component({
  imports: [CommonModule], // CommonModule bundles pipes + directives. Prefer importing specific standalone pipes/directives to stay consistent with the standalone components approach.
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  private courseService = inject(CourseService);
  private router = inject(Router);
  courses = signal<CourseDto[]>([]);

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses() {
    this.courseService.getAllCourses(1, 6).subscribe({
      next: (response) => this.courses.set(response.items),
      error: (error) => console.log(error),
    });
  }

  gotToCrouseDetails(id: number) {
    this.router.navigateByUrl(`/courses/${id}`);
  }
}
