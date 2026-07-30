import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { Phone, Calendar, Menu as MenuIcon, X, Sparkles, Compass, Utensils, BookOpen, Wine, Mail, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeView: PageView;
  setActiveView: (view: PageView) => void;
  onOpenReservationModal?: () => void;
  onOpenNotificationModal?: () => void;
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
    { id: 'menu', label: 'The Menu', subLabel: 'Pakistani, Chinese & Fusion', icon: <Utensils className="w-4 h-4" /> },
    { id: 'reservations', label: 'Reservations', subLabel: 'Book Table', icon: <Calendar className="w-4 h-4" /> },
    { id: 'story', label: 'Our Story', subLabel: 'Culinary Heritage', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'events', label: 'Private Salons', subLabel: 'Bespoke Events', icon: <Wine className="w-4 h-4" /> },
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
            <span className="font-serif-playfair text-2xl sm:text-3xl tracking-[0.2em] font-bold text-[#e0ded8] group-hover:text-[#c5a059] transition-colors">
              NK FOODS
            </span>
            <span className="w-2 h-2 rounded-full bg-[#c5a059] inline-block animate-pulse"></span>
          </div>
          <p className="font-sans-montserrat text-[9px] sm:text-[10px] tracking-[0.35em] text-[#c5a059] uppercase font-light -mt-1">
            Gourmet Fine Dining • F-6 Islamabad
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
        <div className="hidden md:flex items-center space-x-3">
          {/* Email Notification Indicator Button */}
          <button
            onClick={onOpenNotificationModal}
            className="flex items-center gap-1.5 text-[11px] font-sans-montserrat text-[#a09e99] hover:text-[#c5a059] bg-[#181a22] hover:bg-[#20232e] border border-[#c5a059]/30 px-2.5 py-1.5 rounded-sm transition-all"
            title="Email Notifications Active: jhonharper57@gmail.com"
          >
            <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="hidden xl:inline text-[10px] text-[#c5a059] font-medium">Mail: jhonharper57@gmail.com</span>
            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
          </button>

          <a
            href="tel:+92512825500"
            className="flex items-center gap-2 text-xs font-sans-montserrat text-[#a09e99] hover:text-[#c5a059] transition-colors px-2 py-1"
            title="Direct Concierge Line"
          >
            <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="tracking-wider hidden lg:inline">+92 51 282 5500</span>
          </a>

          <button
            onClick={() => setActiveView('reservations')}
            className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-sans-montserrat tracking-[0.15em] font-medium uppercase text-[#0b0c10] bg-[#c5a059] hover:bg-[#dfba73] transition-all duration-300 rounded-sm shadow-lg shadow-[#c5a059]/10 group cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#0b0c10] group-hover:rotate-12 transition-transform" />
            <span>Book Table</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenNotificationModal}
            className="p-1.5 text-[#c5a059] bg-[#181a22] border border-[#c5a059]/30 rounded-sm"
            title="Mail Status"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveView('reservations')}
            className="px-2.5 py-1 text-[10px] font-sans-montserrat tracking-widest uppercase text-[#0b0c10] bg-[#c5a059] font-semibold rounded-sm"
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
            <button
              onClick={() => {
                onOpenNotificationModal?.();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-between p-3 bg-[#181a22] border border-[#c5a059]/30 rounded-sm text-xs font-sans-montserrat"
            >
              <div className="flex items-center gap-2 text-[#c5a059]">
                <Mail className="w-4 h-4" />
                <span>Email Notifications Active</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-medium">jhonharper57@gmail.com</span>
            </button>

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
                <span className="text-[10px] text-[#8a8883] font-sans-montserrat uppercase">
                  {item.subLabel}
                </span>
              </button>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:+92512825500"
                className="flex items-center justify-center gap-2 py-3 text-xs font-sans-montserrat text-[#c5a059] border border-[#c5a059]/30 rounded-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Concierge: +92 51 282 5500</span>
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

