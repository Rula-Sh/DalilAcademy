import { CommonModule, LowerCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router /*RouterLink*/ } from '@angular/router';
import { StatusPipe } from '../../shared/pipes/status-pipe';
import { ObjectStatusPipe } from '../../shared/pipes/object-status-pipe';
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
    /*RouterLink,*/
    LowerCasePipe,
    StatusPipe,
    ObjectStatusPipe,
    TruncatePipe,
  ],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  totalRevenue: number = 3.56789;

  private category = this.route.snapshot.queryParamMap.get('category');
  filterBy(selectedCategory: string) {
    this.category = selectedCategory;

    this.router.navigate(['/courses'], {
      queryParams: {
        category: selectedCategory,
      },
    });
  }

  get filteredCourses(): Course[] {
    return this.courses.filter((c) => !this.category || c.category == this.category);
  }

  clearFilter() {
    this.category = '';
    this.router.navigate(['/courses']);
  }

  gotToCourseDetails(id: number) {
    this.router.navigateByUrl(`/courses/${id}`);
  }

  courses: Course[] = [
    {
      id: 1,
      name: 'API',
      price: 100,
      category: 'FS',
      description: 'Introduction to ASP.Net Core Web API',
      startDate: new Date(2026, 11, 15),
      discount: 0.25,
      isActive: true,
    },
    {
      id: 2,
      name: 'Angular',
      price: 150,
      category: 'FS',
      description: 'Introduction to Angular TS',
      startDate: new Date(2026, 12, 7),
      discount: 0.35,
      isActive: true,
    },
    {
      id: 3,
      name: 'API Testing',
      price: 50.778,
      category: 'QA',
      description: 'Introduction to API Testing',
      startDate: new Date(2026, 10, 10),
      discount: 0.15,
      isActive: false,
    },
    {
      id: 4,
      name: 'Performance Testing',
      price: 20,
      category: 'QA',
      description: 'Introduction to Performance Testing',
      startDate: new Date(2026, 11, 20),
      discount: 0.1,
      isActive: true,
    },
  ];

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
