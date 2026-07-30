import React, { useState } from 'react';
import { MenuItem, PageView } from '../types';
import { FULL_MENU_ITEMS, TASTING_MENUS, IMAGES } from '../data/restaurantData';
import { Wine, Utensils, Check, Plus, Trash2, Calendar, Sparkles } from 'lucide-react';

interface MenuViewProps {
  setActiveView: (view: PageView) => void;
  onSelectDish: (dish: MenuItem) => void;
}

export const MenuView: React.FC<MenuViewProps> = ({ setActiveView, onSelectDish }) => {
  const [activeTab, setActiveTab] = useState<'tasting' | 'entree' | 'plat' | 'dessert' | 'cellar'>('tasting');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  
  // Custom Tasting Menu Planner State
  const [customPlanner, setCustomPlanner] = useState<MenuItem[]>([]);

  const togglePlannerDish = (dish: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (customPlanner.some(d => d.id === dish.id)) {
      setCustomPlanner(customPlanner.filter(d => d.id !== dish.id));
    } else {
      if (customPlanner.length < 5) {
        setCustomPlanner([...customPlanner, dish]);
      }
    }
  };

  const filteredDishes = FULL_MENU_ITEMS.filter((dish) => {
    // Tab filter
    if (activeTab !== 'tasting' && activeTab !== 'cellar' && dish.category !== activeTab) {
      return false;
    }
    // Dietary filter
    if (dietaryFilter !== 'all') {
      return dish.dietary.includes(dietaryFilter as any);
    }
    return true;
  });

  const totalCustomPrice = customPlanner.reduce((sum, d) => sum + d.price, 0);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
          Fine Gastronomie • F-6 Islamabad
        </span>
        <h1 className="font-serif-playfair text-4xl sm:text-6xl font-bold text-[#e0ded8]">
          The Menu & <span className="gold-gradient-text italic font-serif-cormorant">Cellar</span>
        </h1>
        <p className="text-xs sm:text-sm font-sans-montserrat text-[#a09e99] leading-relaxed font-light">
          Each dish is crafted around hyper-seasonal flora and mountain harvests, paired harmoniously with rare single-vineyard vintages from our cellar.
        </p>
      </div>

      {/* MENU CATEGORY TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#2a2c35] pb-4">
        {[
          { id: 'tasting', label: 'Grand Tasting Menus', french: 'Dégustation' },
          { id: 'entree', label: 'Les Entrées', french: 'Starters' },
          { id: 'plat', label: 'Les Plats Principaux', french: 'Mains' },
          { id: 'dessert', label: 'Les Desserts', french: 'Sweets' },
          { id: 'cellar', label: 'Sommelier\'s Cellar', french: 'Les Vins' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-3 text-xs font-sans-montserrat tracking-[0.2em] uppercase transition-all rounded-sm cursor-pointer ${
                isActive
                  ? 'bg-[#c5a059] text-[#0b0c10] font-semibold shadow-lg shadow-[#c5a059]/10'
                  : 'bg-[#12141c] text-[#a09e99] hover:text-[#e0ded8] border border-[#2a2c35]'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* DIETARY FILTER BAR (For Entree/Plat/Dessert) */}
      {activeTab !== 'tasting' && activeTab !== 'cellar' && (
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0f1015] p-4 rounded-sm border border-[#2a2c35]">
          <div className="flex items-center gap-2 text-xs text-[#a09e99] font-sans-montserrat">
            <Utensils className="w-4 h-4 text-[#c5a059]" />
            <span className="uppercase tracking-wider">Dietary Preferences:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Creations' },
              { id: 'vegetarian', label: 'Vegetarian' },
              { id: 'pescatarian', label: 'Pescatarian' },
              { id: 'gluten-free', label: 'Gluten-Free' },
              { id: 'chef-signature', label: 'Chef Signature' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setDietaryFilter(f.id)}
                className={`px-3 py-1.5 text-[11px] font-sans-montserrat tracking-wider uppercase rounded-sm cursor-pointer transition-colors ${
                  dietaryFilter === f.id
                    ? 'bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]'
                    : 'bg-[#181a22] text-[#8a8883] hover:text-[#e0ded8] border border-[#2a2c35]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 1: TASTING MENUS DISPLAY */}
      {activeTab === 'tasting' && (
        <div className="space-y-16">
          {TASTING_MENUS.map((menu) => (
            <div
              key={menu.id}
              className="bg-[#0f1015] border border-[#c5a059]/30 rounded-sm p-8 sm:p-12 shadow-2xl space-y-8"
            >
              {/* Menu Title Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#2a2c35] pb-6 gap-4">
                <div>
                  <span className="font-serif-cormorant italic text-lg text-[#c5a059]">
                    {menu.frenchTitle}
                  </span>
                  <h2 className="font-serif-playfair text-2xl sm:text-4xl font-bold text-[#e0ded8]">
                    {menu.title}
                  </h2>
                  <p className="text-xs text-[#a09e99] font-sans-montserrat mt-2 max-w-xl">
                    {menu.description}
                  </p>
                </div>

                <div className="text-left md:text-right space-y-1 shrink-0">
                  <div className="text-2xl font-serif-playfair font-bold text-[#c5a059]">
                    Rs. {menu.pricePerPerson.toLocaleString()} <span className="text-xs text-[#8a8883] font-normal font-sans-montserrat">/ guest</span>
                  </div>
                  <div className="text-xs text-[#a09e99] font-sans-montserrat">
                    + Rs. {menu.winePairingPrice.toLocaleString()} Sommelier Wine Pairing
                  </div>
                </div>
              </div>

              {/* Course Sequence List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                {menu.courses.map((course) => (
                  <div
                    key={course.courseNumber}
                    className="p-5 bg-[#0b0c10] border border-[#2a2c35] rounded-sm space-y-2 hover:border-[#c5a059]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs text-[#c5a059] font-sans-montserrat font-semibold uppercase tracking-widest">
                      <span>Act {course.courseNumber}</span>
                      <span className="font-serif-cormorant italic lowercase font-normal text-[#8a8883]">
                        {course.frenchName}
                      </span>
                    </div>

                    <h4 className="font-serif-playfair text-lg text-[#e0ded8] font-bold">
                      {course.dishName}
                    </h4>

                    <p className="text-xs text-[#8a8883] font-sans-montserrat leading-relaxed">
                      {course.description}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-[11px] text-[#c5a059] font-sans-montserrat border-t border-[#2a2c35]/40 mt-2">
                      <Wine className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Vintage Match: {course.wineMatch}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Action */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#2a2c35]">
                <span className="text-xs text-[#8a8883] font-sans-montserrat">
                  * Entire table participation required for multi-course tasting menus.
                </span>
                <button
                  onClick={() => setActiveView('reservations')}
                  className="px-8 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-semibold uppercase rounded-sm transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve This Tasting Menu</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* TAB 2: A LA CARTE DISH LIST (Entrees, Plats, Desserts) */}
      {(activeTab === 'entree' || activeTab === 'plat' || activeTab === 'dessert') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDishes.map((dish) => {
            const isAddedToPlanner = customPlanner.some(d => d.id === dish.id);

            return (
              <div
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className="group bg-[#0f1015] border border-[#2a2c35] hover:border-[#c5a059]/60 rounded-sm overflow-hidden transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer shadow-xl space-y-4"
              >
                <div className="flex gap-6">
                  {/* Thumbnail Image */}
                  <div className="w-28 h-28 shrink-0 rounded-sm overflow-hidden border border-[#2a2c35]">
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-serif-cormorant italic text-xs text-[#c5a059]">
                          {dish.frenchName}
                        </span>
                        <h3 className="font-serif-playfair text-xl font-bold text-[#e0ded8] group-hover:text-[#c5a059] transition-colors">
                          {dish.name}
                        </h3>
                      </div>
                      <span className="font-serif-playfair text-xl font-bold text-[#c5a059] shrink-0">
                        Rs. {dish.price.toLocaleString()}
                      </span>
                    </div>

                    <p className="text-xs text-[#8a8883] font-sans-montserrat line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>

                    {dish.winePairing && (
                      <p className="text-[11px] text-[#c5a059] font-sans-montserrat flex items-center gap-1 pt-1">
                        <Wine className="w-3 h-3" />
                        <span>Match: {dish.winePairing.name}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Planner Add Button */}
                <div className="pt-3 border-t border-[#2a2c35]/60 flex items-center justify-between text-xs font-sans-montserrat">
                  <span className="text-[10px] text-[#6e6c67] uppercase tracking-wider">
                    {dish.origin ? `From ${dish.origin}` : 'Seasonal Dish'}
                  </span>

                  <button
                    onClick={(e) => togglePlannerDish(dish, e)}
                    className={`px-3 py-1.5 rounded-sm text-[11px] font-medium tracking-wider uppercase transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isAddedToPlanner
                        ? 'bg-[#c5a059] text-[#0b0c10]'
                        : 'bg-[#181a22] text-[#c5a059] hover:bg-[#c5a059]/20 border border-[#c5a059]/40'
                    }`}
                  >
                    {isAddedToPlanner ? (
                      <>
                        <Check className="w-3 h-3" />
                        In Custom Plan
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" />
                        Add to Tasting Plan
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: SOMMELIER'S CELLAR DISPLAY */}
      {activeTab === 'cellar' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0f1015] p-8 sm:p-12 border border-[#c5a059]/30 rounded-sm">
            <div className="lg:col-span-5 rounded-sm overflow-hidden border border-[#2a2c35]">
              <img
                src={IMAGES.wineCellar}
                alt="Sommelier Cellar"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-sans-montserrat tracking-[0.3em] text-[#c5a059] uppercase font-semibold">
                The 1,800 Reference Vault
              </span>
              <h2 className="font-serif-playfair text-3xl font-bold text-[#e0ded8]">
                Grand Sommelier Pairings
              </h2>
              <p className="text-xs text-[#a09e99] font-sans-montserrat leading-relaxed">
                Our head sommelier curates monthly pairing trajectories featuring biodynamic small-grower Champagnes, pre-phylloxera old vine Grenache, and mature Premier Cru Chablis.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans-montserrat">
                <div className="p-4 bg-[#0b0c10] border border-[#2a2c35] rounded-sm space-y-1">
                  <p className="font-bold text-[#c5a059]">Classic Pairing (Rs. 10,000)</p>
                  <p className="text-[11px] text-[#8a8883]">6 curated regional estate vintages.</p>
                </div>
                <div className="p-4 bg-[#0b0c10] border border-[#2a2c35] rounded-sm space-y-1">
                  <p className="font-bold text-[#c5a059]">Grand Vintage Pairing (Rs. 20,000)</p>
                  <p className="text-[11px] text-[#8a8883]">Rare Grand Cru vintages (1990–2010).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING / BOTTOM CUSTOM TASTING PLANNER PANEL */}
      {customPlanner.length > 0 && (
        <div className="fixed bottom-6 left-4 right-4 max-w-4xl mx-auto z-40 bg-[#0f1015]/95 backdrop-blur-md border border-[#c5a059] p-4 sm:p-6 rounded-sm shadow-2xl animate-fadeIn">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] font-sans-montserrat tracking-widest text-[#c5a059] uppercase font-semibold flex items-center justify-center md:justify-start gap-1">
                <Sparkles className="w-3 h-3" />
                Your Custom Tasting Selection ({customPlanner.length} Dishes)
              </span>
              <div className="flex flex-wrap gap-2 pt-1 justify-center md:justify-start">
                {customPlanner.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 text-xs bg-[#181a22] text-[#e0ded8] px-2.5 py-1 rounded-sm border border-[#2a2c35]"
                  >
                    <span className="truncate max-w-[120px]">{item.name}</span>
                    <button
                      onClick={(e) => togglePlannerDish(item, e)}
                      className="text-[#6e6c67] hover:text-[#c5a059] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs font-sans-montserrat text-[#8a8883]">Estimated Menu Total</p>
                <p className="font-serif-playfair text-xl font-bold text-[#c5a059]">
                  Rs. {totalCustomPrice.toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => setActiveView('reservations')}
                className="px-6 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-sans-montserrat text-xs tracking-[0.2em] font-bold uppercase rounded-sm transition-colors cursor-pointer shadow-lg"
              >
                Book This Selection
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
