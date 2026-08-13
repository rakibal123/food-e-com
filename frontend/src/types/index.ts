export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery?: string[];
  badge?: string;
  popular?: boolean;
  extras?: { name: string; price: number }[];
  dietary?: string[];
}
