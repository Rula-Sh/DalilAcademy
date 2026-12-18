import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../../models/paginated-response.model';
import { CourseDto } from '../../models/course-dto.model';
import { CreateCourseDto } from '../../models/create-course-dto.model';
import { UpdateCourseDto } from '../../models/update-course-dto.model';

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

  createCourse(course: CreateCourseDto) {
    // debugger;
    return this.http.post<CourseDto>(this.baseUrl, course);
  }

  getCourseById(id: number) {
    return this.http.get<CourseDto>(`${this.baseUrl}/${id}`);
  }

  updateCourse(id: number, course: UpdateCourseDto) {
    return this.http.put<void>(`${this.baseUrl}/${id}`, course);
  }

  deleteCourse(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
