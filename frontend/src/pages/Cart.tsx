import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MOCK_PRODUCTS } from '../data/mock';

export const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const delivery = subtotal > 30 ? 0 : 5.99;
  const total = subtotal + delivery;
  const progressToFree = Math.min(100, (subtotal / 30) * 100);

  if (cart.length === 0) {
    return (
      <div className="container-layout py-24 text-center">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingCart className="text-neutral-muted" size={48} />
        </div>
        <h1 className="text-3xl font-bold text-brand-navy mb-4">Your cart is empty</h1>
        <p className="text-neutral-muted mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/menu" className="btn btn-primary">Start Exploring</Link>
      </div>
    );
  }

  return (
    <div className="container-layout py-8">
      <h1 className="text-3xl font-bold text-brand-navy mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Items */}
        <div className="lg:col-span-2">
          {/* Delivery progress */}
          <div className="bg-brand-soft/20 rounded-2xl p-6 mb-8 border border-brand-bright/20">
            <h3 className="font-bold text-brand-navy mb-2">
              {progressToFree === 100 ? (
                <span className="text-green-600">You've unlocked free delivery! 🎉</span>
              ) : (
                <span>Add ${(30 - subtotal).toFixed(2)} more to unlock free delivery</span>
              )}
            </h3>
            <div className="w-full h-2 bg-white rounded-full overflow-hidden">
              <div 
                className="h-full bg-brand-bright transition-all duration-500 ease-out"
                style={{ width: `${progressToFree}%` }}
              ></div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {cart.map((item) => {
              const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
              if (!product) return null;
              
              return (
                <div key={item.id} className="flex gap-6 p-6 rounded-2xl border border-neutral-border bg-white shadow-sm">
                  <div className="w-24 h-24 bg-neutral-50 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-brand-navy text-lg">{product.name}</h3>
                        <p className="text-sm text-neutral-muted mb-1">Size: {item.size}</p>
                        {item.extras.length > 0 && (
                          <p className="text-xs text-neutral-muted">Extras: {item.extras.join(', ')}</p>
                        )}
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-neutral-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="font-bold text-brand-navy">${item.price.toFixed(2)}</div>
                      
                      <div className="flex items-center border border-neutral-border rounded-lg h-9">
                        <button 
                          onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 flex items-center justify-center text-neutral-muted hover:text-brand-navy transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center font-bold text-sm text-brand-navy">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-8 flex items-center justify-center text-neutral-muted hover:text-brand-navy transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-50 rounded-2xl p-8 border border-neutral-border sticky top-28">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 border-b border-neutral-border pb-6">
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
            
            <div className="flex justify-between items-end mb-8">
              <span className="font-bold text-brand-navy text-lg">Total</span>
              <span className="text-3xl font-black text-brand-navy">${total.toFixed(2)}</span>
            </div>
            
            <Link 
              to="/checkout"
              className="w-full h-14 bg-brand-navy text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-brand-bright transition-colors shadow-soft"
            >
              Proceed to Checkout
              <ArrowRight size={20} />
            </Link>
            <p className="text-xs text-center text-neutral-muted mt-4">
              Secure checkout provided by Stripe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
