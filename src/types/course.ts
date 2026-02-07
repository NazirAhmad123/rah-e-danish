export interface Course {
  _id: string;
  title: string;
  description: string;
  provider: string;
  url: string;
  category: string;
  language: string[];
  isFree: boolean;
  thumbnailUrl: string;
  rating?: number;
}

export interface CourseFilters {
  q: string;
  language: string;
  price: string;
  subject: string;
  provider: string;
}
