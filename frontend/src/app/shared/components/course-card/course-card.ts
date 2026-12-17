import { booleanAttribute, Component, computed, inject, input, output } from '@angular/core';
import { CourseDto } from '../../../models/course-dto.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-course-card',
  styleUrl: './course-card.css',
  templateUrl: './course-card.html',
})
export class CourseCard {
  course = input.required<CourseDto>();
  // showPrice = input(true); // true by def if not provided (added in the parent html as: [showPrice]="false")
  showPrice = input(true, {
    transform: booleanAttribute,
  }); // true by def if not provided (added in the parent html as: showPrice="false", which converts "false" to boolean value)
  isFree = computed(() => this.course().price == 0);

  viewDetails = output<number>();
  onViewDetails() {
    this.viewDetails.emit(this.course().id);
  }
}
