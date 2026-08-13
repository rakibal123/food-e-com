import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES } from '../data/mock';

export const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('search') || '';
  const [activeTab, setActiveTab] = useState('All');
  
  // Filter States
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      searchParams.set('search', e.target.value);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  const togglePrice = (priceStr: string) => {
    setSelectedPrices(prev => prev.includes(priceStr) ? prev.filter(p => p !== priceStr) : [...prev, priceStr]);
  };

  const toggleDiet = (dietStr: string) => {
    setSelectedDiets(prev => prev.includes(dietStr) ? prev.filter(d => d !== dietStr) : [...prev, dietStr]);
  };

  const clearAllFilters = () => {
    setSelectedPrices([]);
    setSelectedRating(null);
    setSelectedDiets([]);
  };

  // The actual filtering happens right here for maximum reactivity
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    // 1. Search Query & Tab
    const searchStr = query.toLowerCase();
    const matchesTab = activeTab === 'All' || product.category === activeTab;
    const matchesSearch = !searchStr || product.name.toLowerCase().includes(searchStr) || product.description.toLowerCase().includes(searchStr);
    
    // 2. Rating Filter
    const matchesRating = selectedRating === null || product.rating >= selectedRating;

    // 3. Price Range Filter
    let matchesPrice = true;
    if (selectedPrices.length > 0) {
      matchesPrice = selectedPrices.some(priceStr => {
        if (priceStr === 'Under $10') return product.price < 10;
        if (priceStr === '$10 - $20') return product.price >= 10 && product.price <= 20;
        if (priceStr === '$20 - $30') return product.price >= 20 && product.price <= 30;
        if (priceStr === 'Over $30') return product.price > 30;
        return false;
      });
    }

    // 4. Dietary Filter (must include ALL selected diets, or could be ANY. Let's do ANY for broader results)
    let matchesDiet = true;
    if (selectedDiets.length > 0) {
      matchesDiet = selectedDiets.some(diet => product.dietary?.includes(diet));
    }

    return matchesTab && matchesSearch && matchesRating && matchesPrice && matchesDiet;
  });

  return (
    <div className="container-layout py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-neutral-muted mb-6">
        <Link to="/" className="hover:text-brand-navy">Home</Link>
        <span>›</span>
        <span className="text-brand-navy font-medium">Menu</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-brand-navy">Explore our menu</h1>
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            value={query}
            onChange={handleSearchChange}
            placeholder="Search burgers, pizza, desserts..." 
            className="w-full bg-white border border-neutral-border rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-bright focus:border-brand-bright shadow-sm"
          />
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-muted" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide border-b border-neutral-border">
        <button 
          onClick={() => setActiveTab('All')}
          className={`px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === 'All' ? 'border-brand-bright text-brand-bright' : 'border-transparent text-neutral-muted hover:text-brand-navy'}`}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat.name}
            onClick={() => setActiveTab(cat.name)}
            className={`px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === cat.name ? 'border-brand-bright text-brand-bright' : 'border-transparent text-neutral-muted hover:text-brand-navy'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Sidebar / Filters */}
        <div className="w-full lg:w-64 shrink-0 hidden lg:block bg-white p-6 rounded-2xl border border-neutral-border shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-brand-navy flex items-center gap-2">
              <SlidersHorizontal size={18} /> Filters
            </h3>
            <button onClick={clearAllFilters} className="text-xs text-brand-bright font-semibold hover:underline">Clear all</button>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-sm text-brand-navy mb-3">Price range</h4>
            <div className="flex flex-col gap-2">
              {['Under $10', '$10 - $20', '$20 - $30', 'Over $30'].map(price => (
                <label key={price} className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedPrices.includes(price)}
                    onChange={() => togglePrice(price)}
                    className="w-4 h-4 rounded border-neutral-border text-brand-bright focus:ring-brand-bright" 
                  />
                  <span className="text-sm text-neutral-muted">{price}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-sm text-brand-navy mb-3">Rating</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: '4.5 & up', val: 4.5 },
                { label: '4.0 & up', val: 4.0 },
                { label: '3.5 & up', val: 3.5 }
              ].map(rating => (
                <label key={rating.label} className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="rating" 
                    checked={selectedRating === rating.val}
                    onChange={() => setSelectedRating(rating.val)}
                    className="w-4 h-4 text-brand-bright focus:ring-brand-bright" 
                  />
                  <span className="text-sm text-neutral-muted">{rating.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-sm text-brand-navy mb-3">Dietary</h4>
            <div className="flex flex-col gap-2">
              {['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal'].map(diet => (
                <label key={diet} className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedDiets.includes(diet)}
                    onChange={() => toggleDiet(diet)}
                    className="w-4 h-4 rounded border-neutral-border text-brand-bright focus:ring-brand-bright" 
                  />
                  <span className="text-sm text-neutral-muted">{diet}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Product Grid */}
        <div className="flex-1 w-full">
          {/* Mobile Filter Button */}
          <div className="flex lg:hidden justify-between items-center mb-4">
            <span className="text-sm text-neutral-muted font-medium">Showing {filteredProducts.length} results</span>
            <button className="flex items-center gap-2 text-sm font-semibold text-brand-navy bg-white px-4 py-2 rounded-lg border border-neutral-border shadow-sm">
              <SlidersHorizontal size={16} /> Filters <ChevronDown size={16} />
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-brand-navy mb-2">No products found</h2>
              <p className="text-neutral-muted">Try adjusting your filters or search query.</p>
              <button onClick={clearAllFilters} className="mt-6 text-brand-bright font-bold hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
