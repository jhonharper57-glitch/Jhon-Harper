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
    <footer className="bg-[#07080a] border-t border-[#c5a059]/20 text-[#a09e99] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Distinction Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-16 border-b border-[#2a2c35]/60 text-center">
          <div className="flex flex-col items-center p-4">
            <Award className="w-7 h-7 text-[#c5a059] mb-2" />
            <span className="font-serif-playfair text-lg text-[#e0ded8]">3 Michelin Stars</span>
            <span className="text-[11px] font-sans-montserrat text-[#6e6c67] tracking-wider uppercase mt-1">Guide Michelin 2024</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <Award className="w-7 h-7 text-[#c5a059] mb-2" />
            <span className="font-serif-playfair text-lg text-[#e0ded8]">#4 World's 50 Best</span>
            <span className="text-[11px] font-sans-montserrat text-[#6e6c67] tracking-wider uppercase mt-1">Global Culinary Award</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <Award className="w-7 h-7 text-[#c5a059] mb-2" />
            <span className="font-serif-playfair text-lg text-[#e0ded8]">Grand Sommelier</span>
            <span className="text-[11px] font-sans-montserrat text-[#6e6c67] tracking-wider uppercase mt-1">1,800 Rare Cellar Bottles</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <Award className="w-7 h-7 text-[#c5a059] mb-2" />
            <span className="font-serif-playfair text-lg text-[#e0ded8]">Les Grandes Tables</span>
            <span className="text-[11px] font-sans-montserrat text-[#6e6c67] tracking-wider uppercase mt-1">Du Monde Member</span>
          </div>
        </div>

        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif-playfair text-2xl tracking-[0.25em] font-bold text-[#e0ded8]">
                L'ÉLOQUENCE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]"></span>
            </div>
            <p className="font-serif-cormorant text-lg italic text-[#c5a059]">
              "Where pure flavor transcends time and stillness becomes art."
            </p>
            <p className="text-xs text-[#8a8883] leading-relaxed font-sans-montserrat pr-4">
              Located in the heart of Islamabad's vibrant F-6 Markaz sector, L'ÉLOQUENCE delivers an unparalleled haute gastronomy journey led by Executive Chef Julian Vane.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#instagram" className="w-9 h-9 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0b0c10] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0b0c10] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.25em] text-[#c5a059] uppercase font-semibold">
              Location & Hours
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>Block B, F-6 Markaz, Sector F-6, Islamabad, Pakistan</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#e0ded8] font-medium">Dinner Service:</p>
                  <p>Tuesday – Sunday: 18:30 – 23:30</p>
                  <p className="text-[#6e6c67] mt-1">Closed Mondays & Public Holidays</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.25em] text-[#c5a059] uppercase font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-sans-montserrat">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-[#c5a059] transition-colors">
                  The Experience
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('menu')} className="hover:text-[#c5a059] transition-colors">
                  La Carte & Cellar
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('reservations')} className="hover:text-[#c5a059] transition-colors">
                  Table Reservations
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('story')} className="hover:text-[#c5a059] transition-colors">
                  Chef Julian Vane
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('events')} className="hover:text-[#c5a059] transition-colors">
                  Private Salons
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans-montserrat text-xs tracking-[0.25em] text-[#c5a059] uppercase font-semibold">
              Join The Inner Circle
            </h4>
            <p className="text-xs text-[#8a8883] leading-relaxed">
              Receive priority seating notifications, private wine cellar invitations, and seasonal menu previews.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-[#c5a059]/10 border border-[#c5a059]/30 rounded-sm text-xs text-[#c5a059]">
                <Check className="w-4 h-4" />
                <span>You are now subscribed to the Inner Circle.</span>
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
                    className="w-full bg-[#12141a] border border-[#2a2c35] focus:border-[#c5a059] px-3.5 py-2.5 text-xs text-[#e0ded8] placeholder-[#6e6c67] rounded-sm focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-[#c5a059] text-[#0b0c10] hover:bg-[#dfba73] transition-colors rounded-sm flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-[#6e6c67]">We respect your privacy. Unsubscribe at any time.</p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#2a2c35]/40 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6e6c67] gap-4">
          <p>© {new Date().getFullYear()} L'ÉLOQUENCE Restaurant Islamabad. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-[#a09e99] cursor-pointer">Dress Code Policy: Smart Elegant</span>
            <span className="hover:text-[#a09e99] cursor-pointer">Privacy Notice</span>
            <span className="hover:text-[#a09e99] cursor-pointer">Press Inquiries</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
