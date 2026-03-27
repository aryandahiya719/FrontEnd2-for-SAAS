import React from 'react';
import Navbar from '../components/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      
      {/* Dark Theme Footer */}
      <footer className="bg-[#0A0A0A] border-t border-white/5 pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Logo & About */}
            <div className="flex flex-col items-start text-left">
              <div className="text-2xl font-serif font-bold text-white tracking-[0.2em] uppercase mb-6 cursor-pointer hover:opacity-80 transition-opacity">
                Gourmet Retreat
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light max-w-sm">
                Where culinary art meets impeccable service in a luxurious, unforgettable atmosphere.
              </p>
              
              {/* Social Icons */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/* Links 1 */}
            <div className="flex flex-col items-start lg:items-center mt-6 md:mt-0">
              <div>
                <h4 className="text-white font-serif text-xl mb-6">Explore</h4>
                <ul className="space-y-4 text-sm font-light text-gray-400">
                  <li><a href="#story" className="hover:text-primary transition-colors">Our Story</a></li>
                  <li><a href="#menu-garage" className="hover:text-primary transition-colors">The Menu</a></li>
                  <li><a href="#experience" className="hover:text-primary transition-colors">Testimonials</a></li>
                  <li><a href="#contact" className="hover:text-primary transition-colors">Reservations</a></li>
                </ul>
              </div>
            </div>

            {/* Links 2 */}
            <div className="flex flex-col items-start lg:items-center mt-6 md:mt-0">
              <div>
                <h4 className="text-white font-serif text-xl mb-6">Info</h4>
                <ul className="space-y-4 text-sm font-light text-gray-400">
                  <li><a href="#" className="hover:text-primary transition-colors">Gift Cards</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-start lg:items-end text-left lg:text-right mt-6 lg:mt-0">
              <div>
                <h4 className="text-white font-serif text-xl mb-6">Contact Us</h4>
                <ul className="space-y-4 text-sm font-light text-gray-400">
                  <li>
                    <span className="block text-white mb-1 font-medium tracking-wider uppercase text-xs">Location</span>
                    123 Culinary Blvd,<br />New York, NY 10001
                  </li>
                  <li>
                    <span className="block text-white mb-1 font-medium tracking-wider uppercase text-xs mt-6">Hours</span>
                    Mon-Sun: 5PM - 11PM
                  </li>
                  <li className="text-primary mt-6 tracking-widest text-sm">
                    info@gourmetretreat.com
                  </li>
                </ul>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase font-light text-gray-500">
            <p>© 2026 Gourmet Retreat. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
