import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import MenuGrid from '../components/MenuGrid';
import Testimonial from '../components/Testimonial';
import ReservationForm from '../components/ReservationForm';
import FeaturedDish from '../components/FeaturedDish';
import AboutSection from '../components/AboutSection';
import heroBg from '../assets/images/hero_bg.png';

const Home = () => {
  return (
    <MainLayout>
      <Hero />
      
      {/* Featured Dish Section */}
      <FeaturedDish />
      
      {/* The Foods Garage Menu Grid */}
      <MenuGrid />

      {/* About / Legacy Section */}
      <AboutSection />

      {/* Testimonials */}
      <section id="experience" className="py-24 bg-[#151515] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <SectionTitle 
            title="Our Guests Say" 
            subtitle="Testimonials"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <Testimonial 
              quote="The truffle pappardelle was an absolute revelation. It's not just a meal; it's a deeply orchestrated symphony of flavors."
              author="Eleanor Vance"
              role="Food Critic"
            />
            <Testimonial 
              quote="A truly flawless dining experience from the moment we stepped through the doors to the final sip of the vintage port."
              author="Jonathan Pierce"
              role="Connoisseur"
            />
            <Testimonial 
              quote="Every element, from the ambient lighting to the impeccably timed service, radiates pure luxury and care."
              author="Sarah Jenkins"
              role="Verified Guest"
            />
          </div>
        </div>
      </section>

      {/* Reservation */}
      <section id="contact" className="relative py-32 bg-[#111] overflow-hidden">
        {/* Background Image Setup */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat grayscale-[0.5]"
          style={{ backgroundImage: `url(${heroBg})`, backgroundAttachment: 'fixed' }}
        >
        </div>
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/80 to-[#151515]/90 z-0"></div>

        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
          <SectionTitle 
            title="Secure Your Table" 
            subtitle="Reservations"
          />
          <div className="mt-16">
             <ReservationForm />
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
