export interface Product {
  id: string;
  name: string;
  href: string;
  image: string;
  price: number;
  mrp: number; // Maximum Retail Price
  discount?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
  author: string;
}
