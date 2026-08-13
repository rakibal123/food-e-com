const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const MOCK_FOODS = [
  {
    id: 1,
    title: 'Truffle Mushroom Burger',
    restaurant: 'BiteBox Signature',
    price: '$18.50',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    badge: 'Bestseller'
  },
  {
    id: 2,
    title: 'Spicy Salmon Poke',
    restaurant: 'Ocean Fresh',
    price: '$22.00',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Artisan Margherita Pizza',
    restaurant: 'Crust & Co.',
    price: '$24.00',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80',
    badge: '20% OFF'
  },
  {
    id: 4,
    title: 'Wagyu Beef Steak',
    restaurant: 'Prime Cuts',
    price: '$45.00',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80'
  }
];

app.get('/api/foods', (req, res) => {
  res.json(MOCK_FOODS);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
