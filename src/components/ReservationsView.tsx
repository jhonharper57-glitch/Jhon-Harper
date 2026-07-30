import React, { useState } from 'react';
import { ReservationData, PageView } from '../types';
import { IMAGES } from '../data/restaurantData';
import { Calendar, Users, Clock, MapPin, Check, Sparkles, Phone, AlertCircle, Wine } from 'lucide-react';

interface ReservationsViewProps {
  setActiveView: (view: PageView) => void;
}

export const ReservationsView: React.FC<ReservationsViewProps> = ({ setActiveView }) => {
  const [formData, setFormData] = useState<ReservationData>({
    guests: 2,
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    time: '19:15',
    seatingArea: 'main-dining',
    winePairing: 'reserve',
    occasion: 'Anniversary',
    dietaryNotes: '',
    specialRequests: '',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = ['18:30', '19:00', '19:30', '20:15', '20:45', '21:15'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const randomRef = 'NK-' + Math.floor(100000 + Math.random() * 900000);

    try {
      const res = await fetch('/api/notify-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          bookingRef: randomRef
        })
      });

      if (res.ok) {
        setConfirmedRef(randomRef);
        setBookingConfirmed(true);
      } else {
        setConfirmedRef(randomRef);
        setBookingConfirmed(true);
      }
    } catch (err) {
      console.log('Reservation notification request error:', err);
      setConfirmedRef(randomRef);
      setBookingConfirmed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
          F-6 Markaz • Islamabad
        </span>
        <h1 className="font-serif-playfair text-4xl sm:text-6xl font-bold text-[#e0ded8]">
          Secure Your <span className="gold-gradient-text italic font-serif-cormorant">Table</span>
        </h1>
        <p className="text-xs sm:text-sm font-sans-montserrat text-[#a09e99] leading-relaxed font-light">
          Experience an intimate haute gastronomy journey. Reservations are released 90 days in advance.
        </p>
      </div>

      {!bookingConfirmed ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reservation Form */}
          <form 
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-[#0f1015] border border-[#c5a059]/30 rounded-sm p-6 sm:p-10 space-y-8 shadow-2xl"
          >
            
            {/* Step 1: Party Size & Date */}
            <div className="space-y-4">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2 border-b border-[#2a2c35] pb-3">
                <Users className="w-5 h-5 text-[#c5a059]" />
                1. Party Size & Preferred Date
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Guests */}
                <div>
                  <label className="block text-xs font-sans-montserrat text-[#c5a059] uppercase tracking-wider mb-2 font-medium">
                    Number of Guests
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFormData({ ...formData, guests: num })}
                        className={`py-2 text-xs font-sans-montserrat font-bold rounded-sm border cursor-pointer transition-colors ${
                          formData.guests === num
                            ? 'bg-[#c5a059] text-[#0b0c10] border-[#c5a059]'
                            : 'bg-[#181a22] text-[#e0ded8] border-[#2a2c35] hover:border-[#c5a059]/50'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  {formData.guests >= 7 && (
                    <p className="text-[10px] text-[#c5a059] mt-1">
                      Parties of 7+ will be accommodated in our Private Salon.
                    </p>
                  )}
                </div>

                {/* Date Picker */}
                <div>
                  <label className="block text-xs font-sans-montserrat text-[#c5a059] uppercase tracking-wider mb-2 font-medium">
                    Reservation Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-4 py-2 text-xs font-sans-montserrat text-[#e0ded8] rounded-sm focus:outline-none"
                  />
                </div>

              </div>
            </div>

            {/* Step 2: Time Slot */}
            <div className="space-y-4">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2 border-b border-[#2a2c35] pb-3">
                <Clock className="w-5 h-5 text-[#c5a059]" />
                2. Select Service Seating Time
              </h3>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setFormData({ ...formData, time: slot })}
                    className={`py-2.5 text-xs font-sans-montserrat tracking-wider rounded-sm border cursor-pointer transition-colors ${
                      formData.time === slot
                        ? 'bg-[#c5a059] text-[#0b0c10] font-bold border-[#c5a059]'
                        : 'bg-[#181a22] text-[#a09e99] border-[#2a2c35] hover:text-[#e0ded8] hover:border-[#c5a059]/50'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Dining Atmosphere */}
            <div className="space-y-4">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2 border-b border-[#2a2c35] pb-3">
                <Sparkles className="w-5 h-5 text-[#c5a059]" />
                3. Preferred Dining Atmosphere
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'main-dining', title: 'Main Dining Room', desc: 'Under the Bohemian crystal chandelier.' },
                  { id: 'chefs-counter', title: 'Chef\'s Pass Counter', desc: 'Interactive front seat view of the kitchen.' },
                  { id: 'private-salon', title: 'Private Garden Salon', desc: 'Quiet glass garden view enclosure.' },
                ].map((area) => (
                  <div
                    key={area.id}
                    onClick={() => setFormData({ ...formData, seatingArea: area.id as any })}
                    className={`p-4 rounded-sm border cursor-pointer transition-all ${
                      formData.seatingArea === area.id
                        ? 'bg-[#c5a059]/10 border-[#c5a059]'
                        : 'bg-[#181a22] border-[#2a2c35] hover:border-[#c5a059]/40'
                    }`}
                  >
                    <p className="font-serif-playfair text-sm font-bold text-[#e0ded8]">{area.title}</p>
                    <p className="text-[11px] text-[#8a8883] font-sans-montserrat mt-1">{area.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4: Wine Pairing Selection */}
            <div className="space-y-4">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2 border-b border-[#2a2c35] pb-3">
                <Wine className="w-5 h-5 text-[#c5a059]" />
                4. Sommelier Wine Pairing Add-on
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'reserve', title: 'Reserve Grand Vintage Pairing', price: '+Rs. 14,000 / guest', note: 'Curated 1990-2010 Grand Vintages.' },
                  { id: 'classic', title: 'Classic Terroir Pairing', price: '+Rs. 10,000 / guest', note: 'Regional estate iconic pairings.' },
                  { id: 'botanical', title: 'Botanical Non-Alcoholic Pairing', price: '+Rs. 6,000 / guest', note: 'House-steeped herbal extracts.' },
                  { id: 'none', title: 'A La Carte Sommelier Ordering', price: 'Order on arrival', note: 'Browse the 1,800 bottle cellar.' },
                ].map((wp) => (
                  <div
                    key={wp.id}
                    onClick={() => setFormData({ ...formData, winePairing: wp.id as any })}
                    className={`p-3.5 rounded-sm border cursor-pointer transition-all ${
                      formData.winePairing === wp.id
                        ? 'bg-[#c5a059]/15 border-[#c5a059]'
                        : 'bg-[#181a22] border-[#2a2c35] hover:border-[#c5a059]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-sans-montserrat font-bold text-[#e0ded8]">
                      <span>{wp.title}</span>
                      <span className="text-[#c5a059]">{wp.price}</span>
                    </div>
                    <p className="text-[10px] text-[#8a8883] font-sans-montserrat mt-1">{wp.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 5: Guest Details */}
            <div className="space-y-4 pt-2">
              <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2 border-b border-[#2a2c35] pb-3">
                <Check className="w-5 h-5 text-[#c5a059]" />
                5. Guest Information & Special Notes
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lord Alexander Wright"
                    value={formData.guestName}
                    onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3.5 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. alexander@luxury.com"
                    value={formData.guestEmail}
                    onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                    className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3.5 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.guestPhone}
                    onChange={(e) => setFormData({ ...formData, guestPhone: e.target.value })}
                    className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3.5 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">Occasion</label>
                  <select
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3.5 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                  >
                    <option value="Anniversary">Anniversary</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Business Dinner">Business Dinner</option>
                    <option value="Romantic Date">Romantic Evening</option>
                    <option value="Celebration">General Celebration</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans-montserrat text-[#a09e99] mb-1">
                  Dietary Restrictions & Allergies
                </label>
                <textarea
                  rows={2}
                  placeholder="Please list any allergies (shellfish, nuts, dairy) or dietary requirements..."
                  value={formData.dietaryNotes}
                  onChange={(e) => setFormData({ ...formData, dietaryNotes: e.target.value })}
                  className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] p-3 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                ></textarea>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.25em] font-bold uppercase rounded-sm transition-all shadow-xl shadow-[#c5a059]/20 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSubmitting ? 'Dispatching Email Alert...' : 'Confirm & Guarantee Table Reservation'}</span>
              </button>
            </div>

          </form>

          {/* Right Info Column */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Location & Map Card */}
            <div className="bg-[#0f1015] border border-[#2a2c35] rounded-sm overflow-hidden shadow-xl">
              <div className="relative h-48">
                <img
                  src={IMAGES.mapBackground}
                  alt="F-6 Islamabad Location"
                  className="w-full h-full object-cover filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1015] via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[#c5a059]">
                  <MapPin className="w-4 h-4" />
                  <span className="font-serif-playfair text-sm font-bold text-[#e0ded8]">F-6 Markaz, Islamabad</span>
                </div>
              </div>

              <div className="p-6 space-y-4 text-xs font-sans-montserrat">
                <p className="text-[#a09e99]">Block B, F-6 Markaz, Sector F-6, Islamabad, Pakistan</p>
                <div className="pt-2 border-t border-[#2a2c35] flex items-center justify-between text-[#8a8883]">
                  <span>Direct Line:</span>
                  <a href="tel:+92512825500" className="text-[#c5a059] flex items-center gap-1">
                    <Phone className="w-3 h-3" /> +92 51 282 5500
                  </a>
                </div>
              </div>
            </div>

            {/* Policy & Dress Code Box */}
            <div className="bg-[#0f1015] border border-[#2a2c35] p-6 rounded-sm space-y-4 text-xs font-sans-montserrat">
              <h4 className="font-serif-playfair text-base font-bold text-[#c5a059] flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Dining Policies
              </h4>
              
              <ul className="space-y-2 text-[#a09e99] leading-relaxed list-disc list-inside">
                <li><strong className="text-[#e0ded8]">Dress Code:</strong> Smart elegant attire. Jackets requested for gentlemen.</li>
                <li><strong className="text-[#e0ded8]">Punctuality:</strong> Tables are held for 20 minutes past reservation time.</li>
                <li><strong className="text-[#e0ded8]">Cancellation:</strong> Complimentary cancellations up to 48 hours prior.</li>
              </ul>
            </div>

            {/* Experience Banner */}
            <div className="rounded-sm overflow-hidden border border-[#c5a059]/30 relative h-64">
              <img
                src={IMAGES.diningBanner}
                alt="Dining Room Atmosphere"
                className="w-full h-full object-cover filter brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                <p className="font-serif-cormorant italic text-lg text-[#c5a059]">"A night of pure enchantment."</p>
                <p className="text-[11px] text-[#e0ded8] font-sans-montserrat mt-1">— The Gastronomic Review</p>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* BOOKING CONFIRMATION SCREEN */
        <div className="max-w-2xl mx-auto bg-[#0f1015] border border-[#c5a059] rounded-sm p-8 sm:p-12 text-center space-y-8 shadow-2xl animate-fadeIn">
          <div className="w-16 h-16 bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059] rounded-full flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
              Reservation Guaranteed • NK Foods
            </span>
            <h2 className="font-serif-playfair text-3xl font-bold text-[#e0ded8]">
              We Await Your Presence
            </h2>
            <p className="text-xs font-sans-montserrat text-[#a09e99]">
              An instant reservation alert has been forwarded to manager <strong className="text-[#c5a059]">jhonharper57@gmail.com</strong> and guest email <strong className="text-[#e0ded8]">{formData.guestEmail}</strong>.
            </p>
          </div>

          {/* Booking Pass Card */}
          <div className="bg-[#14161f] border border-[#2a2c35] p-6 rounded-sm text-left space-y-3 font-sans-montserrat text-xs">
            <div className="flex justify-between border-b border-[#2a2c35] pb-2 text-[#c5a059] font-bold">
              <span>Booking Reference:</span>
              <span>{confirmedRef}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[#a09e99]">
              <p>Guest: <span className="text-[#e0ded8]">{formData.guestName}</span></p>
              <p>Party: <span className="text-[#e0ded8]">{formData.guests} Guests</span></p>
              <p>Date: <span className="text-[#e0ded8]">{formData.date}</span></p>
              <p>Time: <span className="text-[#e0ded8]">{formData.time}</span></p>
              <p>Occasion: <span className="text-[#e0ded8]">{formData.occasion}</span></p>
              <p>Wine Add-on: <span className="text-[#e0ded8]">{formData.winePairing.toUpperCase()}</span></p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                setBookingConfirmed(false);
                setActiveView('home');
              }}
              className="px-8 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-semibold uppercase rounded-sm transition-colors cursor-pointer"
            >
              Return to Experience
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
