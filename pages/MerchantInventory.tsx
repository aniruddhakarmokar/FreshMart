
import React, { useState } from 'react';
import { Product } from '../types';
import { Edit2, Package, Search, Plus, X, Check } from 'lucide-react';

interface MerchantInventoryProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
}

const MerchantInventory: React.FC<MerchantInventoryProps> = ({ products, onUpdateProduct }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Product>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setEditValues(product);
  };

  const handleSave = () => {
    if (editingId && editValues.name) {
      onUpdateProduct(editValues as Product);
      setEditingId(null);
    }
  };

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.banglaName.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
          <p className="text-slate-500">Manage your essential stock and pricing.</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => {
          const isEditing = editingId === product.id;
          const isLowStock = product.stock < 10;
          const isOutOfStock = product.stock === 0;

          return (
            <div key={product.id} className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 ${isEditing ? 'border-blue-400 shadow-xl ring-4 ring-blue-50' : 'border-slate-100 shadow-sm'}`}>
              <div className="h-40 relative">
                <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                <div className="absolute top-3 left-3 flex space-x-2">
                  {isOutOfStock ? (
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">Out of Stock</span>
                  ) : isLowStock ? (
                    <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">Low Stock</span>
                  ) : (
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">In Stock</span>
                  )}
                </div>
              </div>

              <div className="p-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Price (৳)</label>
                      <input 
                        type="number"
                        value={editValues.price}
                        onChange={(e) => setEditValues({ ...editValues, price: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Stock Quantity ({product.unit})</label>
                      <input 
                        type="number"
                        value={editValues.stock}
                        onChange={(e) => setEditValues({ ...editValues, stock: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="flex space-x-2 pt-2">
                      <button onClick={handleSave} className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center space-x-2">
                        <Check className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button onClick={() => setEditingId(null)} className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-xl text-sm font-bold flex items-center justify-center space-x-2">
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">{product.name}</h3>
                        <p className="text-slate-400 text-xs font-medium">{product.banglaName}</p>
                      </div>
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-3 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Price</p>
                        <p className="text-lg font-black text-slate-800 tracking-tight">৳{product.price}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Stock</p>
                        <p className={`text-lg font-black tracking-tight ${isLowStock ? 'text-orange-600' : 'text-slate-800'}`}>
                          {product.stock} <span className="text-xs font-medium text-slate-400 uppercase">{product.unit}</span>
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 p-3 rounded-2xl">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-blue-900">Inventory Notice</h4>
            <p className="text-sm text-blue-700">Stock updates instantly affect what customers see. Keep levels healthy to avoid missed sales.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantInventory;
