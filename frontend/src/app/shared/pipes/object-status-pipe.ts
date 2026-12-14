import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../../core/services/course-service';

@Pipe({
  name: 'objectStatus',
  pure: false, // true by def, Use an impure pipe (pure: false) when the output depends on changes that Angular's default change detection cannot see through the input reference alone. Like objects.
})
export class ObjectStatusPipe implements PipeTransform {
  transform(value: Course): string {
    // console.log('Status Pipe Executed'); // if it was pure, the pipe will be called once if a value changed, if it was not pure, the pipe will be called everywehere its used when one value changes
    return value.isActive ? 'Active' : 'InActive';
  }
}
