import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from '../../core/services/course-service';
import { CourseDto } from '../../models/course-dto.model';
import { CourseCard } from '../../shared/components/course-card/course-card';

@Component({
  imports: [CommonModule, CourseCard], // CommonModule bundles pipes + directives. Prefer importing specific standalone pipes/directives to stay consistent with the standalone components approach.
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses implements OnInit, OnDestroy {
  private courseService = inject(CourseService);
  private router = inject(Router);
  courses = signal<CourseDto[]>([]);
  private timer!: ReturnType<typeof setInterval>; // ReturnType<typeof setInterval> => infers the timer type from the return type of the setInterval function.

  ngOnInit(): void {
    this.loadCourses();
    this.timer = setInterval(() => {
      console.log('Courses component started running... ');
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    console.log('Courses component got destroyed');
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
