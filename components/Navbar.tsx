
import React from 'react';
import { ShoppingCart, LogOut, Store } from 'lucide-react';
import { View } from '../types';

interface NavbarProps {
  cartCount: number;
  setView: (view: View) => void;
  activeView: View;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, setView, activeView, onLogout }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => setView('PRODUCTS')}
        >
          <div className="bg-green-600 p-1.5 rounded-lg">
            <Store className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">FreshMart</span>
        </div>

        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setView('PRODUCTS')}
            className={`text-sm font-medium transition-colors ${activeView === 'PRODUCTS' ? 'text-green-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Shop
          </button>
          
          <div className="relative cursor-pointer" onClick={() => setView('CART')}>
            <ShoppingCart className={`w-6 h-6 ${activeView === 'CART' ? 'text-green-600' : 'text-slate-500 hover:text-slate-800'}`} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </div>

          <button 
            onClick={onLogout}
            className="flex items-center space-x-1 text-sm font-medium text-slate-500 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
