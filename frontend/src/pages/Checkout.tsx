import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CreditCard, MapPin, Truck, ShieldCheck } from 'lucide-react';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const delivery = subtotal > 30 ? 0 : 5.99;
  const total = subtotal + delivery;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/success');
    }, 1500);
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container-layout py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-navy mb-2">Checkout</h1>
        <p className="text-neutral-muted">Complete your order securely.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Delivery Info */}
            <div className="bg-white p-8 rounded-2xl border border-neutral-border shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-border">
                <MapPin className="text-brand-bright" size={24} />
                <h2 className="text-xl font-bold text-brand-navy">Delivery Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">First Name</label>
                  <input required type="text" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Last Name</label>
                  <input required type="text" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="Doe" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Street Address</label>
                  <input required type="text" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="123 Premium Ave, Apt 4B" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">City</label>
                  <input required type="text" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="New York" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Phone Number</label>
                  <input required type="tel" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white p-8 rounded-2xl border border-neutral-border shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-border">
                <div className="flex items-center gap-3">
                  <CreditCard className="text-brand-bright" size={24} />
                  <h2 className="text-xl font-bold text-brand-navy">Payment Method</h2>
                </div>
                <ShieldCheck className="text-green-500" size={24} />
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Card Number</label>
                  <input required type="text" maxLength={19} className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="0000 0000 0000 0000" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-charcoal">Expiry Date</label>
                    <input required type="text" maxLength={5} className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-charcoal">CVC</label>
                    <input required type="text" maxLength={4} className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="123" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Name on Card</label>
                  <input required type="text" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" placeholder="JOHN DOE" />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isProcessing}
              className={`w-full h-14 font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-soft text-lg
                ${isProcessing ? 'bg-brand-soft text-brand-navy cursor-not-allowed' : 'bg-brand-navy text-white hover:bg-brand-bright'}`}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                `Pay $${total.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-50 rounded-2xl p-8 border border-neutral-border sticky top-28">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-start text-sm">
                  <div>
                    <span className="font-bold text-brand-navy">{item.quantity}x</span>{' '}
                    <span className="text-neutral-charcoal">Item {item.productId.slice(0, 4)}...</span>
                  </div>
                  <span className="font-medium text-neutral-charcoal">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-6 border-b border-t border-neutral-border py-6">
              <div className="flex justify-between text-neutral-muted">
                <span>Subtotal</span>
                <span className="text-brand-navy font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-muted">
                <span>Delivery</span>
                {delivery === 0 ? (
                  <span className="text-green-600 font-medium">Free</span>
                ) : (
                  <span className="text-brand-navy font-medium">${delivery.toFixed(2)}</span>
                )}
              </div>
            </div>
            
            <div className="flex justify-between items-end mb-6">
              <span className="font-bold text-brand-navy text-lg">Total</span>
              <span className="text-3xl font-black text-brand-navy">${total.toFixed(2)}</span>
            </div>

            <div className="bg-brand-soft/20 p-4 rounded-xl flex items-start gap-3">
              <Truck className="text-brand-bright shrink-0" size={20} />
              <p className="text-xs text-brand-navy font-medium leading-relaxed">
                Your food will be prepared fresh and delivered in approximately 30-45 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
