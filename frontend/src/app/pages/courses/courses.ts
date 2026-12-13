import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StatusPipe } from '../../shared/pipes/status-pipe';
import { TruncatePipe } from '../../shared/pipes/truncate-pipe';

export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  startDate: Date;
  discount: number;
  isActive: boolean;
}
@Component({
  imports: [
    CommonModule, // CommonModule bundles pipes + directives. Prefer importing specific standalone pipes/directives to stay consistent with the standalone components approach.
    RouterLink,
    StatusPipe,
    TruncatePipe,
  ],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private category = signal(this.route.snapshot.queryParamMap.get('category'));
  filterBy(selectedCategory: string) {
    this.category.set(selectedCategory);

    this.router.navigate(['/courses'], {
      queryParams: {
        category: selectedCategory,
      },
    });
  }

  filteredCourses = computed(() => {
    console.log('Filtering courses ...');

    return this.courses().filter((c) => !this.category() || c.category == this.category());
  });

  clearFilter() {
    this.category.set('');
    this.router.navigate(['/courses']);
  }

  ngOnInit(): void {
    setTimeout(() => this.addCourse(), 3000);
  }

  courses = signal<Course[]>([
    { id: 1, name: 'API',                 price: 100,    category: 'FS', description: 'Introduction to ASP.Net Core Web API', startDate: new Date(2026, 11, 15), discount: 0.25, isActive: true },
    { id: 2, name: 'Angular',             price: 150,    category: 'FS', description: 'Introduction to Angular TS',           startDate: new Date(2026, 12, 7),  discount: 0.35, isActive: true },
    { id: 3, name: 'API Testing',         price: 50.778, category: 'QA', description: 'Introduction to API Testing',          startDate: new Date(2026, 10, 10), discount: 0.15, isActive: false },
    { id: 4, name: 'Performance Testing', price: 20,     category: 'QA', description: 'Introduction to Performance Testing',  startDate: new Date(2026, 11, 20), discount: 0.1,  isActive: true },
  ]);
  // computed applies lazy evaluation, it only recalculate when its called. it also uses its cache memory to return the value if the signal did not changes (will not recalculate)
  coursesCount = computed(() => {
    console.log('computing courses count...');

    return this.courses().length;
  });

  addCourse() {
    // this.courses().push will not work, as it updates the array content not its reference
    // courses() => used to read its content
    // courses => used to change its value
    this.courses.update((value) => [
      ...value,
      { id: 5, name: 'SQL', price: 120, category: 'FS', description: 'Introduction to SQ:', startDate: new Date(2026, 11, 20), discount: 0.1, isActive: true },
    ]);
  }

  getCardClass(course: Course) {
    return {
      premium: course.price > 100,
      discount: course.price <= 50,
    };
  }

  getCardStyle(course: Course) {
    return {
      'background-color': course.price > 50 ? '#fff8e1' : '#f5f5f5',
      'border-left': course.price > 50 ? '5px solid gold' : '3px solid green',
    };
  }
}
