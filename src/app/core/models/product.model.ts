import { Availability, AverageWeight, ProductStatus, Season } from '../enums';
export interface Image {
  ariaLabel: string;
  src: string;
}

export interface Recipe {
  title: string;
  summary: string;
}

export interface Product {
  id: string;
  images: Image[];
  title: string;
  subTitle?: string;
  summary: string;
  description?: string[];
  averageWeight: AverageWeight;
  season: Season;
  preparations?: string[];
  price: number;
  availability: Availability;
  status: ProductStatus;
  recipes?: Recipe[];
}
