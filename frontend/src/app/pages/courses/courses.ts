import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, computed, effect, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StatusPipe } from '../../shared/pipes/status-pipe';
import { TruncatePipe } from '../../shared/pipes/truncate-pipe';
import { Course, CourseService } from '../../core/services/course-service';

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
  private courseService = inject(CourseService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  courses = this.courseService.getCourses();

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

    this.courseService.getAllCourses().subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (error: any) => {
        console.log(error);
      },
      complete: () => {
        console.log('Request Completed!');
      },
    });
  }

  // computed applies lazy evaluation, it only recalculate when its called. it also uses its cache memory to return the value if the signal did not changes (will not recalculate)
  coursesCount = computed(() => {
    console.log('computing courses count...');

    return this.courses().length;
  });

  addCourse() {
    // this.courses().push will not work, as it updates the array content not its reference
    // courses() => used to read its content
    // courses => used to change its value
    this.courseService.addCourse({
      id: 5,
      name: 'SQL',
      price: 120,
      category: 'FS',
      description: 'Introduction to SQ:',
      startDate: new Date(2026, 11, 20),
      discount: 0.1,
      isActive: true,
      isFavorite: false,
    });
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

  private readonly CART_STORAGE_KEY = 'shopping_cart';
  private readonly FAVORITES_STORAGE_KEY = 'favoraites';
  private platformId = inject(PLATFORM_ID);

  // cart = signal<Course[]>([]);
  cart = signal<Course[]>(this.loadCart());
  cartCount = computed(() => this.cart().length);
  cartTotal = computed<number>(() =>
    this.cart().reduce((total, course) => total + course.price, 0),
  );
  favoraites = signal<Course[]>(this.loadFavorites());
  favoraitesCount = computed(() => this.favoraites().length);

  constructor() {
    effect(() => {
      // write to localStorage when running in the browser
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this.cart()));
        localStorage.setItem(this.FAVORITES_STORAGE_KEY, JSON.stringify(this.favoraites()));
      }
    });
  }

  addToCart(course: Course) {
    if (!course.isActive) {
      console.log('Cant add course to cart if its no longer active');
      return;
    }

    if (!this.cart().includes(course)) this.cart.update((value) => [...value, course]);
    else console.log('Already added the course to cart');

    console.log(this.cart());
  }
  removeFromCart(course: Course) {
    if (this.cart().includes(course))
      this.cart.update((value) => value.filter((item) => item.id !== course.id));
    else console.log('Already removed course from cart');
    console.log(this.cart());
  }
  private loadCart(): any[] {
    // read from localStorage when running in the browser
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem(this.CART_STORAGE_KEY);

      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }
  clearCart() {
    this.cart.update(() => []);
  }

  toggleFavorite(course: Course) {
    if (!this.favoraites().includes(course) && !course.isFavorite) {
      this.favoraites.update((value) => [...value, course]);
    } else {
      this.favoraites.update((value) => value.filter((item) => item.id !== course.id));
    }
    course.isFavorite = !course.isFavorite;

    console.log(this.favoraites());
  }
  private loadFavorites(): any[] {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem(this.FAVORITES_STORAGE_KEY);

      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }
  clearFavorites() {
    this.favoraites.update(() => []);
  }
}
