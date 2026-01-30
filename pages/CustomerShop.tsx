
import React from 'react';
import { Product, CartItem } from '../types';
import { Plus, ShoppingCart, Info } from 'lucide-react';

interface CustomerShopProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  cart: CartItem[];
}

const CustomerShop: React.FC<CustomerShopProps> = ({ products, onAddToCart, cart }) => {
  return (
    <div>
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Essential Grocery Essentials</h1>
        <p className="text-slate-500">Fresh items delivered to your doorstep. Cash on Delivery only.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {products.map((product) => {
          const cartItem = cart.find(c => c.id === product.id);
          const isOutOfStock = product.stock <= 0;
          const isLowStock = product.stock > 0 && product.stock < 10;

          return (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {isOutOfStock && (
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-red-600 uppercase tracking-widest">Out of Stock</span>
                  </div>
                )}
                {isLowStock && !isOutOfStock && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-[10px] font-bold shadow-md flex items-center space-x-1">
                      <Info className="w-3 h-3" />
                      <span>Low Stock</span>
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-5">
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-green-600 transition-colors">{product.name}</h3>
                  <p className="text-slate-400 text-sm font-medium">{product.banglaName}</p>
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xl font-extrabold text-slate-900">৳{product.price}</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Per {product.unit}</span>
                  </div>

                  <button
                    disabled={isOutOfStock}
                    onClick={() => onAddToCart(product)}
                    className={`p-3 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isOutOfStock 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                        : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg hover:shadow-green-100'
                    }`}
                  >
                    {cartItem ? (
                      <div className="flex items-center space-x-1">
                        <Plus className="w-5 h-5" />
                        <span className="text-sm font-bold">{cartItem.quantity}</span>
                      </div>
                    ) : (
                      <ShoppingCart className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CustomerShop;
