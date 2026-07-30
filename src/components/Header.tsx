import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { Phone, Calendar, Menu as MenuIcon, X, Sparkles, Compass, Utensils, BookOpen, Wine } from 'lucide-react';

interface HeaderProps {
  activeView: PageView;
  setActiveView: (view: PageView) => void;
  onOpenReservationModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageView; label: string; frenchLabel: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'The Experience', frenchLabel: 'L\'Expérience', icon: <Compass className="w-4 h-4" /> },
    { id: 'menu', label: 'La Carte', frenchLabel: 'Le Menu', icon: <Utensils className="w-4 h-4" /> },
    { id: 'reservations', label: 'Reservations', frenchLabel: 'Réservations', icon: <Calendar className="w-4 h-4" /> },
    { id: 'story', label: 'Our Story', frenchLabel: 'Notre Histoire', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'events', label: 'Private Salons', frenchLabel: 'Salons Privés', icon: <Wine className="w-4 h-4" /> },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-[#0b0c10]/95 backdrop-blur-md py-4 border-b border-[#c5a059]/20 shadow-2xl' 
        : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => { setActiveView('home'); setMobileMenuOpen(false); }}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="font-serif-playfair text-2xl sm:text-3xl tracking-[0.25em] font-bold text-[#e0ded8] group-hover:text-[#c5a059] transition-colors">
              L'ÉLOQUENCE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] inline-block animate-pulse"></span>
          </div>
          <p className="font-sans-montserrat text-[9px] sm:text-[10px] tracking-[0.35em] text-[#c5a059] uppercase font-light -mt-1">
            Haute Gastronomie • Paris
          </p>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-6">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`relative px-3 py-2 text-xs font-sans-montserrat tracking-[0.2em] uppercase transition-all duration-300 group cursor-pointer ${
                  isActive ? 'text-[#c5a059] font-medium' : 'text-[#a09e99] hover:text-[#e0ded8]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="tel:+33142685500"
            className="flex items-center gap-2 text-xs font-sans-montserrat text-[#a09e99] hover:text-[#c5a059] transition-colors px-2 py-1"
            title="Direct Concierge Line"
          >
            <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="tracking-wider hidden lg:inline">+33 1 42 68 55 00</span>
          </a>

          <button
            onClick={() => setActiveView('reservations')}
            className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans-montserrat tracking-[0.2em] font-medium uppercase text-[#0b0c10] bg-[#c5a059] hover:bg-[#dfba73] transition-all duration-300 rounded-sm shadow-lg shadow-[#c5a059]/10 group cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2 text-[#0b0c10] group-hover:rotate-12 transition-transform" />
            <span>Book A Table</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setActiveView('reservations')}
            className="px-3 py-1.5 text-[10px] font-sans-montserrat tracking-widest uppercase text-[#0b0c10] bg-[#c5a059] font-semibold rounded-sm"
          >
            Reserve
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#e0ded8] hover:text-[#c5a059] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b0c10]/98 backdrop-blur-xl border-b border-[#c5a059]/20 px-6 py-8 animate-fadeIn">
          <div className="flex flex-col space-y-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between py-2 text-left text-sm font-sans-montserrat tracking-[0.2em] uppercase border-b border-[#2a2c35]/40 ${
                  activeView === item.id ? 'text-[#c5a059] font-medium' : 'text-[#a09e99]'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                <span className="text-[10px] text-[#6e6c67] italic font-serif-cormorant capitalize">
                  {item.frenchLabel}
                </span>
              </button>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:+33142685500"
                className="flex items-center justify-center gap-2 py-3 text-xs font-sans-montserrat text-[#c5a059] border border-[#c5a059]/30 rounded-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Concierge: +33 1 42 68 55 00</span>
              </a>

              <button
                onClick={() => {
                  setActiveView('reservations');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 text-xs font-sans-montserrat tracking-[0.2em] font-medium uppercase text-[#0b0c10] bg-[#c5a059] rounded-sm text-center"
              >
                Secure Table Reservation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
