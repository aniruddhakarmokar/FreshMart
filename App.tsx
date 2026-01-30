
import React, { useState, useEffect, useCallback } from 'react';
import { User, UserRole, View, Product, CartItem, Order, OrderStatus } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { supabase } from './lib/supabase';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerShop from './pages/CustomerShop';
import CartPage from './pages/CartPage';
import OrderSuccess from './pages/OrderSuccess';
import MerchantDashboard from './pages/MerchantDashboard';
import MerchantInventory from './pages/MerchantInventory';
import MerchantOrders from './pages/MerchantOrders';
import MerchantAnalytics from './pages/MerchantAnalytics';
import MerchantCustomers from './pages/MerchantCustomers';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>('LOGIN');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);

  // Initialize Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const user = {
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata.full_name || 'User',
          role: session.user.user_metadata.role || UserRole.CUSTOMER
        };
        setCurrentUser(user);
        setView(user.role === UserRole.MERCHANT ? 'DASHBOARD' : 'PRODUCTS');
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        const user = {
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata.full_name || 'User',
          role: session.user.user_metadata.role || UserRole.CUSTOMER
        };
        setCurrentUser(user);
        setView(user.role === UserRole.MERCHANT ? 'DASHBOARD' : 'PRODUCTS');
      } else {
        setCurrentUser(null);
        setView('LOGIN');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Data from Supabase
  useEffect(() => {
    if (currentUser) {
      fetchProducts();
      fetchOrders();
    }
  }, [currentUser]);

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*').order('name');
    if (error) {
      console.error('Error fetching products:', error);
      setProducts(INITIAL_PRODUCTS);
    } else if (data && data.length > 0) {
      setProducts(data);
    } else {
      setProducts(INITIAL_PRODUCTS);
    }
  };

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (error) {
      console.error('Error fetching orders:', error);
    } else {
      setOrders(data || []);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCart([]);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        const productRef = products.find(p => p.id === productId);
        const maxStock = productRef ? productRef.stock : 0;
        return { ...item, quantity: Math.max(1, Math.min(newQty, maxStock)) };
      }
      return item;
    }));
  };

  const placeOrder = async (formData: { name: string, mobile: string, address: string, note: string }) => {
    if (!currentUser) return;
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      customerName: formData.name,
      mobile: formData.mobile,
      address: formData.address,
      note: formData.note,
      items: cart,
      totalAmount: total,
      status: OrderStatus.PENDING,
      createdAt: new Date().toISOString(),
      paymentMethod: 'COD',
      user_id: currentUser.id
    };

    const { data, error } = await supabase.from('orders').insert([newOrder]).select();

    if (!error) {
      for (const item of cart) {
        const product = products.find(p => p.id === item.id);
        if (product) {
          await supabase
            .from('products')
            .update({ stock: product.stock - item.quantity })
            .eq('id', item.id);
        }
      }
      
      await fetchProducts();
      await fetchOrders();
      setLastCompletedOrder(data[0]);
      setCart([]);
      setView('ORDER_SUCCESS');
    } else {
      alert('Order placement failed: ' + error.message);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
    if (!error) {
      await fetchOrders();
    }
  };

  const updateProduct = async (updatedProduct: Product) => {
    const { error } = await supabase
      .from('products')
      .update({ price: updatedProduct.price, stock: updatedProduct.stock })
      .eq('id', updatedProduct.id);
    
    if (!error) {
      await fetchProducts();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
          <span className="text-slate-500 font-medium animate-pulse">Loading FreshMart...</span>
        </div>
      </div>
    );
  }

  const renderView = () => {
    if (!currentUser) {
      if (view === 'REGISTER') return <Register onNavigateLogin={() => setView('LOGIN')} />;
      return <Login onNavigateRegister={() => setView('REGISTER')} />;
    }

    if (currentUser.role === UserRole.MERCHANT) {
      return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
          <Sidebar activeView={view} setView={setView} role={UserRole.MERCHANT} onLogout={handleLogout} />
          <main className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
              {view === 'DASHBOARD' && <MerchantDashboard orders={orders} products={products} />}
              {view === 'INVENTORY' && <MerchantInventory products={products} onUpdateProduct={updateProduct} />}
              {view === 'ORDERS' && <MerchantOrders orders={orders} onUpdateStatus={updateOrderStatus} />}
              {view === 'CUSTOMERS' && <MerchantCustomers />}
              {view === 'ANALYTICS' && <MerchantAnalytics orders={orders} products={products} />}
            </div>
          </main>
        </div>
      );
    }

    return (
      <div className="min-h-screen pb-20 bg-slate-50">
        <Navbar cartCount={cart.length} setView={setView} activeView={view} onLogout={handleLogout} />
        <div className="max-w-7xl mx-auto px-4 py-8">
          {view === 'PRODUCTS' && <CustomerShop products={products} onAddToCart={addToCart} cart={cart} />}
          {view === 'CART' && <CartPage cart={cart} onUpdateQuantity={updateCartQuantity} onRemove={removeFromCart} onPlaceOrder={placeOrder} onBackToShop={() => setView('PRODUCTS')} />}
          {view === 'ORDER_SUCCESS' && lastCompletedOrder && <OrderSuccess order={lastCompletedOrder} onBackToShop={() => setView('PRODUCTS')} />}
        </div>
      </div>
    );
  };

  return (
    <div className="text-slate-900">
      {renderView()}
    </div>
  );
};

export default App;
