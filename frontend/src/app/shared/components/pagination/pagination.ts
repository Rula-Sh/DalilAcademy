import { Component, input, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  totalCount = input.required<number>();
  totalPages = input.required<number>();
  currentPage = input.required<number>();
  isFetching = input.required<boolean>();

  prevPage = output<void>();
  onPrevPage() {
    this.prevPage.emit();
  }

  nextPage = output<void>();
  onNextPage() {
    this.nextPage.emit();
  }
}
