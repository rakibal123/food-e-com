import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Clock } from 'lucide-react';

export const Success = () => {
  return (
    <div className="container-layout py-24 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-xl w-full bg-white rounded-3xl p-10 md:p-14 border border-neutral-border shadow-soft text-center relative overflow-hidden">
        {/* Confetti decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-bright via-brand-navy to-brand-bright"></div>
        
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-[bounce_1s_ease-in-out]">
          <CheckCircle2 size={50} />
        </div>
        
        <h1 className="text-4xl font-black text-brand-navy mb-4">Order Confirmed!</h1>
        <p className="text-lg text-neutral-muted mb-8 leading-relaxed">
          Thank you for choosing BiteBox! Your payment was successful and our chefs are already preparing your premium meal.
        </p>

        <div className="bg-slate-50 rounded-2xl p-6 mb-10 text-left border border-neutral-border space-y-4">
          <div className="flex items-center gap-3 text-neutral-charcoal">
            <Clock className="text-brand-bright" size={20} />
            <span className="font-medium">Estimated delivery: <strong>30-45 mins</strong></span>
          </div>
          <div className="flex items-center gap-3 text-neutral-charcoal">
            <MapPin className="text-brand-bright" size={20} />
            <span className="font-medium">Delivering to your registered address</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/menu" className="btn btn-primary sm:w-auto w-full text-center">
            Order More
          </Link>
          <Link to="/" className="h-12 px-8 flex items-center justify-center rounded-xl border border-neutral-border font-bold text-neutral-charcoal hover:bg-slate-50 transition-colors sm:w-auto w-full">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};
