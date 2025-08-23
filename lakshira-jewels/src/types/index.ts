export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  mrp: number; // Maximum Retail Price
  discount?: number;
  stock: number;
  sku: string;
  collections: string[]; // e.g., ['Bridal', 'Heritage']
  materials: string[]; // e.g., ['Gold-plated', 'Kundan']
  occasion: string[]; // e.g., ['Wedding', 'Festive']
  tags: string[]; // e.g., ['statement', 'traditional']
  specifications: { [key: string]: string }; // For details like weight, size, etc.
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
