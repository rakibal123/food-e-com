import { useState } from 'react';
import { ShoppingBag, Search, User, Heart, Box, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

export const Navbar = () => {
  const { cart, favorites } = useStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const favCount = favorites.length;

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-border shadow-sm">
      <div className="container-layout h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-navy rounded-xl flex items-center justify-center text-brand-bright">
            <Box size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight text-brand-navy">Bite<span className="text-brand-bright">Box</span></span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold text-neutral-charcoal hover:text-brand-bright transition-colors">Home</Link>
          <Link to="/menu" className="text-sm font-semibold text-brand-bright">Menu</Link>
          <Link to="/categories" className="text-sm font-semibold text-neutral-charcoal hover:text-brand-bright transition-colors">Categories</Link>
          <Link to="/offers" className="text-sm font-semibold text-neutral-charcoal hover:text-brand-bright transition-colors">Offers</Link>
          <Link to="/about" className="text-sm font-semibold text-neutral-charcoal hover:text-brand-bright transition-colors">About</Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-sm mx-4">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-muted" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand-bright transition-all"
              placeholder="Search for food... (Press Enter)"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-neutral-charcoal mr-2">
            <div className="w-8 h-8 rounded-full bg-brand-soft/30 flex items-center justify-center text-brand-bright">
              <MapPin size={16} />
            </div>
            <span>New York, USA</span>
          </div>

          <Link to="/favorites" className="relative p-2 text-neutral-charcoal hover:text-brand-bright transition-colors">
            <Heart size={22} />
            {favCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-bright text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {favCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2 text-neutral-charcoal hover:text-brand-bright transition-colors">
            <ShoppingBag size={22} />
            {cartItemCount > 0 && (
              <span className="absolute top-1 right-0 w-4 h-4 bg-brand-bright text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>
          <Link to="/account" className="p-2 text-neutral-charcoal hover:text-brand-bright transition-colors">
            <User size={22} />
          </Link>
        </div>
      </div>
    </nav>
  );
};
