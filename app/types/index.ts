export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}
