import React from 'react';
import heroBg from '../assets/images/hero_bg.png';
import steakImg from '../assets/images/steak.png';
import pastaImg from '../assets/images/pasta.png';

const Hero = () => {
  return (
    <div className="relative pt-28 pb-20 md:pt-36 lg:h-screen min-h-[800px] flex items-center bg-[#111] overflow-hidden" id="home">
      {/* Decorative Circles */}
      <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-3xl mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-3xl mix-blend-screen pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="flex flex-col items-start text-left fade-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary tracking-[0.2em] uppercase text-xs font-semibold">
              The Finest Dining
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-serif text-white mb-6 leading-[1.1]">
            Experience<br />
            <span className="italic text-primary font-light">Culinary</span><br />
            Excellence
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg font-light mb-10 max-w-md leading-relaxed">
            Immerse yourself in a world of refined tastes and unparalleled elegance. Where every dish is a crafted masterpiece.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto mb-16">
            <button className="btn-primary text-sm uppercase tracking-widest px-8 py-4 w-full sm:w-auto group flex items-center justify-center gap-3 relative overflow-hidden">
              <span className="relative z-10">Our Delicious Menu</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Thumbnails row underneath */}
          <div className="flex flex-col gap-4">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">Signature Dishes</span>
            <div className="flex -space-x-4">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#111] overflow-hidden shadow-lg relative z-30 cursor-pointer hover:-translate-y-2 transition-transform duration-300">
                 <img src={steakImg} alt="Steak" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#111] overflow-hidden shadow-lg relative z-20 cursor-pointer hover:-translate-y-2 transition-transform duration-300">
                 <img src={pastaImg} alt="Pasta" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#111] overflow-hidden shadow-lg relative z-10 cursor-pointer hover:-translate-y-2 transition-transform duration-300">
                 <img src={heroBg} alt="Interior" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#111] bg-[#1A1A1A] flex items-center justify-center text-primary text-xs font-bold shadow-lg relative z-0">
                 +12
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Featured Image */}
        <div className="relative w-full h-[500px] lg:h-[700px] slide-up hidden md:block">
          {/* Decorative Ring behind image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] border border-primary/20 rounded-full border-dashed animate-[spin_40s_linear_infinite_reverse]"></div>
          
          {/* Main Round/Vertical Container */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[90%] lg:w-[70%] lg:h-[95%] rounded-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-primary/20 group cursor-pointer">
             <div className="w-full h-full bg-black/30 absolute inset-0 z-10 group-hover:bg-black/10 transition-colors duration-700"></div>
             <img 
               src={heroBg} 
               alt="Luxury Dining"
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[15s] ease-out" 
             />
             
             {/* Floating badge */}
             <div className="absolute bottom-16 -left-4 lg:-left-12 z-20 glass-panel p-4 md:p-5 rounded-2xl flex items-center gap-4 animate-[slideUp_2s_ease-out_infinite_alternate]">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-serif text-lg font-bold">4.9/5</div>
                  <div className="text-primary text-xs tracking-wider uppercase">Michelin Star</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
