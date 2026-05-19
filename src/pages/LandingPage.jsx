import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b35] to-[#f7931e] flex items-center justify-center text-white font-bold text-xl shadow-lg">
            F
          </div>
          <span className="font-display font-bold text-2xl tracking-tight">Feast<span className="text-[#ff6b35]">Flow</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 font-medium text-sm">
          <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How it Works</a>
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
          <a href="#restaurants" className="text-gray-300 hover:text-white transition-colors">Restaurants</a>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login" className="px-5 py-2.5 text-sm font-semibold text-white hover:text-[#ff6b35] transition-colors">
            Login
          </Link>
          <Link to="/register" className="px-6 py-2.5 bg-gradient-to-r from-[#ff6b35] to-[#f7931e] hover:from-[#e85b25] hover:to-[#e58210] text-white text-sm font-bold rounded-full shadow-lg shadow-[#ff6b35]/20 transform hover:-translate-y-0.5 transition-all">
            Sign Up
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#111] border-b border-white/5 py-4 px-6 flex flex-col space-y-4 shadow-xl">
          <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors py-2">How it Works</a>
          <a href="#features" className="text-gray-300 hover:text-white transition-colors py-2">Features</a>
          <Link to="/login" className="w-full text-left py-2 text-white font-semibold inline-block">Login</Link>
          <Link to="/register" className="w-full text-center bg-[#ff6b35] text-white font-bold py-3 rounded-xl mt-2 inline-block">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#ff6b35]/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-[#f7931e]/10 rounded-full blur-[150px]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Fastest Delivery in Town</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Satisfy Your Cravings, <br />
            <span className="gradient-text">In Minutes.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
            Discover the best food & drinks from top local restaurants, delivered straight to your door. Fresh, fast, and always delicious.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2">
              Explore Menu
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-2 pl-6 backdrop-blur-sm">
              <input 
                type="text" 
                placeholder="Enter your delivery address" 
                className="bg-transparent border-none outline-none text-white placeholder-gray-500 w-full text-sm pr-4"
              />
              <button className="p-3 bg-[#ff6b35] rounded-full text-white hover:bg-[#e85b25] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-12 h-12 rounded-full border-2 border-[#0a0a0a]" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-1">Trusted by 10k+ happy customers</p>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block hero-glow rounded-[3rem]">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#ff6b35]/20 to-transparent rounded-[3rem] blur-2xl"></div>
          <img 
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Delicious pizza" 
            className="relative z-10 w-full h-[600px] object-cover rounded-[3rem] border border-white/10 shadow-2xl"
          />
          
          {/* Floating badge */}
          <div className="absolute -left-10 top-20 z-20 bg-[#111]/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style={{animationDuration: '3s'}}>
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🚴</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Delivery time</p>
              <p className="text-lg font-bold text-white">15-25 min</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8 text-[#ff6b35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Lightning Fast Delivery",
      desc: "Our optimized routing ensures your food arrives piping hot in record time."
    },
    {
      icon: (
        <svg className="w-8 h-8 text-[#ff6b35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: "Trusted Restaurants",
      desc: "We partner only with top-rated local establishments for premium quality."
    },
    {
      icon: (
        <svg className="w-8 h-8 text-[#ff6b35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      title: "Endless Options",
      desc: "Filter by cuisine, dietary needs, or delivery time to find your perfect meal."
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#0a0a0a] relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Why Choose <span className="gradient-text">FeastFlow</span>?</h2>
          <p className="text-gray-400 text-lg">We've revolutionized food delivery to bring you a seamless, delicious experience from order to first bite.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="card-glow bg-white/5 border border-white/10 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm">
              <div className="w-16 h-16 bg-[#ff6b35]/10 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 font-display">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/10 mt-auto">
    <div className="container mx-auto px-6 md:px-12">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff6b35] to-[#f7931e] flex items-center justify-center text-white font-bold text-lg">
              F
            </div>
            <span className="font-display font-bold text-xl">Feast<span className="text-[#ff6b35]">Flow</span></span>
          </div>
          <p className="text-gray-400 max-w-sm mb-6">
            Delivering happiness to your door, one meal at a time. The premier food delivery platform for foodies.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            {['Twitter', 'Instagram', 'Facebook'].map((social) => (
              <div key={social} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#ff6b35] hover:text-white transition-colors cursor-pointer text-gray-400 border border-white/10">
                <span className="text-xs">{social[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6">Legal</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6">App</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">iOS App</a></li>
            <li><a href="#" className="hover:text-[#ff6b35] transition-colors">Android App</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} FeastFlow. All rights reserved.</p>
        <p>Designed with <span className="text-red-500">♥</span> for food lovers</p>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
