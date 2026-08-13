import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star } from 'lucide-react';
import { CATEGORIES, MOCK_PRODUCTS } from '../data/mock';
import { ProductCard } from '../components/ui/ProductCard';

export const Home = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      
      {/* Hero Section */}
      <section className="container-layout pt-12 md:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start gap-6">
            <span className="text-sm font-bold tracking-widest text-brand-light uppercase">
              Fresh • Fast • Delicious
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-brand-navy">
              Your favorite food, <br />
              <span className="text-brand-bright">delivered fresh.</span>
            </h1>
            <p className="text-lg text-neutral-muted max-w-lg leading-relaxed">
              Discover delicious meals, snacks, drinks and desserts from your favorite kitchens — delivered right to your door.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Link to="/menu" className="btn btn-primary px-8 py-3.5 text-lg">
                Explore Menu
              </Link>
              <Link to="/offers" className="btn btn-secondary px-8 py-3.5 text-lg">
                View Today's Offers
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-brand-soft rounded-[3rem] transform rotate-3 scale-95 -z-10"></div>
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" 
                alt="Delicious Burger" 
                className="w-full h-auto rounded-[2.5rem] shadow-xl object-cover aspect-[4/3]"
              />
              {/* Floating Cards */}
              <div className="absolute top-8 -left-6 md:-left-12 bg-white px-4 py-3 rounded-xl shadow-float flex items-center gap-3 border border-neutral-border/50 animate-bounce" style={{animationDuration: '3s'}}>
                <div className="bg-brand-soft/50 p-2 rounded-lg text-brand-navy">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-bold text-brand-navy">25 min</div>
                  <div className="text-xs text-neutral-muted font-medium">Average delivery</div>
                </div>
              </div>
              <div className="absolute bottom-12 -right-4 md:-right-8 bg-white px-4 py-3 rounded-xl shadow-float flex items-center gap-3 border border-neutral-border/50">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-500">
                  <Star size={20} className="fill-amber-500" />
                </div>
                <div>
                  <div className="font-bold text-brand-navy">4.9 ★</div>
                  <div className="text-xs text-neutral-muted font-medium">Customer rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="container-layout">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-brand-navy tracking-tight mb-2">What are you craving?</h2>
          <p className="text-neutral-muted text-lg">Find something delicious for every mood.</p>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
          {CATEGORIES.map((category) => (
            <div 
              key={category.name} 
              onClick={() => setActiveCategory(activeCategory === category.name ? null : category.name)}
              className="snap-start flex flex-col items-center gap-3 min-w-[100px] cursor-pointer group"
            >
              <div className={`w-20 h-20 rounded-full bg-white flex items-center justify-center text-3xl shadow-sm transition-all
                ${activeCategory === category.name 
                  ? 'border-2 border-brand-bright ring-4 ring-brand-bright/10 shadow-md' 
                  : 'border border-neutral-border group-hover:shadow-md group-hover:border-brand-light'
                }`}
              >
                {category.icon}
              </div>
              <span className={`font-medium text-sm transition-colors
                ${activeCategory === category.name 
                  ? 'text-brand-bright' 
                  : 'text-neutral-charcoal group-hover:text-brand-navy'
                }`}
              >
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="container-layout bg-slate-50/50 py-12 rounded-3xl">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-brand-navy tracking-tight mb-2">Popular right now 🔥</h2>
            <p className="text-neutral-muted text-lg">Customer favorites you'll want to try.</p>
          </div>
          <Link to="/menu" className="hidden sm:flex items-center gap-2 font-semibold text-brand-bright hover:text-brand-navy transition-colors">
            View all <ArrowRight size={18} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PRODUCTS
            .filter(product => !activeCategory || product.category === activeCategory)
            .slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-8 flex justify-center sm:hidden">
          <Link to="/menu" className="btn btn-secondary w-full">View all products</Link>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="container-layout">
        <div className="bg-brand-navy rounded-3xl overflow-hidden shadow-float relative flex flex-col md:flex-row items-center justify-between">
          <div className="p-10 md:p-16 z-10 text-white w-full md:w-1/2">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold tracking-wider uppercase mb-4 border border-white/10">
              Limited Time
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Hungry? Your first order is on us.
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-md">
              Get 20% OFF your first BiteBox order. Use code <strong className="text-white">WELCOME20</strong> at checkout.
            </p>
            <button className="bg-white text-brand-navy font-bold py-3 px-8 rounded-lg hover:bg-brand-soft transition-colors shadow-lg">
              Claim Offer
            </button>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-auto relative self-stretch">
            <img 
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" 
              alt="Delicious Pizza" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent md:to-transparent"></div>
            
            <div className="absolute top-1/2 right-10 -translate-y-1/2 bg-brand-bright text-white w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-xl border-4 border-white transform rotate-12">
              <span className="text-2xl leading-none">20%</span>
              <span className="text-sm">OFF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Made For Your Mood */}
      <section className="container-layout">
        <h2 className="text-3xl font-bold text-brand-navy tracking-tight mb-8">Made for your mood</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Comfort Food', desc: 'Warm, hearty meals.', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80' },
            { title: 'Healthy Choice', desc: 'Clean, fresh & balanced.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80' },
            { title: 'Family Feast', desc: 'Meals for the whole crew.', img: 'https://images.unsplash.com/photo-1555243896-c709bfa0b564?auto=format&fit=crop&w=400&q=80' },
            { title: 'Late Night Cravings', desc: 'Just what you need.', img: 'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?auto=format&fit=crop&w=400&q=80' },
          ].map((mood, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden h-64 cursor-pointer shadow-soft">
              <img src={mood.img} alt={mood.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                <h3 className="text-xl font-bold mb-1">{mood.title}</h3>
                <p className="text-white/80 text-sm mb-3">{mood.desc}</p>
                <div className="flex items-center gap-1 text-sm font-semibold text-brand-light group-hover:text-white transition-colors">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Today's Deals */}
      <section className="container-layout">
        <h2 className="text-3xl font-bold text-brand-navy tracking-tight mb-8">Today's best deals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Family Feast', tag: 'Combo', discount: '-15%', img: 'https://images.unsplash.com/photo-1555243896-c709bfa0b564?auto=format&fit=crop&w=400&q=80' },
            { title: 'Lunch Combo', tag: 'Daily', discount: 'Free Drink', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80' },
            { title: 'Sweet Finish', tag: 'Dessert', discount: 'Buy 1 Get 1', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80' },
          ].map((deal, idx) => (
            <div key={idx} className="card p-4 flex gap-4 items-center group cursor-pointer hover:border-brand-light">
              <img src={deal.img} alt={deal.title} className="w-24 h-24 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
              <div>
                <span className="text-xs font-bold text-brand-bright uppercase tracking-wider mb-1 block">{deal.tag}</span>
                <h3 className="font-bold text-lg text-brand-navy mb-1">{deal.title}</h3>
                <span className="inline-block bg-green-100 text-green-700 text-sm font-bold px-2 py-0.5 rounded">
                  {deal.discount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
