import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { Phone, Calendar, Menu as MenuIcon, X, Sparkles, Compass, Utensils, BookOpen, Wine, Mail, CheckCircle2, Boxes } from 'lucide-react';

interface HeaderProps {
  activeView: PageView;
  setActiveView: (view: PageView) => void;
  onOpenReservationModal?: () => void;
  onOpenNotificationModal?: () => void;
  cartCount?: number;
  onOpenOrderModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onOpenNotificationModal }) => {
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

  const navItems: { id: PageView; label: string; subLabel: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'The Experience', subLabel: 'Atmosphere', icon: <Compass className="w-4 h-4" /> },
    { id: 'menu', label: 'The Menu', subLabel: 'Pakistani & Chinese', icon: <Utensils className="w-4 h-4" /> },
    { id: 'reservations', label: 'Reservations', subLabel: 'Book Table', icon: <Calendar className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventory System', subLabel: 'Stock Hub', icon: <Boxes className="w-4 h-4" /> },
    { id: 'story', label: 'Our Story', subLabel: 'Heritage', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'events', label: 'Private Salons', subLabel: 'Events', icon: <Wine className="w-4 h-4" /> },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md py-3.5 border-b border-slate-200 shadow-md' 
        : 'bg-[#0f172a] py-4 border-b border-slate-800/80 shadow-lg'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => { setActiveView('home'); setMobileMenuOpen(false); }}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className={`font-serif-playfair text-2xl sm:text-3xl tracking-[0.15em] font-bold transition-colors ${
              scrolled ? 'text-slate-900 group-hover:text-[#b48c36]' : 'text-white group-hover:text-[#c5a059]'
            }`}>
              NK FOODS
            </span>
            <span className="w-2 h-2 rounded-full bg-[#b48c36] inline-block animate-pulse"></span>
          </div>
          <p className={`font-sans-montserrat text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-medium -mt-1 ${
            scrolled ? 'text-[#b48c36]' : 'text-[#c5a059]'
          }`}>
            Gourmet Fine Dining • F-6 Islamabad
          </p>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-5">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`relative px-3 py-1.5 text-xs font-sans-montserrat tracking-[0.15em] uppercase transition-all duration-200 group cursor-pointer rounded-sm ${
                  isActive
                    ? (scrolled ? 'text-[#b48c36] font-semibold bg-slate-50' : 'text-[#c5a059] font-semibold bg-slate-800/60')
                    : (scrolled ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/40')
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#b48c36] rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Email Notification Indicator Button */}
          <button
            onClick={onOpenNotificationModal}
            className={`flex items-center gap-1.5 text-[11px] font-sans-montserrat px-3 py-1.5 rounded-sm border transition-all cursor-pointer ${
              scrolled
                ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title="Email Notifications Active: jhonharper57@gmail.com"
          >
            <Mail className="w-3.5 h-3.5 text-[#b48c36]" />
            <span className="hidden xl:inline text-[10px] text-[#b48c36] font-semibold">jhonharper57@gmail.com</span>
            <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
          </button>

          <a
            href="tel:+92512825500"
            className={`flex items-center gap-2 text-xs font-sans-montserrat transition-colors px-2 py-1 ${
              scrolled ? 'text-slate-600 hover:text-[#b48c36]' : 'text-slate-300 hover:text-[#c5a059]'
            }`}
            title="Direct Concierge Line"
          >
            <Phone className="w-3.5 h-3.5 text-[#b48c36]" />
            <span className="tracking-wider hidden lg:inline">+92 51 282 5500</span>
          </a>

          <button
            onClick={() => setActiveView('reservations')}
            className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-sans-montserrat tracking-[0.15em] font-semibold uppercase text-white bg-[#b48c36] hover:bg-[#9a7428] transition-all duration-200 rounded-sm shadow-md group cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-white group-hover:rotate-12 transition-transform" />
            <span>Book Table</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenNotificationModal}
            className="p-1.5 text-[#b48c36] bg-slate-100 border border-slate-200 rounded-sm"
            title="Mail Status"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveView('reservations')}
            className="px-2.5 py-1 text-[10px] font-sans-montserrat tracking-widest uppercase text-white bg-[#b48c36] font-bold rounded-sm"
          >
            Reserve
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 focus:outline-none ${scrolled ? 'text-slate-800' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-8 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => {
                onOpenNotificationModal?.();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-sm text-xs font-sans-montserrat"
            >
              <div className="flex items-center gap-2 text-[#b48c36]">
                <Mail className="w-4 h-4" />
                <span className="font-semibold">Email Alerts Active</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-bold">jhonharper57@gmail.com</span>
            </button>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between py-2.5 text-left text-xs font-sans-montserrat tracking-[0.15em] uppercase border-b border-slate-100 ${
                  activeView === item.id ? 'text-[#b48c36] font-bold' : 'text-slate-700'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                <span className="text-[10px] text-slate-400 uppercase">
                  {item.subLabel}
                </span>
              </button>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:+92512825500"
                className="flex items-center justify-center gap-2 py-3 text-xs font-sans-montserrat text-slate-700 bg-slate-50 border border-slate-200 rounded-sm"
              >
                <Phone className="w-4 h-4 text-[#b48c36]" />
                <span>Concierge: +92 51 282 5500</span>
              </a>

              <button
                onClick={() => {
                  setActiveView('reservations');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 text-xs font-sans-montserrat tracking-[0.2em] font-bold uppercase text-white bg-[#b48c36] rounded-sm text-center shadow-sm"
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

