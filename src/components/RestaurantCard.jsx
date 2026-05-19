import React from 'react';
import { Link } from 'react-router-dom';

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="bg-[#111] border border-white/5 rounded-[2rem] overflow-hidden card-glow transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-[#0a0a0a]/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold border border-white/10">
          {restaurant.category}
        </div>
        <div className="absolute top-4 right-4 bg-white text-black px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
          <span className="text-yellow-500">★</span> {restaurant.rating}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-display font-bold text-white group-hover:text-[#ff6b35] transition-colors">{restaurant.name}</h3>
        </div>
        
        <div className="flex items-center gap-4 text-gray-400 text-sm mb-6 mt-auto">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#ff6b35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {restaurant.eta} min
          </div>
          <div className="flex items-center gap-1.5">
             <svg className="w-4 h-4 text-[#ff6b35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            ${restaurant.deliveryFee} delivery
          </div>
        </div>

        <Link 
          to={`/restaurant/${restaurant.id}`} 
          className="w-full py-3 bg-white/5 hover:bg-[#ff6b35] border border-white/10 hover:border-[#ff6b35] text-white font-bold rounded-xl transition-all duration-300 flex justify-center items-center group-hover:shadow-[0_0_20px_rgba(255,107,53,0.3)]"
        >
          View Menu
        </Link>
      </div>
    </div>
  );
}
