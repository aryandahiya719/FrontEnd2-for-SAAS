import React from 'react';
import legacyImg from '../assets/images/hero_bg.png';

const AboutSection = () => {
  return (
    <section id="story" className="py-24 md:py-32 bg-[#151515]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left: Text Content */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary tracking-[0.2em] uppercase text-xs font-semibold">
              Our Story
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-[1.1]">
            A Culinary <span className="italic font-light text-primary">Legacy</span>
          </h2>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 font-light">
            Founded on the belief that dining is an art form, we have spent over two decades perfecting the balance between tradition and innovation. Every ingredient is sourced with absolute intention, and every dish is crafted to evoke emotion.
          </p>
          <p className="text-gray-400 text-base leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0 font-light">
            Our meticulously curated space reflects the same dedication to excellence as our menu, offering a haven for those who seek not just a meal, but a memory.
          </p>
          
          <div className="flex items-center justify-center lg:justify-start gap-8">
            <div className="text-5xl md:text-6xl font-serif text-primary">1999</div>
            <div className="h-16 w-[1px] bg-white/20"></div>
            <div className="text-sm text-gray-400 uppercase tracking-widest leading-loose">
              Established <br />
              <span className="text-white font-medium">Since</span>
            </div>
          </div>
        </div>

        {/* Right: Image Content */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
          <div className="absolute -inset-4 bg-primary/5 border border-primary/20 blur-sm rounded-t-full rounded-b-md z-0 transform -rotate-3"></div>
          
          <div className="relative z-10 rounded-t-full rounded-b-md overflow-hidden bg-[#111] aspect-[3/4] max-h-[600px] w-full max-w-[450px] mx-auto shadow-2xl group border border-white/10">
            <img 
              src={legacyImg} 
              alt="Culinary Legacy" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s] ease-in-out scale-105 group-hover:scale-110"
            />
            {/* Elegant inner border frame */}
            <div className="absolute inset-4 rounded-t-full rounded-b-sm border border-white/20 pointer-events-none"></div>
          </div>
          
          {/* Floating abstract element */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-primary/30 rounded-full mix-blend-screen animate-[spin_30s_linear_infinite] pointer-events-none hidden md:block"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
