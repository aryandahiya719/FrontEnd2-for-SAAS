import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'bg-[#151515]/90 backdrop-blur-lg border-b border-white/5 py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold text-white tracking-[0.2em] uppercase cursor-pointer transition-opacity hover:opacity-80">
          Gourmet Retreat
        </div>
        
        <nav className="hidden md:flex space-x-10 text-xs uppercase tracking-[0.2em] font-light">
          {['Home', 'Reservations', 'Gallery', 'Offers'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-gray-300 hover:text-white transition-colors duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
        
        {/* Minimal Luxury Hamburger Icon */}
        <button className="flex flex-col space-y-2 focus:outline-none group z-50 cursor-pointer p-2">
          <span className="block w-6 h-[1px] bg-white transition-all duration-300 group-hover:w-8 group-hover:bg-primary"></span>
          <span className="block w-8 h-[1px] bg-white transition-all duration-300 group-hover:bg-primary"></span>
          <span className="block w-4 h-[1px] bg-white transition-all duration-300 group-hover:w-8 group-hover:bg-primary ml-auto group-hover:ml-0"></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
