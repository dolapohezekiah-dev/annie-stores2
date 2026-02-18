
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import { ProductCard } from './components/ProductCard';
import { AIShoppingAssistant } from './components/AIShoppingAssistant';

// --- Page Components ---

const Home: React.FC<{ onAddToCart: (p: Product) => void }> = ({ onAddToCart }) => {
  return (
    <div className="space-y-6 pb-20">
      {/* Banner */}
      <div className="px-4 pt-4">
        <div className="relative h-40 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl overflow-hidden flex items-center p-6 text-white">
          <div className="z-10">
            <h2 className="text-3xl font-extrabold mb-1">ANNIE SUMMER SALE</h2>
            <p className="text-sm opacity-90">Up to 70% off on all sneakers</p>
            <button className="mt-4 bg-white text-orange-600 px-6 py-2 rounded-full font-bold text-sm">Shop Now</button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-30 transform translate-x-1/4 translate-y-1/4">
            <span className="text-[120px]">👟</span>
          </div>
        </div>
      </div>

      {/* Quick Categories */}
      <div className="flex gap-4 overflow-x-auto px-4 hide-scrollbar">
        {CATEGORIES.slice(1).map((cat) => (
          <div key={cat.name} className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm border border-gray-100">
              {cat.icon}
            </div>
            <span className="text-[11px] font-medium text-gray-600">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* Featured Grid */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Featured Deals</h3>
          <span className="text-orange-600 text-sm font-medium">See all</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onClick={() => onAddToCart(product)} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Explore: React.FC<{ onAddToCart: (p: Product) => void }> = ({ onAddToCart }) => {
  const [activeTab, setActiveTab] = useState('All');
  
  const filteredProducts = useMemo(() => {
    if (activeTab === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeTab);
  }, [activeTab]);

  return (
    <div className="pb-24">
      {/* Sticky Top Header for Explore */}
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100 pt-2 shadow-sm">
        <div className="px-4 flex items-center gap-3 pb-2 overflow-x-auto hide-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveTab(cat.name)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === cat.name 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {/* Temu-style endless-like grid */}
        {filteredProducts.map((p, i) => (
          <ProductCard key={`${p.id}-${i}`} product={p} onClick={() => onAddToCart(p)} />
        ))}
        {/* Duplicate items to simulate a long explore page */}
        {filteredProducts.map((p, i) => (
          <ProductCard key={`${p.id}-extra-${i}`} product={p} onClick={() => onAddToCart(p)} />
        ))}
      </div>
    </div>
  );
};

const Cart: React.FC<{ items: CartItem[]; onRemove: (id: string) => void }> = ({ items, onRemove }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Shopping Bag ({items.length})</h2>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🛍️</span>
          <p className="text-gray-500 mb-6">Your cart is empty!</p>
          <Link to="/" className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="bg-white p-4 rounded-xl flex gap-4 shadow-sm border border-gray-100">
              <img src={item.image} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-grow">
                <div className="flex justify-between">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs text-gray-400 mb-2">Size: 38 (Default)</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-orange-600">${item.price}</span>
                  <div className="flex items-center gap-3 border rounded-lg px-2 py-1">
                    <button className="text-gray-400">-</button>
                    <span className="text-sm font-bold">{item.quantity}</span>
                    <button className="text-orange-600">+</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-green-600 font-medium">FREE</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-orange-600">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-orange-600 text-white py-4 rounded-full font-bold text-lg mt-4 shadow-lg shadow-orange-200 hover:bg-orange-700 transition-colors">
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Layout Wrapper ---

const Layout: React.FC<{ children: React.ReactNode; cartCount: number }> = ({ children, cartCount }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-black text-orange-600 tracking-tighter">ANNIE STORES</Link>
        <div className="flex-grow max-w-md mx-6 hidden md:block">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search sneakers, heels, boots..." 
              className="w-full bg-gray-100 border-none rounded-full py-2 px-10 text-sm focus:ring-2 focus:ring-orange-500"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-600 hover:text-orange-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Bottom Mobile Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around py-2 px-2 z-50">
        <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-orange-600' : 'text-gray-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/explore" className={`flex flex-col items-center gap-1 ${location.pathname === '/explore' ? 'text-orange-600' : 'text-gray-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <span className="text-[10px] font-bold">Explore</span>
        </Link>
        <Link to="/cart" className={`flex flex-col items-center gap-1 ${location.pathname === '/cart' ? 'text-orange-600' : 'text-gray-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span className="text-[10px] font-bold">Cart</span>
        </Link>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px] font-bold">You</span>
        </button>
      </div>

      <AIShoppingAssistant />
    </div>
  );
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1, selectedSize: '38' }];
    });
    // Visual feedback could go here (e.g., toast)
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Layout cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)}>
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/explore" element={<Explore onAddToCart={addToCart} />} />
          <Route path="/cart" element={<Cart items={cartItems} onRemove={removeFromCart} />} />
        </Routes>
      </Layout>
    </Router>
  );
}
