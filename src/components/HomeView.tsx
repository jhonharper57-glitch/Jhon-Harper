import React from 'react';
import { PageView, MenuItem } from '../types';
import { IMAGES, CHEF_FEATURED_DISHES, REVIEWS } from '../data/restaurantData';
import { Sparkles, ArrowRight, Award, Compass, Utensils, Star, Calendar, ShieldCheck } from 'lucide-react';

interface HomeViewProps {
  setActiveView: (view: PageView) => void;
  onSelectDish: (dish: MenuItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveView, onSelectDish }) => {
  return (
    <div className="space-y-20 pb-16 bg-[#f8f7f4]">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-16">
        
        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroScallop}
            alt="Haute Gastronomie Dish"
            className="w-full h-full object-cover object-center filter brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-black/70"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 pt-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b48c36]/20 border border-[#b48c36]/50 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#b48c36]" />
            <span className="text-[11px] font-sans-montserrat tracking-[0.25em] uppercase text-amber-300 font-semibold">
              F-6 Markaz • Islamabad, Pakistan
            </span>
          </div>

          <h1 className="font-serif-playfair text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            NK FOODS <span className="text-[#b48c36] italic font-serif-cormorant font-normal">Gourmet</span>
          </h1>

          <p className="max-w-2xl mx-auto font-sans-montserrat text-sm sm:text-base text-slate-200 tracking-wide leading-relaxed font-light">
            A premier culinary institution celebrating authentic Pakistani royal heritage recipes, hand-crafted Chinese wok specialties, and refined executive dining experiences.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => setActiveView('reservations')}
              className="w-full sm:w-auto px-8 py-4 bg-[#b48c36] hover:bg-[#9a7428] text-white font-sans-montserrat text-xs tracking-[0.2em] font-bold uppercase rounded-md transition-all duration-200 shadow-xl flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>Book A Table</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setActiveView('menu')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900/80 hover:bg-slate-900 text-white border border-slate-600 font-sans-montserrat text-xs tracking-[0.2em] font-semibold uppercase rounded-md transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>Pakistani & Chinese Menu</span>
            </button>
          </div>

          {/* Awards Badge Line */}
          <div className="pt-10 flex items-center justify-center gap-6 text-[11px] font-sans-montserrat text-slate-300 tracking-widest uppercase font-medium">
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#b48c36]" /> Michelin Recommended 2024
            </span>
            <span className="hidden sm:inline text-slate-500">•</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#b48c36]" /> #1 Fine Dining in Islamabad
            </span>
          </div>

        </div>

      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Grid Side */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-lg overflow-hidden border border-slate-200 shadow-xl bg-white group">
              <img
                src={IMAGES.symphonyEarth}
                alt="Symphony of the Earth Dish"
                className="w-full h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-900/90 backdrop-blur-md border-l-4 border-[#b48c36] rounded-r-md">
                <p className="font-serif-cormorant italic text-lg text-amber-300 font-semibold">
                  "Authentic Mutton Shinwari Karahi"
                </p>
                <p className="text-xs text-slate-300 font-sans-montserrat mt-1">
                  Slow-simmered organic lamb with green chilies & black pepper in pure deshi ghee.
                </p>
              </div>
            </div>

            {/* Accent Floating Image Badge */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 h-44 rounded-lg overflow-hidden border-2 border-[#b48c36] shadow-2xl z-20">
              <img
                src={IMAGES.chefAtPass}
                alt="Executive Chef"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-sans-montserrat tracking-[0.2em] text-[#b48c36] uppercase font-bold flex items-center gap-2">
              <Compass className="w-4 h-4" />
              Our Culinary Philosophy
            </span>

            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Mastery of <span className="text-[#b48c36] italic font-serif-cormorant">Spice & Wok</span>
            </h2>

            <blockquote className="font-serif-cormorant text-2xl text-slate-800 italic leading-snug border-l-4 border-[#b48c36] pl-4 py-1 bg-amber-500/10 rounded-r-md">
              "Every recipe honors generations of royal Pakistani spice blending and high-heat Chinese wok technique."
            </blockquote>

            <p className="text-sm font-sans-montserrat text-slate-600 leading-relaxed font-normal">
              At NK Foods, dining is an extraordinary celebration of two rich culinary worlds. We source fresh organic herbs, hand-cut meats, and authentic imported spices, ensuring each Pakistani karahi and Sichuan wok dish delivers rich, unforgettable flavor.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-6 border-t border-slate-200 text-xs font-sans-montserrat">
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <span className="text-[#b48c36] font-bold text-xl block font-serif-playfair">100% Halal</span>
                <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">Certified Organic Meats</span>
              </div>
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <span className="text-[#b48c36] font-bold text-xl block font-serif-playfair">Live Wok & Grill</span>
                <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">Freshly Cooked to Order</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => setActiveView('story')}
                className="inline-flex items-center gap-2 text-xs font-sans-montserrat tracking-[0.15em] text-[#b48c36] hover:text-[#9a7428] uppercase font-bold group cursor-pointer pt-2"
              >
                <span>Discover Our Heritage & Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* CHEF'S SELECTION DISH CARDS */}
      <section className="bg-white py-16 border-y border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-sans-montserrat tracking-[0.2em] text-[#b48c36] uppercase font-bold">
                Handcrafted Specialities
              </span>
              <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-slate-900">
                Chef's Signature <span className="text-[#b48c36] italic font-serif-cormorant">Selections</span>
              </h2>
            </div>

            <button
              onClick={() => setActiveView('menu')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-[#b48c36] text-xs font-sans-montserrat text-slate-800 hover:text-[#b48c36] tracking-[0.15em] uppercase rounded-md transition-colors font-bold cursor-pointer"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dish Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHEF_FEATURED_DISHES.map((dish) => (
              <div
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className="group bg-[#f8f7f4] border border-slate-200 hover:border-[#b48c36] rounded-xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Dish Image */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    <span className="absolute top-4 right-4 bg-slate-900/90 text-amber-400 text-xs font-serif-playfair font-bold px-3 py-1.5 rounded-md border border-amber-400/30">
                      Rs. {dish.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Card Info */}
                  <div className="p-6 space-y-3">
                    <span className="font-serif-cormorant italic text-sm text-[#b48c36] font-semibold">
                      {dish.subName || dish.frenchName}
                    </span>
                    <h3 className="font-serif-playfair text-xl font-bold text-slate-900 group-hover:text-[#b48c36] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-sans-montserrat text-slate-600 leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="p-6 pt-0 border-t border-slate-200/80 mt-4 flex items-center justify-between text-xs text-[#b48c36] font-sans-montserrat">
                  <span className="flex items-center gap-1.5 text-[11px] tracking-wide uppercase text-slate-500 font-medium">
                    <Utensils className="w-3.5 h-3.5 text-[#b48c36]" /> Chef Recommended
                  </span>
                  <span className="underline font-bold group-hover:translate-x-1 transition-transform inline-block">
                    View Dish
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SOMMELIER / HERITAGE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src={IMAGES.wineCellar}
              alt="Executive Ambiance"
              className="w-full h-full object-cover filter brightness-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
          </div>

          <div className="relative z-10 p-8 sm:p-14 max-w-2xl space-y-6">
            <span className="text-xs font-sans-montserrat tracking-[0.2em] text-amber-400 uppercase font-bold flex items-center gap-2">
              <Utensils className="w-4 h-4" />
              Executive Dining & VIP Lounges
            </span>

            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-white leading-tight">
              Tailored for <span className="text-amber-400 italic font-serif-cormorant">Executive Gathering</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 font-sans-montserrat leading-relaxed font-light">
              Experience immaculate private dining halls, soundproofed business meeting booths, and custom banqueting menus tailored to perfection at NK Foods Islamabad.
            </p>

            <button
              onClick={() => setActiveView('menu')}
              className="px-6 py-3.5 bg-[#b48c36] hover:bg-[#9a7428] text-white font-sans-montserrat text-xs tracking-[0.2em] font-bold uppercase rounded-md transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Menu & Salons</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CRITIC REVIEWS / TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-sans-montserrat tracking-[0.2em] text-[#b48c36] uppercase font-bold">
            Guest Testimonials
          </span>
          <h2 className="font-serif-playfair text-3xl sm:text-4xl font-bold text-slate-900">
            Praise for <span className="text-[#b48c36] italic font-serif-cormorant">NK Foods</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-[#b48c36]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#b48c36]" />
                  ))}
                </div>
                <p className="font-serif-cormorant italic text-lg text-slate-800 leading-relaxed font-semibold">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-sans-montserrat">
                <div>
                  <p className="font-bold text-slate-900">{rev.author}</p>
                  <p className="text-[11px] text-[#b48c36] font-semibold">{rev.source}</p>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION CALLOUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-white p-8 sm:p-14 text-center space-y-6 shadow-md">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-sans-montserrat tracking-[0.2em] text-[#b48c36] uppercase font-bold">
              Instant Confirmation
            </span>
            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-slate-900">
              Reserve Your Table at <span className="text-[#b48c36]">NK Foods</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans-montserrat leading-relaxed">
              Bookings are instantly registered and confirmed with email notifications. For private hall events, contact our concierge directly.
            </p>
            
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => setActiveView('reservations')}
                className="px-8 py-4 bg-[#b48c36] hover:bg-[#9a7428] text-white font-sans-montserrat text-xs tracking-[0.2em] font-bold uppercase rounded-md transition-all shadow-lg cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Begin Reservation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

