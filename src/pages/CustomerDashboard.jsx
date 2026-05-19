import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import RestaurantCard from '../components/RestaurantCard.jsx';

export default function CustomerDashboard() {
  const { user, logout } = useAuth();
  const { totalItems, toggleCart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const mockRestaurants = [
    {
      id: 1,
      name: "Burger Joint",
      category: "American",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      eta: "15-25",
      deliveryFee: "1.99"
    },
    {
      id: 2,
      name: "Sushi Master",
      category: "Japanese",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      eta: "30-45",
      deliveryFee: "3.99"
    },
    {
      id: 3,
      name: "Pizza Heaven",
      category: "Italian",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      eta: "20-35",
      deliveryFee: "0.00"
    },
    {
      id: 4,
      name: "Taco Fiesta",
      category: "Mexican",
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      eta: "10-20",
      deliveryFee: "2.49"
    },
    {
      id: 5,
      name: "Curry House",
      category: "Indian",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      eta: "35-50",
      deliveryFee: "2.99"
    },
    {
      id: 6,
      name: "Green Bowl",
      category: "Healthy",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.4,
      eta: "15-25",
      deliveryFee: "1.49"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col font-sans p-6 text-white pb-20">
      <nav className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#f7931e] flex items-center justify-center text-white font-bold text-xl shadow-lg">
            F
          </div>
          <span className="font-display font-bold text-2xl tracking-tight">Feast<span className="text-[#ff6b35]">Flow</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm mr-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-300">Delivering to <span className="text-white font-bold">New York</span></span>
          </div>
          <span className="text-gray-400 font-medium hidden sm:block">Hi, {user?.name || 'Customer'}</span>
          <button onClick={toggleCart} className="relative w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center cursor-pointer hover:bg-[#ff6b35] hover:border-[#ff6b35] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {totalItems > 0 && <span className="absolute -top-1 -right-1 bg-[#ff6b35] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-[#0a0a0a]">{totalItems}</span>}
          </button>
          <button onClick={handleLogout} className="px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-sm font-bold">Logout</button>
        </div>
      </nav>

      <main className="flex-grow container mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">Browse Local Flavors</h1>
            <p className="text-gray-400 text-lg">Discover the best food near you</p>
          </div>
          
          <div className="hidden md:flex bg-white/5 border border-white/10 rounded-xl p-1">
            <button className="px-4 py-2 bg-[#ff6b35] text-white rounded-lg font-medium text-sm shadow-lg">Delivery</button>
            <button className="px-4 py-2 text-gray-400 hover:text-white rounded-lg font-medium text-sm transition-colors">Pickup</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </main>
    </div>
  );
}
