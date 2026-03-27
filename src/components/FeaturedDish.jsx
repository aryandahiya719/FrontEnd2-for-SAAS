import React from 'react';
import lambImg from '../assets/images/lamb.png';

const FeaturedDish = () => {
  return (
    <section className="py-24 bg-[#1A1A1A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0"></div>
      <div className="absolute top-0 right-[20%] w-[1px] h-full bg-white/5 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left">
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(193,154,107,0.2)]">
            Chef's Special Recommendation
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-[1.2]">
            Succulent <span className="text-primary italic font-light">Signature</span><br />
            Baked Lamb
          </h2>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-light">
            Slow-roasted for 12 hours infused with crushed rosemary, caramelized garlic, and finished with a rich, glossy golden jus. The meat is so tender it falls apart at the graze of a fork, offering a symphony of earthy, savory perfection.
          </p>
          
          <button className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary hover:shadow-[0_0_20px_rgba(193,154,107,0.4)] transition-all duration-300 uppercase tracking-widest px-8 py-3 text-sm font-semibold rounded group">
            <span className="flex items-center gap-3">
              View Item
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </div>

        {/* Image Content */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center relative">
          {/* Highlight Style Gold Accent Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[450px] md:h-[450px] rounded-full bg-primary/20 blur-3xl rounded-full z-0 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[450px] md:h-[450px] border-[1px] border-primary/40 rounded-full z-0 animate-[spin_30s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[480px] md:h-[480px] border-[1px] border-primary/20 rounded-full border-dashed z-0 animate-[spin_40s_linear_infinite_reverse]"></div>

          <div className="w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-[#111] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10 group cursor-pointer hover:border-primary/50 transition-colors duration-500">
            <img 
              src={lambImg} 
              alt="Signature Baked Lamb" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[10s] ease-out"
            />
          </div>
          
          {/* Floating Price/Highlight element */}
          <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 z-20 bg-[#111] border border-primary/30 rounded-full w-24 h-24 flex items-center justify-center flex-col shadow-xl">
             <span className="text-primary font-bold text-xl">$85</span>
             <span className="text-xs text-gray-400 tracking-widest uppercase">Per Item</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedDish;
