import { Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to={`/product/${product.id}`} className="card flex flex-col h-full group cursor-pointer">
      <div className="relative h-48 w-full overflow-hidden bg-neutral-border/20">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-brand-navy text-white px-2 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-md">
            {product.badge}
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 text-brand-navy group-hover:text-brand-bright transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 bg-brand-soft/30 px-2 py-1 rounded-md text-brand-navy">
            <Star size={14} className="fill-brand-bright text-brand-bright" />
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-neutral-muted mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
          <button className="bg-brand-bright text-white p-2 rounded-lg hover:bg-brand-navy transition-colors shadow-soft hover:shadow-float active:scale-95">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </Link>
  );
};
