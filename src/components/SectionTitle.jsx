import React from 'react';

const SectionTitle = ({ title, subtitle, alignment = 'center' }) => {
  return (
    <div className={`mb-16 ${alignment === 'center' ? 'text-center flex flex-col items-center' : 'text-left'}`}>
      <span className="text-primary tracking-widest uppercase text-sm font-semibold mb-3 block">
        {subtitle}
      </span>
      <h2 className="text-4xl md:text-5xl font-serif text-white">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-primary mt-6 rounded-full opacity-80 ${alignment === 'center' ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionTitle;
