import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { InstructorDto } from '../../models/instructor-dto.model';
import { PaginatedResponse } from '../../models/paginated-response.model';

@Service()
export class InstructorService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Instructors`;

  getAllInstructors(page: number = 1, pageSize: number = 10) {
    return this.http.get<PaginatedResponse<InstructorDto>>(this.baseUrl, {
      params: {
        page: page,
        pageSize: pageSize,
      },
    });
  }
}

