import React, { createContext, useContext, useState, useEffect } from 'react';

export type CartItem = {
  id: string; // unique id for the cart item
  productId: string;
  quantity: number;
  size: string;
  extras: string[];
  price: number; // total price for this item (including size/extras per unit)
};

interface StoreContextType {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const savedFavs = localStorage.getItem('bitebox_favs');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    
    const savedCart = localStorage.getItem('bitebox_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (initialized) {
      localStorage.setItem('bitebox_favs', JSON.stringify(favorites));
    }
  }, [favorites, initialized]);

  useEffect(() => {
    if (initialized) {
      localStorage.setItem('bitebox_cart', JSON.stringify(cart));
    }
  }, [cart, initialized]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    const newItem = { ...item, id: Math.random().toString(36).substring(2, 9) };
    setCart(prev => [...prev, newItem]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <StoreContext.Provider value={{ favorites, toggleFavorite, cart, addToCart, removeFromCart, updateCartQuantity, clearCart }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
