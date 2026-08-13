import { Link } from 'react-router-dom';
import { ChefHat, Leaf, Clock, Heart } from 'lucide-react';

export const About = () => {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80" 
            alt="BiteBox Kitchen" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/80 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-5xl font-bold mb-6">Redefining Food Delivery</h1>
          <p className="text-xl text-neutral-200 leading-relaxed">
            At BiteBox, we believe that premium quality food shouldn't be confined to a restaurant. We bring the gourmet experience directly to your doorstep.
          </p>
        </div>
      </div>

      <div className="container-layout">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-brand-navy mb-6">Our Story</h2>
            <p className="text-neutral-muted mb-6 leading-relaxed">
              Founded in 2026, BiteBox started with a simple question: Why does delivered food always feel like a compromise? We set out to build a platform that bridges the gap between high-end culinary arts and everyday convenience.
            </p>
            <p className="text-neutral-muted mb-8 leading-relaxed">
              Today, we partner with top-tier chefs and source only the finest, freshest ingredients to create meals that travel perfectly and arrive tasting exactly as the chef intended. No soggy fries. No lukewarm pizzas. Just pure, unadulterated flavor.
            </p>
            <Link to="/menu" className="btn btn-primary px-8">Taste the Difference</Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1581349485608-9469926a8e5e?auto=format&fit=crop&w=400&q=80" alt="Chef preparing food" className="rounded-2xl w-full h-48 object-cover mt-8 shadow-soft" />
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80" alt="Fresh ingredients" className="rounded-2xl w-full h-48 object-cover shadow-soft" />
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-brand-navy mb-4">The BiteBox Promise</h2>
          <p className="text-neutral-muted max-w-2xl mx-auto">We hold ourselves to the highest standards because you deserve nothing less than perfection.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <ChefHat size={32} />, title: 'Expert Chefs', desc: 'Every meal is crafted by culinary professionals with years of high-end restaurant experience.' },
            { icon: <Leaf size={32} />, title: 'Fresh Ingredients', desc: 'We source locally and sustainably, ensuring every bite is packed with natural, vibrant flavor.' },
            { icon: <Clock size={32} />, title: 'Perfect Timing', desc: 'Our advanced logistics ensure your food arrives at the exact right temperature, every single time.' },
            { icon: <Heart size={32} />, title: 'Made with Love', desc: 'From preparation to packaging, we obsess over the details so you can simply enjoy the moment.' }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-neutral-border text-center hover:shadow-float transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto bg-brand-soft/30 text-brand-bright rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="font-bold text-brand-navy mb-3 text-lg">{feature.title}</h3>
              <p className="text-sm text-neutral-muted leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
