import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../../models/paginated-response.model';
import { CourseDto } from '../../models/course-dto.model';

export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  startDate: Date;
  discount: number;
  isActive: boolean;
  isFavorite: boolean;
}
@Service()
export class CourseService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Courses`;

  getAllCourses(page: number = 1, pageSize: number = 10) {
    // return this.http.get('https://localhost:7020/api/Courses?page=1&pageSize=10'); // adding static url
    return this.http.get<PaginatedResponse<CourseDto>>(this.baseUrl, {
      params: {
        page: page,
        pageSize: pageSize,
      },
    });
  }

  private courses = signal<Course[]>([
    { id: 1, name: 'API',                 price: 100,    category: 'FS', description: 'Introduction to ASP.Net Core Web API', startDate: new Date(2026, 11, 15), discount: 0.25, isActive: true, isFavorite: false },
    { id: 2, name: 'Angular',             price: 150,    category: 'FS', description: 'Introduction to Angular TS',           startDate: new Date(2026, 12, 7),  discount: 0.35, isActive: true, isFavorite: false },
    { id: 3, name: 'API Testing',         price: 50.778, category: 'QA', description: 'Introduction to API Testing',          startDate: new Date(2026, 10, 10), discount: 0.15, isActive: false, isFavorite: false },
    { id: 4, name: 'Performance Testing', price: 20,     category: 'QA', description: 'Introduction to Performance Testing',  startDate: new Date(2026, 11, 20), discount: 0.1,  isActive: true, isFavorite: false },
  ]);

  getCourses() {
    return this.courses.asReadonly(); // asReadonly => to restrict updating the data
  }

  addCourse(course: Course) {
    this.courses.update((value) => [...value, course]);
  }
}
