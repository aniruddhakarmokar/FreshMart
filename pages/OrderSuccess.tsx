
import React from 'react';
import { Order } from '../types';
import { CheckCircle2, ShoppingBag, MapPin, Phone, User, Clock } from 'lucide-react';

interface OrderSuccessProps {
  order: Order;
  onBackToShop: () => void;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ order, onBackToShop }) => {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 animate-bounce">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Order Confirmed!</h1>
        <p className="text-slate-500">Thank you for shopping with FreshMart.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mb-8">
        <div className="bg-slate-50 p-6 flex items-center justify-between border-b border-slate-100">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
            <p className="text-lg font-mono font-bold text-slate-800">{order.id}</p>
          </div>
          <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            {order.status}
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <User className="w-5 h-5 text-slate-400 mt-1" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Customer</p>
                  <p className="font-semibold text-slate-800">{order.customerName}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-slate-400 mt-1" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Contact</p>
                  <p className="font-semibold text-slate-800">{order.mobile}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-slate-400 mt-1" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Address</p>
                  <p className="font-semibold text-slate-800 leading-snug">{order.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-slate-400 mt-1" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Placed On</p>
                  <p className="font-semibold text-slate-800">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">Ordered Items</h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm py-2 px-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-800">{item.quantity}x</span>
                    <span className="text-slate-600">{item.name} ({item.banglaName})</span>
                  </div>
                  <span className="font-bold text-slate-800">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-100">
              <span className="text-slate-500 font-medium">Payment Method: <span className="text-slate-800 font-bold">{order.paymentMethod}</span></span>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid</p>
                <p className="text-3xl font-extrabold text-green-600">৳{order.totalAmount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl mb-8 flex items-start space-x-4">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Phone className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Expect a Call Soon!</h4>
          <p className="text-sm text-blue-700 leading-relaxed">Our merchant will contact you shortly on your provided mobile number to confirm the delivery window.</p>
        </div>
      </div>

      <button 
        onClick={onBackToShop}
        className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
      >
        <ShoppingBag className="w-5 h-5" />
        <span>Return to Shop</span>
      </button>
    </div>
  );
};

export default OrderSuccess;
