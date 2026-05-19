import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const { cart, totalPrice, clearCart, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Close drawer if open when landing here
  React.useEffect(() => {
    setIsCartOpen(false);
  }, []);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center flex-col text-white">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/customer-dashboard" className="px-6 py-2 bg-[#ff6b35] text-white rounded-full font-bold">Browse Menu</Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Hardcode restaurant ID 1 for now, as items in cart might not have restaurant_id attached
    const payload = {
      restaurant_id: 1,
      customer_name: user?.name || "Guest Customer",
      total_price: totalPrice + 2.99, // adding mock delivery fee
      items: cart.map(item => ({
        item_name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Failed to place order");

      const data = await res.json();
      clearCart();
      navigate(`/order/${data.id}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-white p-6 md:p-12 pb-24">
      <div className="max-w-4xl mx-auto">
        <Link to="/customer-dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Menu
        </Link>
        
        <h1 className="text-4xl font-display font-bold mb-8 border-b border-white/10 pb-4">Secure Checkout</h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-12">
          {/* Order Summary */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6 card-glow mb-6">
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-sm">{item.name}</h3>
                      <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-white/10 pt-4 space-y-2 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>$2.99</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10 text-white font-bold text-lg">
                  <span>Total</span>
                  <span className="text-[#ff6b35]">${(totalPrice + 2.99).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div>
             <h2 className="text-2xl font-bold mb-6">Delivery Details</h2>
             <form onSubmit={handlePlaceOrder} className="bg-[#111] border border-white/10 rounded-2xl p-6 card-glow space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                  <input type="text" readOnly value={user?.name || ''} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Delivery Address</label>
                  <input type="text" required placeholder="123 Main St, Apt 4B" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff6b35] transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-sm text-gray-400 mb-1">Credit Card</label>
                    <input type="text" required placeholder="•••• •••• •••• 4242" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff6b35] transition-colors" />
                   </div>
                   <div>
                    <label className="block text-sm text-gray-400 mb-1">Expiry</label>
                    <input type="text" required placeholder="MM/YY" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff6b35] transition-colors" />
                   </div>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 mt-4 bg-gradient-to-r from-[#ff6b35] to-[#f7931e] hover:from-[#e85b25] hover:to-[#e58210] text-white font-bold rounded-xl shadow-lg shadow-[#ff6b35]/20 flex items-center justify-center disabled:opacity-50 transition-all"
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : (
                    `Place Order - $${(totalPrice + 2.99).toFixed(2)}`
                  )}
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
}
