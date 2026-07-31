import React, { useState } from 'react';
import { PageView } from '../types';
import { Award, MapPin, Clock, Mail, Check, ArrowRight, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  setActiveView: (view: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Distinction Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-center">
          <div className="flex flex-col items-center p-3">
            <Award className="w-6 h-6 text-[#b48c36] mb-2" />
            <span className="font-serif-playfair text-base sm:text-lg text-white font-semibold">Michelin Recommended</span>
            <span className="text-[11px] font-sans-montserrat text-slate-400 tracking-wider uppercase mt-1">Culinary Guide 2024</span>
          </div>
          <div className="flex flex-col items-center p-3">
            <Award className="w-6 h-6 text-[#b48c36] mb-2" />
            <span className="font-serif-playfair text-base sm:text-lg text-white font-semibold">#1 Asian Fusion</span>
            <span className="text-[11px] font-sans-montserrat text-slate-400 tracking-wider uppercase mt-1">Pakistan Hospitality Award</span>
          </div>
          <div className="flex flex-col items-center p-3">
            <Award className="w-6 h-6 text-[#b48c36] mb-2" />
            <span className="font-serif-playfair text-base sm:text-lg text-white font-semibold">Master Chefs</span>
            <span className="text-[11px] font-sans-montserrat text-slate-400 tracking-wider uppercase mt-1">Authentic Pakistani & Chinese</span>
          </div>
          <div className="flex flex-col items-center p-3">
            <Award className="w-6 h-6 text-[#b48c36] mb-2" />
            <span className="font-serif-playfair text-base sm:text-lg text-white font-semibold">Executive Salons</span>
            <span className="text-[11px] font-sans-montserrat text-slate-400 tracking-wider uppercase mt-1">VIP Private Dining</span>
          </div>
        </div>

        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif-playfair text-2xl tracking-[0.2em] font-bold text-white">
                NK FOODS
              </span>
              <span className="w-2 h-2 rounded-full bg-[#b48c36]"></span>
            </div>
            <p className="font-serif-cormorant text-lg italic text-[#b48c36]">
              "Elevating Pakistani tradition & Chinese wok perfection into an executive dining art."
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-sans-montserrat pr-4">
              Located in the heart of Islamabad's vibrant F-6 Markaz, NK Foods offers an unprecedented gourmet experience blending rich heritage recipes with pristine modern presentation.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href="#instagram" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center text-[#b48c36] hover:bg-[#b48c36] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center text-[#b48c36] hover:bg-[#b48c36] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.2em] text-[#b48c36] uppercase font-bold">
              Location & Hours
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#b48c36] shrink-0 mt-0.5" />
                <span className="text-slate-300">Block B, F-6 Markaz, Sector F-6, Islamabad, Pakistan</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#b48c36] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold">Dining & Takeaway Hours:</p>
                  <p className="text-slate-300">Monday – Sunday: 12:00 PM – 11:30 PM</p>
                  <p className="text-slate-400 mt-1">Open 7 Days a Week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.2em] text-[#b48c36] uppercase font-bold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-sans-montserrat">
              <li>
                <button onClick={() => setActiveView('home')} className="text-slate-300 hover:text-[#b48c36] transition-colors cursor-pointer">
                  The Experience
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('menu')} className="text-slate-300 hover:text-[#b48c36] transition-colors cursor-pointer">
                  Pakistani & Chinese Menu
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('reservations')} className="text-slate-300 hover:text-[#b48c36] transition-colors cursor-pointer">
                  Table Reservations
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('inventory')} className="text-slate-300 hover:text-[#b48c36] transition-colors cursor-pointer">
                  Inventory System
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('story')} className="text-slate-300 hover:text-[#b48c36] transition-colors cursor-pointer">
                  Our Heritage Story
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.2em] text-[#b48c36] uppercase font-bold">
              Join The VIP Inner Circle
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive priority seating notifications, exclusive seasonal specials, and executive chef recipes.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-md text-xs text-emerald-300 font-semibold">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>You are now subscribed to the VIP Inner Circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-slate-800/80 border border-slate-700 focus:border-[#b48c36] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 rounded-md focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-[#b48c36] text-white hover:bg-[#9a7428] transition-colors rounded-md flex items-center justify-center cursor-pointer font-bold"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-500">Alerts sent to management & subscribed guests.</p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} NK Foods Gourmet Fine Dining Islamabad. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-200 cursor-pointer">Dress Code: Smart Casual / Elegant</span>
            <span className="hover:text-slate-200 cursor-pointer">Privacy Notice</span>
            <span className="hover:text-slate-200 cursor-pointer">Concierge Line: +92 51 282 5500</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
