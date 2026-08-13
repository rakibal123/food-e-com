import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { MOCK_PRODUCTS } from '../data/mock';
import { ProductCard } from '../components/ui/ProductCard';
import { Heart } from 'lucide-react';

export const Favorites = () => {
  const { favorites } = useStore();
  
  const favoriteProducts = MOCK_PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <div className="container-layout py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">Your Favorites</h1>
        <p className="text-neutral-muted">All the items you've liked, saved in one place.</p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="text-neutral-muted" size={48} />
          </div>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">No favorites yet</h2>
          <p className="text-neutral-muted mb-8">Start exploring our menu and heart your favorite meals.</p>
          <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
