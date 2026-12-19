export interface CreateCourseDto {
  title: string;
  price: number;
  capacity: number;
  instructorId: number;
  imageUrl?: string | null;
}
