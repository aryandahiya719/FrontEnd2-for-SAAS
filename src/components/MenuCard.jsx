import React from 'react';

const MenuCard = ({ title, description, price, image, delay = 0 }) => {
  return (
    <div 
      className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-500 cursor-pointer slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden flex-shrink-0 border-2 border-primary/20 group-hover:border-primary transition-colors cursor-pointer relative shadow-2xl">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
      </div>
      
      <div className="flex-grow">
        <div className="flex justify-between flex-wrap items-baseline mb-2 gap-4">
          <h3 className="text-2xl font-serif text-white group-hover:text-primary transition-colors">{title}</h3>
          <span className="text-xl font-medium text-primary">${price}</span>
        </div>
        <div className="h-[1px] w-full bg-white/10 my-3 relative overflow-hidden">
           <div className="absolute top-0 left-0 h-full w-0 bg-primary group-hover:w-full transition-all duration-700"></div>
        </div>
        <p className="text-gray-400 font-light leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default MenuCard;
