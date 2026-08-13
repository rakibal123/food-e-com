import { Box } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-neutral-border pt-16 pb-8">
      <div className="container-layout">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-brand-navy mb-4">
              <Box className="text-brand-bright" size={28} strokeWidth={2.5} />
              <span className="text-2xl font-bold tracking-tight">BiteBox</span>
            </Link>
            <p className="text-neutral-muted text-sm leading-relaxed mb-6">
              Delivering your favorite meals, snacks, and drinks right to your doorstep. Good food, delivered fresh.
            </p>
            <div className="flex gap-4 text-neutral-muted">
              {/* Removed icons */}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Explore</h4>
            <ul className="flex flex-col gap-3 text-sm text-neutral-muted">
              <li><Link to="/menu" className="hover:text-brand-bright transition-colors">Menu</Link></li>
              <li><Link to="/categories" className="hover:text-brand-bright transition-colors">Categories</Link></li>
              <li><Link to="/offers" className="hover:text-brand-bright transition-colors">Offers</Link></li>
              <li><Link to="/popular" className="hover:text-brand-bright transition-colors">Popular</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-neutral-muted">
              <li><Link to="/about" className="hover:text-brand-bright transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-brand-bright transition-colors">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-brand-bright transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-brand-bright transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Legal</h4>
            <ul className="flex flex-col gap-3 text-sm text-neutral-muted">
              <li><Link to="/terms" className="hover:text-brand-bright transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-bright transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-brand-bright transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-neutral-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-muted">
            © {new Date().getFullYear()} BiteBox. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-neutral-muted font-medium">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
