import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, /*RouterLink*/ } from '@angular/router';

interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}
@Component({
  imports: [CommonModule, /*RouterLink*/],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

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
    },
    {
      id: 2,
      name: 'Angular',
      price: 150,
      category: 'FS',
      description: 'Introduction to Angular TS',
    },
    {
      id: 3,
      name: 'API Testing',
      price: 50,
      category: 'QA',
      description: 'Introduction to API Testing',
    },
    {
      id: 4,
      name: 'Performance Testing',
      price: 20,
      category: 'QA',
      description: 'Introduction to Performance Testing',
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
