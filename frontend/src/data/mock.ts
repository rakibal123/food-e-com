import type { Product } from '../types';

export const CATEGORIES = [
  { name: 'Burgers', icon: '🍔' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Chicken', icon: '🍗' },
  { name: 'Rice & Meals', icon: '🍛' },
  { name: 'Snacks', icon: '🍟' },
  { name: 'Desserts', icon: '🍰' },
  { name: 'Drinks', icon: '🥤' },
  { name: 'Healthy', icon: '🥗' }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Smash Burger',
    category: 'Burgers',
    description: 'Double beef patty, american cheese, house sauce.',
    price: 9.99,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1594212691516-436f8745eb81?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&w=600&q=80'
    ],
    badge: 'Bestseller',
    popular: true,
    extras: [
      { name: 'Extra Cheese', price: 1.00 },
      { name: 'Extra Sauce', price: 0.50 },
      { name: 'Bacon', price: 1.50 }
    ],
    dietary: []
  },
  {
    id: '2',
    name: 'Crispy Chicken Box',
    category: 'Chicken',
    description: '3 pieces crispy chicken with fries and dip.',
    price: 12.99,
    rating: 4.8,
    reviewCount: 95,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1614398751058-eb2e0bf63e53?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Extra Dip', price: 0.50 },
      { name: 'Large Fries Upgrade', price: 1.50 },
      { name: 'Extra Chicken Piece', price: 2.50 }
    ],
    dietary: ['Halal']
  },
  {
    id: '3',
    name: 'Creamy Alfredo Pasta',
    category: 'Rice & Meals',
    description: 'Penne pasta in rich creamy garlic sauce.',
    price: 14.50,
    rating: 4.7,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621996316585-814c1dcf40b3?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Garlic Bread', price: 2.00 },
      { name: 'Extra Parmesan', price: 1.00 },
      { name: 'Grilled Chicken', price: 3.50 }
    ],
    dietary: ['Vegetarian']
  },
  {
    id: '4',
    name: 'Loaded Chicken Pizza',
    category: 'Pizza',
    description: 'Mozzarella, grilled chicken, bell peppers.',
    price: 18.99,
    rating: 4.9,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Stuffed Crust', price: 3.00 },
      { name: 'Extra Cheese', price: 2.00 },
      { name: 'Jalapenos', price: 1.00 }
    ],
    dietary: ['Halal']
  },
  {
    id: '5',
    name: 'Spicy Beef Rice Bowl',
    category: 'Rice & Meals',
    description: 'Tender beef, jasmine rice, spicy glaze.',
    price: 11.99,
    rating: 4.6,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1634818462211-1a3eb64fbe38?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Fried Egg', price: 1.50 },
      { name: 'Extra Beef', price: 3.00 },
      { name: 'Kimchi', price: 2.00 }
    ],
    dietary: ['Gluten-Free']
  },
  {
    id: '6',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    description: 'Warm chocolate cake with a gooey center.',
    price: 6.99,
    rating: 4.9,
    reviewCount: 315,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Vanilla Ice Cream', price: 1.50 },
      { name: 'Extra Chocolate Syrup', price: 0.50 },
      { name: 'Whipped Cream', price: 0.50 }
    ],
    dietary: ['Vegetarian']
  },
  {
    id: '7',
    name: 'Mango Smoothie',
    category: 'Drinks',
    description: 'Fresh blended mangoes with yogurt.',
    price: 5.50,
    rating: 4.8,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1558280654-7db3dfeb0e76?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1595981267035-7b04d84b52bb?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Protein Powder', price: 1.50 },
      { name: 'Chia Seeds', price: 0.50 },
      { name: 'Extra Mango', price: 1.00 }
    ],
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free']
  },
  {
    id: '8',
    name: 'Crispy Chicken Wrap',
    category: 'Snacks',
    description: 'Crispy tenders, lettuce, mayo in a tortilla.',
    price: 8.99,
    rating: 4.7,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1582169505937-b9992bd01ed9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1662116765993-9e4db9b9fbfa?auto=format&fit=crop&w=600&q=80'
    ],
    popular: true,
    extras: [
      { name: 'Extra Sauce', price: 0.50 },
      { name: 'Add Cheese', price: 1.00 },
      { name: 'Avocado', price: 1.50 }
    ],
    dietary: ['Halal']
  }
];
