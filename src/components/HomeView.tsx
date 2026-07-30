import React from 'react';
import { PageView, MenuItem } from '../types';
import { IMAGES, CHEF_FEATURED_DISHES, REVIEWS } from '../data/restaurantData';
import { Sparkles, ArrowRight, Award, Compass, Wine, Star, Calendar } from 'lucide-react';

interface HomeViewProps {
  setActiveView: (view: PageView) => void;
  onSelectDish: (dish: MenuItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveView, onSelectDish }) => {
  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        
        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroScallop}
            alt="Haute Gastronomie Dish"
            className="w-full h-full object-cover object-center filter brightness-[0.45] scale-105 transform hover:scale-100 transition-transform duration-10000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-black/40 to-black/70"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0b0c10]/30 to-[#0b0c10]/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 pt-12">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="text-[11px] font-sans-montserrat tracking-[0.3em] uppercase text-[#c5a059] font-medium">
              F-6 Sector • Islamabad
            </span>
          </div>

          <h1 className="font-serif-playfair text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#e0ded8] leading-[1.1]">
            The Art of <span className="gold-gradient-text italic font-serif-cormorant font-normal">Flavor</span>
          </h1>

          <p className="max-w-2xl mx-auto font-sans-montserrat text-xs sm:text-sm md:text-base text-[#a09e99] tracking-wider leading-relaxed font-light">
            A transcendent culinary journey celebrating authentic Pakistani royal heritage, master Chinese wok specialties, and refined international fine dining.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => setActiveView('reservations')}
              className="w-full sm:w-auto px-8 py-4 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.25em] font-semibold uppercase rounded-sm transition-all duration-300 shadow-xl shadow-[#c5a059]/15 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Calendar className="w-4 h-4 text-[#0b0c10]" />
              <span>Reserve Your Table</span>
              <ArrowRight className="w-4 h-4 text-[#0b0c10] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setActiveView('menu')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-[#e0ded8]/10 text-[#e0ded8] border border-[#c5a059]/40 font-sans-montserrat text-xs tracking-[0.25em] font-medium uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>Explore Pakistani & Chinese Menu</span>
            </button>
          </div>

          {/* Awards Badge Line */}
          <div className="pt-12 flex items-center justify-center gap-8 text-[11px] font-sans-montserrat text-[#8a8883] tracking-widest uppercase">
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#c5a059]" /> Guide Michelin 2024
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#c5a059]" /> World's 50 Best #4
            </span>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-[#c5a059]/60">
          <span className="text-[9px] font-sans-montserrat tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-0.5 h-6 bg-gradient-to-b from-[#c5a059] to-transparent animate-bounce"></div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Grid Side */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-sm overflow-hidden border border-[#c5a059]/30 shadow-2xl group">
              <img
                src={IMAGES.symphonyEarth}
                alt="Symphony of the Earth Dish"
                className="w-full h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#0b0c10]/80 backdrop-blur-md border-l-2 border-[#c5a059]">
                <p className="font-serif-cormorant italic text-lg text-[#c5a059]">
                  "Symphony of the Earth"
                </p>
                <p className="text-xs text-[#a09e99] font-sans-montserrat mt-1">
                  Salt-baked celeriac root with Périgord truffle emulsion.
                </p>
              </div>
            </div>

            {/* Accent Floating Image Badge */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 w-48 h-48 rounded-sm overflow-hidden border-2 border-[#c5a059] shadow-2xl z-20">
              <img
                src={IMAGES.chefAtPass}
                alt="Chef at Pass"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold flex items-center gap-2">
              <Compass className="w-4 h-4" />
              Our Culinary Philosophy
            </span>

            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-[#e0ded8] leading-tight">
              The Art of <span className="gold-gradient-text italic font-serif-cormorant">Stillness</span>
            </h2>

            <blockquote className="font-serif-cormorant text-2xl text-[#c5a059] italic leading-snug border-l-2 border-[#c5a059] pl-4 py-1">
              "Every plate is a canvas, every ingredient a poetry of time, soil, and human dedication."
            </blockquote>

            <p className="text-sm font-sans-montserrat text-[#a09e99] leading-relaxed font-light">
              At L'ÉLOQUENCE, dining is elevated beyond nourishment into an immersive emotional dialogue. We source rare ingredients from organic micro-farms across the Margalla Hills and Swat Valley, honoring seasonal rhythms and preserving natural purity without superfluous ornament.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-6 border-t border-[#2a2c35]/80 text-xs font-sans-montserrat">
              <div>
                <span className="text-[#c5a059] font-bold text-lg block font-serif-playfair">100%</span>
                <span className="text-[#8a8883] uppercase tracking-wider text-[10px]">Hyper-Seasonal Sourcing</span>
              </div>
              <div>
                <span className="text-[#c5a059] font-bold text-lg block font-serif-playfair">1,800+</span>
                <span className="text-[#8a8883] uppercase tracking-wider text-[10px]">Cellar Vintage Wines</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => setActiveView('story')}
                className="inline-flex items-center gap-2 text-xs font-sans-montserrat tracking-[0.2em] text-[#c5a059] hover:text-[#dfba73] uppercase font-semibold group cursor-pointer pt-2"
              >
                <span>Read Full Philosophy & Chef's Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* CHEF'S SELECTION DISH CARDS */}
      <section className="bg-[#0f1015] py-20 border-y border-[#c5a059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
                Haute Gastronomie Highlights
              </span>
              <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-[#e0ded8]">
                Chef's Signature <span className="gold-gradient-text italic font-serif-cormorant">Selections</span>
              </h2>
            </div>

            <button
              onClick={() => setActiveView('menu')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#c5a059]/40 hover:border-[#c5a059] text-xs font-sans-montserrat text-[#e0ded8] hover:text-[#c5a059] tracking-[0.2em] uppercase rounded-sm transition-colors cursor-pointer"
            >
              <span>View Complete Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dish Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHEF_FEATURED_DISHES.map((dish) => (
              <div
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className="group bg-[#0b0c10] border border-[#2a2c35] hover:border-[#c5a059]/60 rounded-sm overflow-hidden transition-all duration-500 shadow-xl cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Dish Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent opacity-80"></div>
                    
                    <span className="absolute top-4 right-4 bg-[#0b0c10]/90 text-[#c5a059] text-xs font-serif-playfair font-semibold px-3 py-1 rounded-sm border border-[#c5a059]/30">
                      Rs. {dish.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Card Info */}
                  <div className="p-6 space-y-3">
                    <span className="font-serif-cormorant italic text-sm text-[#c5a059]">
                      {dish.subName || dish.frenchName}
                    </span>
                    <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] group-hover:text-[#c5a059] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-sans-montserrat text-[#8a8883] leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="p-6 pt-0 border-t border-[#2a2c35]/40 mt-4 flex items-center justify-between text-xs text-[#c5a059] font-sans-montserrat">
                  <span className="flex items-center gap-1 text-[10px] tracking-wider uppercase text-[#a09e99]">
                    <Wine className="w-3.5 h-3.5 text-[#c5a059]" /> Wine Pairing Included
                  </span>
                  <span className="underline font-medium group-hover:translate-x-1 transition-transform inline-block">
                    Inspect Dish
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SOMMELIER CELLAR BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-sm overflow-hidden border border-[#c5a059]/30 shadow-2xl">
          <div className="absolute inset-0 z-0">
            <img
              src={IMAGES.wineCellar}
              alt="Grand Wine Cellar"
              className="w-full h-full object-cover filter brightness-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
          </div>

          <div className="relative z-10 p-8 sm:p-16 max-w-2xl space-y-6">
            <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold flex items-center gap-2">
              <Wine className="w-4 h-4" />
              The Sommelier's Vault
            </span>

            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-[#e0ded8]">
              Rare Vintages & <span className="gold-gradient-text italic font-serif-cormorant">Grand Crus</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#a09e99] font-sans-montserrat leading-relaxed font-light">
              Curated by Master Sommelier Henri Dupuis, our underground cellar houses over 1,800 historic references, including century-old Bordeaux Premier Crus, rare Domaine de la Romanée-Conti allocations, and artisanal natural champagnes.
            </p>

            <button
              onClick={() => setActiveView('menu')}
              className="px-6 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-semibold uppercase rounded-sm transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Wine Pairings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CRITIC REVIEWS / TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
            Critic Distinction
          </span>
          <h2 className="font-serif-playfair text-3xl sm:text-4xl font-bold text-[#e0ded8]">
            Words of <span className="gold-gradient-text italic font-serif-cormorant">Elegance</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#0f1015] p-8 rounded-sm border border-[#2a2c35] flex flex-col justify-between space-y-6 shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#c5a059]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c5a059]" />
                  ))}
                </div>
                <p className="font-serif-cormorant italic text-lg text-[#e0ded8] leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#2a2c35]/60 flex items-center justify-between text-xs font-sans-montserrat">
                <div>
                  <p className="font-bold text-[#e0ded8]">{rev.author}</p>
                  <p className="text-[11px] text-[#c5a059]">{rev.source}</p>
                </div>
                <span className="text-[10px] text-[#6e6c67]">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION CALLOUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-sm overflow-hidden border border-[#c5a059]/40 bg-[#12141c] p-10 sm:p-16 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
              Secure Your Culinary Journey
            </span>
            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-[#e0ded8]">
              Reserve Your Table at <span className="gold-gradient-text">L'ÉLOQUENCE</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#a09e99] font-sans-montserrat leading-relaxed">
              Tables are available for booking up to 90 days in advance. For parties larger than 8, or for private room reservations, please contact our concierge team.
            </p>
            
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => setActiveView('reservations')}
                className="px-10 py-4 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.25em] font-semibold uppercase rounded-sm transition-all shadow-xl shadow-[#c5a059]/20 cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Begin Table Reservation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
