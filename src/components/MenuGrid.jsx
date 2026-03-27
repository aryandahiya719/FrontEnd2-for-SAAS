import React, { useState, useEffect } from 'react';
import SectionTitle from './SectionTitle';
import MenuCard from './MenuCard';
import { fetchMenuItems } from '../services/api';

// Import images
import steakImg from '../assets/images/steak.png';
import pastaImg from '../assets/images/pasta.png';
import lambImg from '../assets/images/lamb.png';
import dessertImg from '../assets/images/dessert.png';
import drinkImg from '../assets/images/drink.png';

// Fallback mock data in case API is unavailable
const fallbackItems = [
  { id: 1, title: 'Wagyu Ribeye', description: 'Dry-aged 45 days, served with truffle butter.', category: 'Mains', price: '145', image: steakImg },
  { id: 2, title: 'Truffle Pappardelle', description: 'Handmade pasta, rich porcini mushroom cream.', category: 'Mains', price: '48', image: pastaImg },
  { id: 3, title: 'Signature Baked Lamb', description: 'Slow-roasted for 12 hours with garlic jus.', category: 'Mains', price: '85', image: lambImg },
  { id: 4, title: 'Chocolate Lava Cake', description: 'Premium dark cocoa, raspberry coulis.', category: 'Desserts', price: '24', image: dessertImg },
  { id: 5, title: 'Gold Leaf Tart', description: 'White chocolate cream, 24k edible gold.', category: 'Desserts', price: '28', image: dessertImg },
  { id: 6, title: 'Smoked Old Fashioned', description: 'Aged bourbon, maple, orange peel.', category: 'Drinks', price: '22', image: drinkImg },
  { id: 7, title: 'Saffron Negroni', category: 'Drinks', price: '20', image: drinkImg },
  { id: 8, title: 'Lobster Bisque', description: 'Creamy seafood broth, chive oil.', category: 'Starters', price: '32', image: pastaImg }, 
];

const MenuGrid = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];
  
  useEffect(() => {
    const getMenu = async () => {
      try {
        setLoading(true);
        // Attempt to fetch from the newly configured Axios API
        const data = await fetchMenuItems();
        if (data && data.length > 0) {
          setMenuItems(data);
        } else {
          setMenuItems(fallbackItems);
        }
      } catch (err) {
        console.error("API failed, using fallback data:", err);
        setMenuItems(fallbackItems);
        setError("Could not connect to live menu API. Displaying offline menu.");
      } finally {
        setLoading(false);
      }
    };
    
    getMenu();
  }, []);

  const filteredItems = activeTab === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu-garage" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionTitle 
          title="The Foods Garage" 
          subtitle="Explore Our Categories"
        />
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm tracking-widest uppercase transition-all duration-300 border ${
                activeTab === cat 
                  ? 'bg-primary text-secondary border-primary font-bold shadow-[0_0_15px_rgba(193,154,107,0.4)]' 
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-primary/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {error && (
          <div className="text-center text-primary/80 text-sm mb-12 font-light italic">
            {error}
          </div>
        )}

        {/* Grid Layout using MenuCard component */}
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredItems.map((item, index) => (
              <MenuCard 
                key={item.id}
                title={item.title || item.name}
                description={item.description || 'A delicious signature dish.'}
                price={item.price}
                image={item.image}
                delay={index * 100}
              />
            ))}
          </div>
        )}
        
      </div>
    </section>
  );
};

export default MenuGrid;
