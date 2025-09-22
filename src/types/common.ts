export interface Category {
  name: string;
  id: string;
}

export interface Product {
  id: number;
  description: string;
  category: string;

  price: number;
  rating: number;
  stock: number;
  brand: string;
  images: string[];
  reviews: Rating[];
  thumbnail: string;
  title: string;
}

export interface Rating {}

export interface User {
  firstName: string;
  lastName: string;
  avatarImg: string;

  email: string;
}

export interface FetchParams {
  page: number;
  perPage: number;
  search: string;
  categoryList: Category["id"][];
}
