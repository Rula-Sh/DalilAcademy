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
  imports: [CommonModule, RouterLink, StatusPipe, TruncatePipe],
  selector: 'app-signals',
  styleUrl: './signals.css',
  templateUrl: './signals.html',
})
export class Signals implements OnInit {
  count: number = 0;
  countSignal = signal(0);
  increment() {
    this.count++;
  }

  // ngOnInit(): void {
  //   setTimeout(() => {
  //     this.count++; // won't reflect in the UI: angular zoneless change detection (CD) isn't triggered by setTimeout
  //     console.log(this.count);

  //     this.countSignal.set(10); // this triggers the UI update, so now count will be updated as well, as it needs a UI update so that it shows
  //     console.log(this.countSignal());
  //   }, 3000);
  // }

  incrementSignal() {
    this.countSignal.update((value) => value + 1);
  }
  reset() {
    this.countSignal.set(0);
  }

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private categorySignal = signal(this.route.snapshot.queryParamMap.get('category'));
  filterBySignal(selectedCategory: string) {
    this.categorySignal.set(selectedCategory);

    this.router.navigate(['/courses'], {
      queryParams: {
        category: selectedCategory,
      },
    });
  }

  filteredCoursesSignal = computed(() => {
    console.log('Filtering courses ...');

    return this.courses().filter(
      (c) => !this.categorySignal() || c.category == this.categorySignal(),
    );
  });

  clearFilter() {
    this.categorySignal.set('');
    this.router.navigate(['/courses']);
  }

  ngOnInit(): void {
    // setTimeout(() => this.addCourse(), 3000); // commented to prove that computed returns the cached value if recalled, and recalculates only if the value changed
  }

  courses = signal<Course[]>([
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
  ]);

  coursesCount: number = this.courses().length;
  // computed applies lazy evaluation, it only recalculate when its called. it also uses its cache memory to return the value if the signal did not changes (will not recalculate)
  computedCoursesCount = computed(() => {
    console.log('computing courses count...');
    return this.courses().length;
  });
  computedCoursesCountOn2Signals = computed(() => {});

  addCourse() {
    // this.courses().push will not work, as it updates the array content not its reference
    // courses() => used to read its content
    // courses => used to change its value
    this.courses.update((value) => [
      ...value,
      {
        id: 5,
        name: 'SQL',
        price: 120,
        category: 'FS',
        description: 'Introduction to SQ:',
        startDate: new Date(2026, 11, 20),
        discount: 0.1,
        isActive: true,
      },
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

  gotToCourseDetails(id: number) {
    this.router.navigateByUrl(`/courses/${id}`);
  }
}
