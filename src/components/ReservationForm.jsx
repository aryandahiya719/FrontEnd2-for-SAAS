import React, { useState } from 'react';

const ReservationForm = () => {
  const [formData, setFormData] = useState({ date: '', time: '', guests: '2', name: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation requested for ${formData.name} on ${formData.date}`);
  };

  return (
    <div className="glass-panel p-8 md:p-12 w-full max-w-2xl mx-auto relative overflow-hidden group">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 group-hover:bg-primary/20 transition-all duration-700"></div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">Name</label>
            <input 
              type="text" 
              required
              className="bg-transparent border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="John Doe"
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">Guests</label>
            <select 
              className="bg-[#1A1A1A] border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
              onChange={e => setFormData({...formData, guests: e.target.value})}
              value={formData.guests}
            >
              {[1,2,3,4,5,6].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">Date</label>
            <input 
              type="date" 
              required
              className="bg-transparent border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors [color-scheme:dark]"
              onChange={e => setFormData({...formData, date: e.target.value})}
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">Time</label>
            <input 
              type="time" 
              required
              className="bg-transparent border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors [color-scheme:dark]"
              onChange={e => setFormData({...formData, time: e.target.value})}
            />
          </div>
        </div>
        
        <button type="submit" className="w-full btn-primary mt-8 lg:mt-10 py-4 text-lg group overflow-hidden relative">
          <span className="relative z-10 flex items-center justify-center gap-3">
            Book Now
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
          <div className="absolute inset-0 w-0 bg-white/20 group-hover:w-full transition-all duration-500 ease-out z-0"></div>
        </button>
      </form>
    </div>
  );
};

export default ReservationForm;
