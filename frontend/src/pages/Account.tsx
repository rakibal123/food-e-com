import { useState } from 'react';
import { User, Settings, Package, Heart, CreditCard, LogOut, ChevronRight, Bell, Shield, Wallet } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();
  const { clearCart } = useStore();

  const handleLogout = () => {
    // Simulate logout
    clearCart();
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <>
            <h2 className="text-2xl font-bold text-brand-navy mb-6 pb-4 border-b border-neutral-border">Profile Details</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">First Name</label>
                  <input type="text" defaultValue="John" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Last Name</label>
                  <input type="text" defaultValue="Doe" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-neutral-charcoal">Phone Number</label>
                  <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full h-12 px-4 rounded-xl border border-neutral-border bg-slate-50 focus:ring-2 focus:ring-brand-bright outline-none transition-all" />
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <button type="button" className="h-12 px-8 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-bright transition-colors shadow-soft">
                  Save Changes
                </button>
              </div>
            </form>
          </>
        );
      
      case 'orders':
        return (
          <>
            <h2 className="text-2xl font-bold text-brand-navy mb-6 pb-4 border-b border-neutral-border">Order History</h2>
            <div className="space-y-4">
              {[
                { id: 'BB-4921', date: 'Aug 12, 2026', status: 'Delivered', price: 42.50, items: 3, color: 'text-green-600', bg: 'bg-green-100' },
                { id: 'BB-4890', date: 'Aug 05, 2026', status: 'Delivered', price: 18.99, items: 1, color: 'text-green-600', bg: 'bg-green-100' },
                { id: 'BB-4712', date: 'Jul 28, 2026', status: 'Cancelled', price: 34.00, items: 2, color: 'text-red-600', bg: 'bg-red-100' }
              ].map(order => (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-slate-50 rounded-xl border border-neutral-border hover:border-brand-bright transition-colors">
                  <div className="flex items-center gap-4 mb-4 sm:mb-0">
                    <div className={`w-12 h-12 ${order.bg} ${order.color} rounded-lg flex items-center justify-center font-bold shrink-0`}>
                      <Package size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">Order #{order.id}</h4>
                      <p className="text-xs text-neutral-muted">{order.status} on {order.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                    <div className="text-left sm:text-right">
                      <div className="font-bold text-brand-navy">${order.price.toFixed(2)}</div>
                      <p className="text-xs text-neutral-muted">{order.items} items</p>
                    </div>
                    <button className="text-sm font-semibold text-brand-bright hover:underline flex items-center gap-1">
                      Details <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        );

      case 'payments':
        return (
          <>
            <h2 className="text-2xl font-bold text-brand-navy mb-6 pb-4 border-b border-neutral-border">Payment Methods</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-brand-navy text-white rounded-2xl shadow-soft relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-10 translate-x-10"></div>
                <div className="flex justify-between items-start mb-8">
                  <Wallet size={28} className="text-brand-bright" />
                  <span className="font-mono tracking-widest font-bold">VISA</span>
                </div>
                <div className="font-mono text-lg tracking-widest mb-2">**** **** **** 4242</div>
                <div className="flex justify-between text-xs font-medium text-slate-300">
                  <span>JOHN DOE</span>
                  <span>12/28</span>
                </div>
              </div>
              
              <button className="h-full min-h-[160px] p-6 border-2 border-dashed border-neutral-border rounded-2xl flex flex-col items-center justify-center gap-2 text-neutral-muted hover:text-brand-bright hover:border-brand-bright hover:bg-slate-50 transition-all">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="text-2xl leading-none mb-1">+</span>
                </div>
                <span className="font-medium text-sm">Add New Card</span>
              </button>
            </div>
          </>
        );

      case 'settings':
        return (
          <>
            <h2 className="text-2xl font-bold text-brand-navy mb-6 pb-4 border-b border-neutral-border">Account Settings</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-5 border border-neutral-border rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center shrink-0">
                    <Bell size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm">Email Notifications</h4>
                    <p className="text-xs text-neutral-muted">Receive order updates and promotions via email.</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-bright"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-5 border border-neutral-border rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-50 text-green-500 rounded-lg flex items-center justify-center shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm">Two-Factor Authentication</h4>
                    <p className="text-xs text-neutral-muted">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <button className="px-4 py-2 text-xs font-bold text-brand-navy border border-brand-navy rounded-lg hover:bg-slate-50 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </>
        );
        
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'profile', label: 'Profile Details', icon: User },
    { id: 'orders', label: 'Order History', icon: Package },
    { id: 'payments', label: 'Payment Methods', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="container-layout py-12 min-h-[70vh]">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white border border-neutral-border rounded-2xl p-6 shadow-sm mb-6 text-center">
            <div className="w-20 h-20 bg-brand-navy text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-soft">
              JD
            </div>
            <h2 className="text-xl font-bold text-brand-navy">John Doe</h2>
            <p className="text-sm text-neutral-muted">john.doe@example.com</p>
          </div>
          
          <div className="bg-white border border-neutral-border rounded-2xl overflow-hidden shadow-sm">
            <nav className="flex flex-col">
              {navItems.map(item => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 p-4 text-left font-medium transition-colors border-b border-neutral-border
                    ${activeTab === item.id 
                      ? 'bg-slate-50 text-brand-navy font-bold' 
                      : 'text-neutral-charcoal hover:bg-slate-50'}`}
                >
                  <item.icon size={20} className={activeTab === item.id ? 'text-brand-bright' : 'text-neutral-muted'} />
                  {item.label}
                </button>
              ))}
              
              <Link to="/favorites" className="flex items-center gap-3 p-4 text-left font-medium text-neutral-charcoal hover:bg-slate-50 transition-colors border-b border-neutral-border">
                <Heart size={20} className="text-neutral-muted" />
                Saved Favorites
              </Link>
              
              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 p-4 text-left font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut size={20} />
                Logout
              </button>
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white border border-neutral-border rounded-2xl p-8 shadow-sm transition-all duration-300">
            {renderContent()}
          </div>
        </div>
        
      </div>
    </div>
  );
};
