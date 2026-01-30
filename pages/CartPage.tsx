
import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onPlaceOrder: (formData: { name: string, mobile: string, address: string, note: string }) => void;
  onBackToShop: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdateQuantity, onRemove, onPlaceOrder, onBackToShop }) => {
  const [formData, setFormData] = useState({ name: '', mobile: '', address: '', note: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      onPlaceOrder(formData);
      setIsSubmitting(false);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
        <div className="bg-slate-50 p-6 rounded-full mb-6">
          <ShoppingBag className="w-16 h-16 text-slate-300" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">Add some fresh groceries to your cart!</p>
        <button 
          onClick={onBackToShop}
          className="flex items-center space-x-2 bg-green-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-100"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Shop</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Your Cart</h2>
            <span className="text-sm font-medium text-slate-500">{cart.length} items</span>
          </div>

          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-50 hover:bg-slate-50 transition-colors">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-sm text-slate-400">৳{item.price} / {item.unit}</p>
                </div>
                <div className="flex items-center space-x-3 bg-white border border-slate-100 rounded-xl p-1 shadow-sm">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-800"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-bold text-slate-800">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-800"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-right min-w-[80px]">
                  <p className="font-bold text-slate-800">৳{item.price * item.quantity}</p>
                </div>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={onBackToShop}
          className="flex items-center space-x-2 text-slate-500 font-medium hover:text-green-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm sticky top-24">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Delivery Details</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: John Doe"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">Mobile Number</label>
              <input 
                required
                type="tel" 
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                placeholder="Ex: 01700-000000"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">Address</label>
              <textarea 
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Apartment, Street, Area..."
                rows={3}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-none"
              />
            </div>
            
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex justify-between items-center text-slate-500 text-sm">
                <span>Subtotal</span>
                <span>৳{total}</span>
              </div>
              <div className="flex justify-between items-center text-slate-500 text-sm">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-bold uppercase text-[10px]">Free</span>
              </div>
              <div className="flex justify-between items-center text-slate-900 font-bold text-lg pt-2">
                <span>Total Amount</span>
                <span>৳{total}</span>
              </div>
            </div>

            <div className="bg-orange-50 rounded-2xl p-4 flex items-start space-x-3 border border-orange-100">
              <CreditCard className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-orange-800 mb-1">Cash on Delivery (COD)</p>
                <p className="text-[10px] text-orange-600 leading-tight">Pay cash to our delivery agent when your order arrives at your door.</p>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 ${
                isSubmitting 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 shadow-green-100'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                'Place Order (COD)'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
