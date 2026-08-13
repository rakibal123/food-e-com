import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/mock';
import { ChevronRight } from 'lucide-react';

export const Categories = () => {
  return (
    <div className="container-layout py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">All Categories</h1>
        <p className="text-neutral-muted">Explore our wide variety of premium cuisines and cravings.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map(category => (
          <Link 
            to={`/menu`} 
            key={category.name}
            className="group relative h-48 rounded-2xl overflow-hidden flex flex-col items-center justify-center bg-white border border-neutral-border hover:border-brand-bright shadow-sm hover:shadow-float transition-all duration-300"
          >
            <div className="absolute inset-0 bg-brand-soft/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
            <span className="text-lg font-bold text-brand-navy">{category.name}</span>
            
            <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
              <ChevronRight size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
