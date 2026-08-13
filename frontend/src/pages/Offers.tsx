import { Link } from 'react-router-dom';
import { Tag, Clock, ArrowRight } from 'lucide-react';

const OFFERS = [
  {
    id: 1,
    title: '50% Off First Order',
    description: 'Welcome to BiteBox! Enjoy a massive discount on your very first premium meal with us.',
    code: 'WELCOME50',
    color: 'bg-brand-navy',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    validUntil: 'Valid for new users only'
  },
  {
    id: 2,
    title: 'Free Delivery Weekend',
    description: 'Order any premium meal over $30 this weekend and we will waive the delivery fee entirely.',
    code: 'FREEDELIVERY',
    color: 'bg-brand-bright',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80',
    validUntil: 'Ends Sunday at 11:59 PM'
  },
  {
    id: 3,
    title: 'Buy 1 Get 1 Free on Pizzas',
    description: 'Double the joy! Order any large pizza and get a second one of equal or lesser value for free.',
    code: 'BOGOPZ',
    color: 'bg-amber-500',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    validUntil: 'Valid on Tuesdays only'
  }
];

export const Offers = () => {
  return (
    <div className="container-layout py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-brand-navy mb-4">Exclusive Offers 🎁</h1>
        <p className="text-neutral-muted">Grab these limited-time deals to save on your favorite premium meals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {OFFERS.map(offer => (
          <div key={offer.id} className="relative rounded-2xl overflow-hidden group shadow-soft hover:shadow-float transition-shadow duration-300">
            <div className="absolute inset-0">
              <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/60 to-transparent"></div>
            </div>
            
            <div className="relative p-8 h-full flex flex-col justify-end min-h-[350px] text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${offer.color}`}>Limited Time</span>
              </div>
              <h2 className="text-3xl font-bold mb-3">{offer.title}</h2>
              <p className="text-neutral-300 mb-6 max-w-md">{offer.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 mt-auto">
                <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 flex items-center gap-3">
                  <Tag size={20} className="text-brand-bright" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-neutral-300 font-bold mb-0.5">Use Code</div>
                    <div className="font-mono font-bold tracking-widest">{offer.code}</div>
                  </div>
                </div>
                
                <Link to="/menu" className="btn bg-white text-brand-navy hover:bg-slate-100 font-bold px-6 py-3 rounded-xl flex items-center gap-2">
                  Order Now <ArrowRight size={18} />
                </Link>
              </div>
              
              <div className="flex items-center gap-2 mt-6 text-xs text-neutral-400 font-medium">
                <Clock size={14} />
                {offer.validUntil}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
