import React from 'react';
import { MenuItem } from '../types';
import { X, Sparkles, Wine, MapPin, CheckCircle, Calendar } from 'lucide-react';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onBookTable: () => void;
  onAddToCart?: (dish: MenuItem) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({ dish, onClose, onBookTable, onAddToCart }) => {
  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-[#0f1015] border border-[#c5a059]/40 rounded-sm overflow-hidden shadow-2xl text-[#e0ded8] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-[#c5a059] hover:text-[#0b0c10] text-[#e0ded8] rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={dish.imageUrl}
            alt={dish.name}
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1015] via-[#0f1015]/40 to-transparent"></div>
          
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="font-serif-cormorant italic text-lg text-[#c5a059]">
                {dish.subName || dish.frenchName}
              </span>
              <h2 className="font-serif-playfair text-2xl sm:text-3xl font-bold text-[#e0ded8] mt-1">
                {dish.name}
              </h2>
            </div>
            <span className="font-serif-playfair text-xl sm:text-2xl font-semibold text-[#c5a059] bg-[#0b0c10]/80 px-4 py-1.5 rounded-sm border border-[#c5a059]/30">
              Rs. {dish.price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Badges & Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {dish.origin && (
              <span className="inline-flex items-center gap-1 text-[11px] font-sans-montserrat tracking-wider uppercase text-[#c5a059] bg-[#c5a059]/10 px-3 py-1 rounded-sm border border-[#c5a059]/30">
                <MapPin className="w-3 h-3" />
                Origin: {dish.origin}
              </span>
            )}
            {dish.dietary.map((tag) => (
              <span 
                key={tag}
                className="inline-flex items-center gap-1 text-[11px] font-sans-montserrat tracking-wider uppercase text-[#e0ded8] bg-[#2a2c35]/60 px-3 py-1 rounded-sm border border-[#2a2c35]"
              >
                <CheckCircle className="w-3 h-3 text-[#c5a059]" />
                {tag.replace('-', ' ')}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <h4 className="font-sans-montserrat text-xs tracking-[0.2em] text-[#c5a059] uppercase mb-2 font-semibold">
              The Culinary Creation
            </h4>
            <p className="text-sm font-sans-montserrat text-[#a09e99] leading-relaxed">
              {dish.description}
            </p>
          </div>

          {/* Key Ingredients */}
          <div>
            <h4 className="font-sans-montserrat text-xs tracking-[0.2em] text-[#c5a059] uppercase mb-2 font-semibold">
              Primary Artistry Ingredients
            </h4>
            <div className="flex flex-wrap gap-2">
              {dish.ingredients.map((ing, idx) => (
                <span 
                  key={idx}
                  className="text-xs bg-[#181a22] text-[#e0ded8] px-3 py-1.5 rounded-sm border border-[#2a2c35]"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Wine Pairing Recommendation */}
          {dish.winePairing && (
            <div className="p-4 bg-[#14161f] border border-[#c5a059]/30 rounded-sm space-y-2">
              <div className="flex items-center gap-2 text-[#c5a059]">
                <Wine className="w-4 h-4" />
                <span className="font-sans-montserrat text-xs tracking-[0.2em] uppercase font-bold">
                  Sommelier's Recommended Vintage Match
                </span>
              </div>
              <p className="font-serif-playfair text-lg text-[#e0ded8] font-semibold">
                {dish.winePairing.name} ({dish.winePairing.vintage})
              </p>
              <p className="text-xs text-[#8a8883] italic font-serif-cormorant text-sm">
                {dish.winePairing.region}
              </p>
              <p className="text-xs text-[#a09e99] pt-1">
                "{dish.winePairing.note}"
              </p>
            </div>
          )}

          {/* Modal Action Buttons */}
          <div className="pt-4 border-t border-[#2a2c35] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#6e6c67] font-sans-montserrat">
              * Included in the seasonal Grand Tasting selection.
            </p>
            
            <button
              onClick={() => {
                onClose();
                onBookTable();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-medium uppercase rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Table For This Dish</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
