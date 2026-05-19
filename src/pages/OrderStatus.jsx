import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderStatus() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Poll for order status every 3 seconds
  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 3000);
    return () => clearInterval(interval);
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/orders/${id}`);
      if (res.ok) {
        const data = await res.json();
        setOrder(data);
      }
    } catch (err) {
      console.error("Error fetching order:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <svg className="animate-spin h-10 w-10 text-[#ff6b35]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center flex-col text-white">
        <h2 className="text-2xl font-bold mb-4">Order Not Found</h2>
        <Link to="/customer-dashboard" className="text-[#ff6b35] hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  // Determine progress step based on status
  const statuses = ["Pending", "Accepted", "Preparing", "Delivering", "Delivered"];
  const currentStepIndex = statuses.indexOf(order.status) !== -1 ? statuses.indexOf(order.status) : 0;
  
  // Maps API status to UI friendly text
  const displaySteps = ["Order Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];
  
  // Calculate ETA (mock calculation)
  const calculateETA = () => {
    if (order.status === 'Delivered' || order.status === 'Rejected') return 'Completed';
    const mins = 35 - (currentStepIndex * 8); // Fake math for UI
    return `${Math.max(mins, 2)} - ${Math.max(mins + 10, 12)} mins`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-white p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <Link to="/customer-dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Dashboard
        </Link>

        {order.status === 'Rejected' ? (
          <div className="bg-red-500/10 border border-red-500/50 rounded-2xl p-8 text-center card-glow">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">Order Canceled</h1>
            <p className="text-red-400">Unfortunately, the restaurant was unable to accept your order at this time.</p>
          </div>
        ) : (
          <div className="bg-[#111] border border-white/5 rounded-[2rem] p-8 md:p-10 card-glow shadow-2xl relative overflow-hidden">
            {/* Glowing orb background effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff6b35]/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 relative z-10">
              <div>
                <p className="text-[#ff6b35] font-bold text-sm tracking-widest uppercase mb-1">Order #{order.id}</p>
                <h1 className="text-4xl md:text-5xl font-display font-bold">{order.status === 'Delivered' ? 'Enjoy your food!' : 'Arriving Soon'}</h1>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-gray-400 text-sm mb-1">Estimated Delivery</p>
                <p className="text-3xl font-bold">{calculateETA()}</p>
              </div>
            </div>

            {/* Progress Bar UI */}
            <div className="relative mb-16 z-10">
              {/* Line background */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full"></div>
              {/* Active Line */}
              <div 
                className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-[#ff6b35] to-[#f7931e] -translate-y-1/2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${(currentStepIndex / (displaySteps.length - 1)) * 100}%` }}
              ></div>
              
              {/* Nodes */}
              <div className="relative flex justify-between">
                {displaySteps.map((step, index) => (
                  <div key={step} className="flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 z-10 ${
                      index <= currentStepIndex 
                        ? 'bg-[#ff6b35] shadow-[0_0_15px_rgba(255,107,53,0.5)]' 
                        : 'bg-[#1a1a1a] border-2 border-white/20'
                    }`}>
                      {index <= currentStepIndex && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className={`text-xs font-bold mt-3 absolute top-8 text-center transition-colors duration-300 w-24 -ml-9 ${
                      index <= currentStepIndex ? 'text-white' : 'text-gray-500'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 z-10 relative">
              <h3 className="font-bold text-lg mb-4 border-b border-white/10 pb-3">Order Details</h3>
              <div className="space-y-4 mb-6">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-gray-300">
                    <div className="flex items-center gap-3">
                      <span className="bg-white/10 px-2 py-0.5 rounded text-sm font-bold text-white">{item.quantity}x</span>
                      <span>{item.item_name}</span>
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/10 text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-[#ff6b35]">${order.total_price.toFixed(2)}</span>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
