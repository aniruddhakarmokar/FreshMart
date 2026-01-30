
import React from 'react';
import { Order, OrderStatus } from '../types';
import { ShoppingBag, MapPin, Phone, User, Calendar, ExternalLink, MoreVertical } from 'lucide-react';

interface MerchantOrdersProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

const MerchantOrders: React.FC<MerchantOrdersProps> = ({ orders, onUpdateStatus }) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Order Management</h1>
        <p className="text-slate-500">Review and process customer orders.</p>
      </div>

      <div className="space-y-6">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm text-center">
            <ShoppingBag className="w-16 h-16 text-slate-200 mb-4" />
            <h3 className="text-lg font-bold text-slate-800">No orders yet</h3>
            <p className="text-slate-500">When customers place orders, they will appear here.</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-slate-50 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-slate-100 px-3 py-1.5 rounded-xl font-mono text-sm font-bold text-slate-600">
                    {order.id}
                  </div>
                  <div className="flex items-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {(Object.values(OrderStatus)).map((status) => (
                    <button
                      key={status}
                      onClick={() => onUpdateStatus(order.id, status as OrderStatus)}
                      className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        order.status === status
                          ? status === OrderStatus.ACCEPTED ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' :
                            status === OrderStatus.DELIVERED ? 'bg-green-600 text-white shadow-lg shadow-green-100' :
                            status === OrderStatus.CANCELLED ? 'bg-red-600 text-white shadow-lg shadow-red-100' :
                            'bg-orange-500 text-white shadow-lg shadow-orange-100'
                          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="space-y-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Customer Info</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{order.customerName}</p>
                        <p className="text-xs text-slate-400">Merchant Customer</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{order.mobile}</p>
                        <p className="text-xs text-slate-400">Contact Number</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 leading-snug">{order.address}</p>
                        <p className="text-xs text-slate-400">Delivery Address</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Order Summary</h3>
                  <div className="bg-slate-50 rounded-3xl p-6">
                    <div className="divide-y divide-slate-200/50">
                      {order.items.map((item) => (
                        <div key={item.id} className="py-3 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <span className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-xs font-bold text-slate-700">{item.quantity}</span>
                            <span className="text-sm font-medium text-slate-600">{item.name} ({item.banglaName})</span>
                          </div>
                          <span className="text-sm font-bold text-slate-800">৳{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Grand Total (COD)</div>
                      <div className="text-2xl font-black text-slate-900 tracking-tight">৳{order.totalAmount}</div>
                    </div>
                  </div>
                  
                  {order.note && (
                    <div className="bg-orange-50/50 border border-orange-100 rounded-2xl p-4">
                      <p className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-1">Customer Note</p>
                      <p className="text-sm text-orange-800 italic">"{order.note}"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MerchantOrders;
