import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navbar/Navbar';
import { Footer } from './components/footer/Footer';
import { Home } from './pages/Home';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Menu } from './pages/Menu';
import { Categories } from './pages/Categories';
import { Offers } from './pages/Offers';
import { About } from './pages/About';
import { Favorites } from './pages/Favorites';
import { Checkout } from './pages/Checkout';
import { Success } from './pages/Success';
import { Account } from './pages/Account';

// Placeholder components for other routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="container-layout py-24 min-h-[60vh] flex flex-col items-center justify-center">
    <h1 className="text-4xl font-bold text-brand-navy mb-4">{title}</h1>
    <p className="text-neutral-muted">This page is under construction.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/about" element={<About />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/account" element={<Account />} />
            <Route path="*" element={<Placeholder title="404 - Not Found" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
