import React, { useState } from 'react';
import { PageView } from '../types';
import { IMAGES } from '../data/restaurantData';
import { Wine, Users, Calendar, Sparkles, Check, Send } from 'lucide-react';

interface PrivateEventsViewProps {
  setActiveView: (view: PageView) => void;
}

export const PrivateEventsView: React.FC<PrivateEventsViewProps> = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '12',
    eventDate: '',
    eventType: 'Corporate Gala',
    budgetPerGuest: 'Rs. 25,000',
    notes: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/notify-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: formData.name,
          guestEmail: formData.email,
          guestPhone: formData.phone || '+92 300 1234567',
          guests: Number(formData.guests),
          date: formData.eventDate || new Date().toISOString().split('T')[0],
          time: '19:00',
          seatingArea: 'private-salon',
          occasion: formData.eventType,
          specialRequests: `Private Salon Request: ${formData.notes} | Budget: ${formData.budgetPerGuest}`,
          bookingRef: `EVENT-${Math.floor(10000 + Math.random() * 90000)}`
        })
      });
      setSubmitted(true);
    } catch (err) {
      console.log('Error submitting event request:', err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold flex items-center justify-center gap-2">
          <Wine className="w-4 h-4" />
          Bespoke Dining & Celebrations
        </span>
        <h1 className="font-serif-playfair text-4xl sm:text-6xl font-bold text-[#e0ded8]">
          Private Salons & <span className="gold-gradient-text italic font-serif-cormorant">Cellar</span>
        </h1>
        <p className="text-xs sm:text-sm font-sans-montserrat text-[#a09e99] leading-relaxed font-light">
          Host your private gala, corporate banquet, or intimate milestone celebration in our discreet historic salons.
        </p>
      </div>

      {/* SALONS DISPLAY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: 'Salon Pompadour',
            guests: 'Up to 24 Guests',
            desc: 'Wood-paneled private dining salon overlooking the gardens of Sector F-6.',
            img: IMAGES.aboutHero
          },
          {
            title: 'The Underground Cellar Vault',
            guests: 'Up to 12 Guests',
            desc: 'Dine surrounded by 1,800 rare vintages with personal master sommelier service.',
            img: IMAGES.wineCellar
          },
          {
            title: 'The Chef\'s Private Counter',
            guests: 'Up to 8 Guests',
            desc: 'Front row seats to Chef Julian Vane\'s pass with custom live-action tasting menu.',
            img: IMAGES.chefAtPass
          }
        ].map((salon, i) => (
          <div key={i} className="bg-[#0f1015] border border-[#2a2c35] hover:border-[#c5a059]/50 rounded-sm overflow-hidden shadow-xl transition-colors">
            <div className="h-56 overflow-hidden relative">
              <img src={salon.img} alt={salon.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 right-3 bg-[#0b0c10]/90 text-[#c5a059] text-[10px] font-sans-montserrat uppercase px-2.5 py-1 rounded-sm border border-[#c5a059]/30 flex items-center gap-1">
                <Users className="w-3 h-3" /> {salon.guests}
              </span>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8]">{salon.title}</h3>
              <p className="text-xs text-[#8a8883] font-sans-montserrat leading-relaxed">{salon.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* INQUIRY FORM */}
      <div className="bg-[#0f1015] border border-[#c5a059]/30 rounded-sm p-8 sm:p-12 shadow-2xl max-w-4xl mx-auto space-y-8">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-sans-montserrat text-[#c5a059] uppercase tracking-widest font-semibold">
            Concierge Inquiry
          </span>
          <h2 className="font-serif-playfair text-2xl sm:text-3xl font-bold text-[#e0ded8]">
            Request a Private Event Proposal
          </h2>
          <p className="text-xs text-[#a09e99] font-sans-montserrat">
            Our Private Dining Director will contact you within 12 hours with customized menu concepts.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lady Victoria Sterling"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="victoria@sterling.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Estimated Guests</label>
                <input
                  type="number"
                  min={6}
                  max={60}
                  required
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Target Event Date</label>
                <input
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Event Vision & Custom Requirements</label>
              <textarea
                rows={3}
                placeholder="Mention desired wine pairing level, dietary restrictions, speech equipment, floral decor..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-bold uppercase rounded-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Event Proposal Request</span>
            </button>
          </form>
        ) : (
          <div className="p-8 bg-[#14161f] border border-[#c5a059] rounded-sm text-center space-y-4 animate-fadeIn">
            <Check className="w-10 h-10 text-[#c5a059] mx-auto" />
            <h3 className="font-serif-playfair text-2xl font-bold text-[#e0ded8]">Proposal Request Received</h3>
            <p className="text-xs font-sans-montserrat text-[#a09e99]">
              Thank you, {formData.name}. Our Private Dining Concierge has received your event details for {formData.guests} guests on {formData.eventDate || 'your selected date'}.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 bg-[#c5a059] text-[#0b0c10] font-sans-montserrat text-xs uppercase font-semibold rounded-sm cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
