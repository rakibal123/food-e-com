import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Heart, Star, Minus, Plus, ShoppingCart } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { MOCK_PRODUCTS } from '../data/mock';
import { useStore } from '../context/StoreContext';

export const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, addToCart } = useStore();
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('about');
  const [selectedSize, setSelectedSize] = useState('regular');
  const [activeImage, setActiveImage] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const product = MOCK_PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(0);
    setSelectedExtras([]);
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="container-layout py-24 text-center">
        <h1 className="text-3xl font-bold text-brand-navy mb-4">Product Not Found</h1>
        <p className="text-neutral-muted mb-8">The product you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/menu')} className="btn btn-primary">Back to Menu</button>
      </div>
    );
  }

  const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  if (relatedProducts.length < 4) {
    relatedProducts.push(...MOCK_PRODUCTS.filter(p => p.id !== product.id && !relatedProducts.includes(p)).slice(0, 4 - relatedProducts.length));
  }

  const handleAddToCart = () => {
    let finalPrice = product.price;
    if (selectedSize === 'large') finalPrice += product.price * 0.25;
    
    const productExtras = product.extras || [
      { name: 'Extra Cheese', price: 1.00 },
      { name: 'Extra Sauce', price: 0.50 },
      { name: 'Bacon', price: 1.50 }
    ];
    
    selectedExtras.forEach(extraName => {
      const extra = productExtras.find(e => e.name === extraName);
      if (extra) finalPrice += extra.price;
    });

    addToCart({
      productId: product.id,
      quantity,
      size: selectedSize,
      extras: selectedExtras,
      price: finalPrice
    });
    
    // Optional: add a tiny visual feedback here if needed
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const images = product.gallery || [product.image, product.image, product.image, product.image];

  return (
    <div className="container-layout py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-neutral-muted mb-8">
        <Link to="/" className="hover:text-brand-navy">Home</Link>
        <span>›</span>
        <Link to="/menu" className="hover:text-brand-navy">Menu</Link>
        <span>›</span>
        <span className="text-brand-navy font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left: Images */}
        <div className="flex flex-col gap-4">
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-border h-[400px] flex items-center justify-center overflow-hidden group cursor-zoom-in">
            <img 
              src={images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-125 transition-transform duration-500 origin-center"
            />
          </div>
          <div className="flex gap-4">
            {images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(i)}
                className={`w-20 h-20 rounded-xl border ${activeImage === i ? 'border-brand-bright ring-1 ring-brand-bright' : 'border-neutral-border'} bg-white overflow-hidden`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover hover:opacity-80 transition-opacity" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-bold text-brand-navy">{product.name}</h1>
            <button 
              onClick={() => toggleFavorite(product.id)}
              className={`p-2 rounded-full transition-colors ${favorites.includes(product.id) ? 'bg-red-50 text-red-500' : 'hover:bg-slate-100 text-neutral-muted hover:text-red-500'}`}
            >
              <Heart size={24} className={favorites.includes(product.id) ? "fill-current" : ""} />
            </button>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-amber-400">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} className={i <= Math.floor(product.rating) ? "fill-current" : ""} />)}
            </div>
            <span className="font-bold text-sm">{product.rating}</span>
            <span className="text-neutral-muted text-sm">({product.reviewCount} reviews)</span>
          </div>

          <p className="text-neutral-muted mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="text-2xl font-bold text-brand-navy mb-8">${product.price.toFixed(2)}</div>

          <div className="mb-6">
            <h3 className="font-bold text-brand-navy mb-3">Choose your size</h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setSelectedSize('regular')}
                className={`py-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${selectedSize === 'regular' ? 'border-brand-bright bg-brand-soft/20 text-brand-navy' : 'border-neutral-border text-neutral-muted hover:border-slate-300'}`}
              >
                <span className="font-bold text-sm">Regular</span>
                <span className="text-xs">${product.price.toFixed(2)}</span>
              </button>
              <button 
                onClick={() => setSelectedSize('large')}
                className={`py-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${selectedSize === 'large' ? 'border-brand-bright bg-brand-soft/20 text-brand-navy' : 'border-neutral-border text-neutral-muted hover:border-slate-300'}`}
              >
                <span className="font-bold text-sm">Large</span>
                <span className="text-xs">+${(product.price * 0.25).toFixed(2)}</span>
              </button>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between text-sm mb-3">
              <h3 className="font-bold text-brand-navy">Extras</h3>
              <span className="text-neutral-muted">Optional</span>
            </div>
            <div className="flex flex-col gap-3">
              {(product.extras || [
                { name: 'Extra Cheese', price: 1.00 },
                { name: 'Extra Sauce', price: 0.50 },
                { name: 'Bacon', price: 1.50 }
              ]).map(extra => (
                <label key={extra.name} className="flex items-center justify-between p-3 rounded-xl border border-neutral-border hover:border-slate-300 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-neutral-border text-brand-bright focus:ring-brand-bright"
                      checked={selectedExtras.includes(extra.name)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedExtras([...selectedExtras, extra.name]);
                        } else {
                          setSelectedExtras(selectedExtras.filter(n => n !== extra.name));
                        }
                      }}
                    />
                    <span className="text-sm font-medium text-neutral-charcoal">{extra.name}</span>
                  </div>
                  <span className="text-sm text-neutral-muted">+${extra.price.toFixed(2)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-auto">
            <div className="flex items-center border border-neutral-border rounded-lg h-12">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 flex items-center justify-center text-neutral-muted hover:text-brand-navy transition-colors"
              >
                <Minus size={18} />
              </button>
              <span className="w-8 text-center font-bold text-brand-navy">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 flex items-center justify-center text-neutral-muted hover:text-brand-navy transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="flex-1 h-12 bg-brand-navy text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-brand-bright transition-colors shadow-soft"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            
            <button 
              onClick={handleBuyNow}
              className="h-12 px-6 border border-brand-navy text-brand-navy font-bold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-border mb-8">
        <div className="flex gap-8">
          {['About', 'Ingredients', 'Nutrition', `Reviews (${product.reviewCount})`].map((tab) => {
            const isActive = activeTab === tab.toLowerCase().split(' ')[0];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase().split(' ')[0])}
                className={`pb-4 text-sm font-bold border-b-2 transition-colors ${isActive ? 'border-brand-bright text-brand-navy' : 'border-transparent text-neutral-muted hover:text-brand-navy'}`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="mb-16 text-neutral-muted text-sm leading-relaxed max-w-3xl">
        Enjoy our signature {product.name}, crafted with the finest ingredients to satisfy your cravings. {product.description} Perfect for a quick lunch or a satisfying dinner.
      </div>

      {/* You might also like */}
      <div>
        <h2 className="text-xl font-bold text-brand-navy mb-6">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map(related => (
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </div>
    </div>
  );
};
