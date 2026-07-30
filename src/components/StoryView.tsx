import React, { useState } from 'react';
import { PageView } from '../types';
import { IMAGES, SUPPLIERS } from '../data/restaurantData';
import { Compass, Award, MapPin, Check, ArrowRight } from 'lucide-react';

interface StoryViewProps {
  setActiveView: (view: PageView) => void;
}

export const StoryView: React.FC<StoryViewProps> = ({ setActiveView }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setNewsletterEmail(''), 3000);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold flex items-center justify-center gap-2">
          <Compass className="w-4 h-4" />
          Heritage & Culinary Vision
        </span>
        <h1 className="font-serif-playfair text-4xl sm:text-6xl font-bold text-[#e0ded8]">
          The Art of <span className="gold-gradient-text italic font-serif-cormorant">Stillness</span>
        </h1>
        <p className="text-xs sm:text-sm font-sans-montserrat text-[#a09e99] leading-relaxed font-light">
          A story born in 1994 in Paris, refined over three decades to honor pure flavor, biodynamic soil, and poetic tranquility.
        </p>
      </div>

      {/* SECTION 1: HISTORY & INTERIOR */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 relative">
          <div className="rounded-sm overflow-hidden border border-[#c5a059]/30 shadow-2xl">
            <img
              src={IMAGES.aboutHero}
              alt="L'ÉLOQUENCE Interior Architecture"
              className="w-full h-[480px] object-cover"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-6 -right-6 w-48 h-48 rounded-sm overflow-hidden border-2 border-[#c5a059] shadow-2xl">
            <img
              src={IMAGES.vintageStore}
              alt="Storefront 1994"
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-sans-montserrat text-[#c5a059] uppercase tracking-widest font-semibold">
            EST. 1994 • PLACE VENDÔME
          </span>
          <h2 className="font-serif-playfair text-3xl font-bold text-[#e0ded8]">
            30 Years of Uncompromising Excellence
          </h2>
          <p className="text-xs sm:text-sm text-[#a09e99] font-sans-montserrat leading-relaxed font-light">
            Founded in a historic 18th-century private mansion, L'ÉLOQUENCE was established with a singular vision: to liberate haute cuisine from heavy sauces and theatrical excess, allowing natural flavors to speak with unadorned clarity.
          </p>
          <p className="text-xs text-[#8a8883] font-sans-montserrat leading-relaxed">
            In 2024, after a complete architectural restyling by acclaimed Parisian designer Camille Laurent, the dining room now features minimalist hand-carved limestone, warm oak paneling, and acoustic isolation designed to foster pure sensory contemplation.
          </p>
        </div>
      </section>

      {/* SECTION 2: EXECUTIVE CHEF JULIAN VANE */}
      <section className="bg-[#0f1015] border border-[#c5a059]/30 rounded-sm p-8 sm:p-16 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-sm overflow-hidden border border-[#c5a059]/40 shadow-xl">
              <img
                src={IMAGES.chefJulian}
                alt="Executive Chef Julian Vane"
                className="w-full h-[400px] object-cover object-top"
              />
            </div>
            <div className="text-center pt-2">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8]">Julian Vane</h3>
              <p className="text-xs text-[#c5a059] font-sans-montserrat uppercase tracking-widest">
                Executive Chef & Co-Owner
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-sans-montserrat text-[#c5a059] uppercase tracking-widest font-semibold flex items-center gap-2">
              <Award className="w-4 h-4 text-[#c5a059]" />
              The Craftsman Behind the Pass
            </span>

            <h2 className="font-serif-playfair text-3xl sm:text-4xl font-bold text-[#e0ded8]">
              "Purity is not the absence of complexity; it is the mastery over it."
            </h2>

            <blockquote className="font-serif-cormorant text-xl text-[#c5a059] italic leading-relaxed">
              "When you strip away the noise from a dish, what remains is the raw truth of the harvest. A single scallop, harvested at dawn, requires no disguise—only reverent heat and delicate balance."
            </blockquote>

            <p className="text-xs sm:text-sm text-[#a09e99] font-sans-montserrat leading-relaxed font-light">
              Trained under legendary masters in Paris and Tokyo, Chef Julian spent a decade exploring wild foraging and micro-biodynamics before taking the helm at L'ÉLOQUENCE. Under his stewardship, the restaurant earned its third Michelin star in record time.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 3: FARM TO TABLE SUPPLIERS */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
            Our Terroir Partners
          </span>
          <h2 className="font-serif-playfair text-3xl sm:text-4xl font-bold text-[#e0ded8]">
            Farm to Table <span className="gold-gradient-text italic font-serif-cormorant">Commitment</span>
          </h2>
          <p className="text-xs text-[#a09e99] font-sans-montserrat">
            We work exclusively with small independent growers, divers, and heritage foragers across France.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUPPLIERS.map((sup) => (
            <div
              key={sup.id}
              className="bg-[#0f1015] border border-[#2a2c35] rounded-sm overflow-hidden hover:border-[#c5a059]/50 transition-colors shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={sup.imageUrl}
                    alt={sup.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#0b0c10]/90 text-[#c5a059] text-[10px] font-sans-montserrat tracking-widest uppercase px-2.5 py-1 rounded-sm border border-[#c5a059]/30 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {sup.location}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <h4 className="font-serif-playfair text-lg font-bold text-[#e0ded8]">
                    {sup.name}
                  </h4>
                  <p className="text-xs text-[#c5a059] font-sans-montserrat font-medium">
                    {sup.produce}
                  </p>
                  <p className="text-xs text-[#8a8883] font-sans-montserrat leading-relaxed">
                    {sup.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: INNER CIRCLE NEWSLETTER */}
      <section className="bg-[#12141c] border border-[#c5a059]/30 rounded-sm p-8 sm:p-12 text-center space-y-6">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
            Exclusive Invitation
          </span>
          <h2 className="font-serif-playfair text-3xl font-bold text-[#e0ded8]">
            Join the L'ÉLOQUENCE Inner Circle
          </h2>
          <p className="text-xs text-[#a09e99] font-sans-montserrat leading-relaxed">
            Subscribers receive private priority seating releases, seasonal tasting menu previews, and invitations to exclusive sommelier wine dinners.
          </p>

          {subscribed ? (
            <div className="p-4 bg-[#c5a059]/20 border border-[#c5a059] text-[#c5a059] text-xs font-sans-montserrat rounded-sm flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>Welcome to the Inner Circle. Confirmation sent to your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your private email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-4 py-3 text-xs text-[#e0ded8] placeholder-[#6e6c67] rounded-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-semibold uppercase rounded-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
