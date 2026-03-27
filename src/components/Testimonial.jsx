import React from 'react';

const Testimonial = ({ quote, author, role }) => {
  // Generate a sophisticated initials-based avatar
  const initials = author.split(' ').map(n => n[0]).join('');

  return (
    <div className="glass-panel p-8 md:p-10 relative flex flex-col items-start text-left group h-full hover:-translate-y-2 transition-transform duration-500 border border-white/5 hover:border-primary/20 bg-[#1A1A1A]/80">
      
      {/* Top Header: Avatar + Info */}
      <div className="flex items-center gap-4 mb-6 w-full relative z-10">
        {/* Abstract Avatar SVG */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/80 to-[#111] flex flex-shrink-0 items-center justify-center border border-primary/30 shadow-lg text-secondary font-serif font-bold text-lg uppercase tracking-wider">
          {initials}
        </div>
        
        <div>
          <h4 className="text-white font-serif text-lg mb-1">{author}</h4>
          <span className="text-primary text-xs uppercase tracking-widest">{role}</span>
        </div>

        {/* Decorative Quote Icon on right */}
        <div className="ml-auto text-primary opacity-20 group-hover:opacity-40 transition-opacity">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
      </div>

      {/* Star Rating */}
      <div className="flex gap-1 mb-6 text-primary relative z-10">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className="w-5 h-5 drop-shadow-[0_0_5px_rgba(193,154,107,0.4)]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      
      {/* Quote */}
      <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed relative z-10 italic">
        "{quote}"
      </p>

      {/* Subtle Background Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"></div>
    </div>
  );
};

export default Testimonial;
