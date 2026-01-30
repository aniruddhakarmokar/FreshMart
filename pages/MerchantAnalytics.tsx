
import React from 'react';
import { Order, Product, OrderStatus } from '../types';
import { TrendingUp, Award, BarChart4, PieChart as PieChartIcon } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area
} from 'recharts';

interface MerchantAnalyticsProps {
  orders: Order[];
  products: Product[];
}

const MerchantAnalytics: React.FC<MerchantAnalyticsProps> = ({ orders, products }) => {
  const completedOrders = orders.filter(o => o.status === OrderStatus.DELIVERED);
  const totalSales = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  // Sales trend data (simulated hourly or daily)
  const salesTrend = [
    { name: 'Mon', sales: 4200 },
    { name: 'Tue', sales: 3800 },
    { name: 'Wed', sales: 5400 },
    { name: 'Thu', sales: 7100 },
    { name: 'Fri', sales: 6300 },
    { name: 'Sat', sales: 9500 },
    { name: 'Sun', sales: 8200 },
  ];

  // Most sold products
  const productPerformance = products.map(p => {
    const units = orders.reduce((sum, o) => {
      const item = o.items.find(i => i.id === p.id);
      return sum + (item ? item.quantity : 0);
    }, 0);
    return { name: p.name, units, revenue: units * p.price };
  }).sort((a, b) => b.units - a.units);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Advanced Analytics</h1>
        <p className="text-slate-500">Deep dive into your shop's performance data.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Area Chart */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-50 p-2 rounded-xl">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Sales Velocity</h2>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrend}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Units Sold Comparison */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="bg-green-50 p-2 rounded-xl">
                <BarChart4 className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Units Per Category</h2>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 600}} width={100} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="units" fill="#10b981" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {productPerformance.map((p, idx) => (
          <div key={p.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${idx === 0 ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-400'}`}>
                {idx + 1}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{p.name}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{p.units} units sold</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-300 uppercase mb-0.5">Revenue</p>
              <p className="font-extrabold text-slate-900">৳{p.revenue}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-black mb-2">Grow Your Business</h3>
            <p className="text-slate-400 max-w-md">Your top seller is <span className="text-white font-bold">{productPerformance[0]?.name}</span>. Consider increasing stock levels for this item to maximize weekend sales velocity.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Success Rate</p>
              <p className="text-4xl font-black text-green-400">98.4%</p>
            </div>
            <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Avg. Ticket</p>
              <p className="text-4xl font-black text-blue-400">৳420</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-green-600/20 blur-[80px] rounded-full"></div>
      </div>
    </div>
  );
};

export default MerchantAnalytics;
