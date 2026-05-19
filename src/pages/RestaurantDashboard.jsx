import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RestaurantDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hardcoded restaurant ID 1 for demonstration since user model doesn't have an ID
  const RESTAURANT_ID = 1;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`/api/restaurant/${RESTAURANT_ID}/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col font-sans p-6 text-white">
      <nav className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#f7931e] flex items-center justify-center text-white font-bold text-xl">
            F
          </div>
          <span className="font-display font-bold text-2xl">Feast<span className="text-[#ff6b35]">Flow</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-[#ff6b35] font-semibold bg-[#ff6b35]/10 px-3 py-1 rounded-full text-sm border border-[#ff6b35]/20">{user?.name || 'Restaurant Portal'}</span>
          <button onClick={handleLogout} className="px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">Logout</button>
        </div>
      </nav>

      <main className="flex-grow container mx-auto">
        <div className="flex justify-between items-end mb-8">
          <h1 className="text-4xl font-display font-bold">Manage Your Business</h1>
          <button className="px-6 py-2 bg-[#ff6b35] hover:bg-[#e85b25] transition-colors rounded-xl font-bold shadow-lg shadow-[#ff6b35]/20">+ Add Menu Item</button>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 card-glow">
            <p className="text-gray-400 text-sm mb-1">Today's Orders</p>
            <h3 className="text-3xl font-bold">24</h3>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 card-glow">
            <p className="text-gray-400 text-sm mb-1">Revenue</p>
            <h3 className="text-3xl font-bold text-green-400">$845.00</h3>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 card-glow">
            <p className="text-gray-400 text-sm mb-1">Active Menu Items</p>
            <h3 className="text-3xl font-bold">32</h3>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 card-glow">
            <p className="text-gray-400 text-sm mb-1">Rating</p>
            <h3 className="text-3xl font-bold text-yellow-400 flex items-center gap-2">4.8 <span className="text-sm">★</span></h3>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 card-glow min-h-[300px]">
          <h2 className="text-2xl font-bold mb-6 font-display border-b border-white/10 pb-4">Incoming Orders</h2>
          
          {loading ? (
             <div className="flex justify-center py-10">
               <svg className="animate-spin h-8 w-8 text-[#ff6b35]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
             </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">No Active Orders</h3>
              <p className="text-gray-400 max-w-sm mx-auto">When customers place orders from your restaurant, they will appear here in real-time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-[#0a0a0a] border border-white/5 rounded-xl p-5 flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg font-bold">#{order.id} - {order.customer_name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50' : 
                        order.status === 'Accepted' ? 'bg-green-500/20 text-green-500 border border-green-500/50' : 
                        'bg-red-500/20 text-red-500 border border-red-500/50'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="text-gray-400 text-sm mb-2">
                      {order.items.map(item => `${item.quantity}x ${item.item_name}`).join(', ')}
                    </div>
                    <div className="text-[#ff6b35] font-bold">${order.total_price.toFixed(2)}</div>
                  </div>
                  
                  {order.status === 'Pending' && (
                    <div className="flex gap-3">
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Rejected')}
                        className="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50 rounded-lg font-medium transition-colors"
                      >
                        Reject
                      </button>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Accepted')}
                        className="px-4 py-2 bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/50 rounded-lg font-medium transition-colors"
                      >
                        Accept
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
