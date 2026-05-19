import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const { id } = useParams();
  const { addToCart, totalItems, toggleCart } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock Menu Data
  const mockMenus = {
    '1': {
      name: "Burger Joint",
      category: "American",
      headerImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      items: [
        { id: 101, name: "Classic Cheeseburger", description: "100% beef patty with melted cheddar, lettuce, tomato, and house sauce.", price: 12.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80" },
        { id: 102, name: "Truffle Fries", description: "Crispy shoestring fries tossed in truffle oil and parmesan.", price: 6.99, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=300&q=80" },
        { id: 103, name: "Vanilla Milkshake", description: "Hand-spun milkshake made with real vanilla bean ice cream.", price: 5.49, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80" },
      ]
    },
    '2': {
      name: "Sushi Master",
      category: "Japanese",
      headerImage: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      items: [
        { id: 201, name: "Spicy Tuna Roll", description: "Fresh tuna mixed with spicy mayo, wrapped in rice and seaweed.", price: 14.50, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=300&q=80" },
        { id: 202, name: "Dragon Roll", description: "Eel and cucumber topped with sliced avocado and eel sauce.", price: 16.99, image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=300&q=80" },
      ]
    }
  };

  useEffect(() => {
    // Simulate API fetch based on ID
    setTimeout(() => {
      // Default to restaurant 1 if ID not found in mock
      setRestaurant(mockMenus[id] || mockMenus['1']);
      setLoading(false);
    }, 600);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <svg className="animate-spin h-10 w-10 text-[#ff6b35]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans pb-20">
      {/* Header Image */}
      <div className="relative h-[300px] md:h-[400px] w-full">
        <img 
          src={restaurant.headerImage} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
        <div className="absolute top-6 left-6 z-10 flex gap-4 w-[calc(100%-3rem)] justify-between">
          <Link to="/customer-dashboard" className="w-10 h-10 bg-[#0a0a0a]/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-[#ff6b35] transition-colors shadow-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </Link>
          <button onClick={toggleCart} className="h-10 px-4 bg-[#0a0a0a]/50 backdrop-blur-md rounded-full flex items-center gap-2 border border-white/10 hover:bg-[#ff6b35] transition-colors shadow-lg font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {totalItems > 0 && <span className="bg-[#ff6b35] text-white text-xs px-2 py-0.5 rounded-full">{totalItems}</span>}
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 container mx-auto">
          <span className="bg-[#ff6b35] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 inline-block">
            {restaurant.category}
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-bold">{restaurant.name}</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-12">
        <h2 className="text-2xl font-bold mb-8">Menu Items</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {restaurant.items.map((item) => (
            <div key={item.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 card-glow transition-all duration-300 hover:-translate-y-1">
              <div className="w-32 h-32 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
              </div>
              <div className="flex flex-col flex-grow justify-center">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-bold font-display">{item.name}</h3>
                  <span className="text-[#ff6b35] font-bold">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">{item.description}</p>
                <div className="mt-auto">
                  <button 
                    onClick={() => addToCart(item)}
                    className="px-4 py-2 bg-white/10 hover:bg-[#ff6b35] text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
