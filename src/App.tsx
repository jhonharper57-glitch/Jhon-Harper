import React, { useState, useEffect } from 'react';
import { PageView, MenuItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { ReservationsView } from './components/ReservationsView';
import { StoryView } from './components/StoryView';
import { PrivateEventsView } from './components/PrivateEventsView';
import { DishDetailModal } from './components/DishDetailModal';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#e0ded8] flex flex-col font-sans-montserrat selection:bg-[#c5a059] selection:text-black">
      
      {/* Fixed Luxury Navigation Header */}
      <Header 
        activeView={activeView} 
        setActiveView={setActiveView} 
      />

      {/* Main Dynamic View Content */}
      <main className="flex-grow">
        {activeView === 'home' && (
          <HomeView 
            setActiveView={setActiveView} 
            onSelectDish={(dish) => setSelectedDish(dish)} 
          />
        )}

        {activeView === 'menu' && (
          <MenuView 
            setActiveView={setActiveView} 
            onSelectDish={(dish) => setSelectedDish(dish)} 
          />
        )}

        {activeView === 'reservations' && (
          <ReservationsView 
            setActiveView={setActiveView} 
          />
        )}

        {activeView === 'story' && (
          <StoryView 
            setActiveView={setActiveView} 
          />
        )}

        {activeView === 'events' && (
          <PrivateEventsView 
            setActiveView={setActiveView} 
          />
        )}
      </main>

      {/* Dish Inspection Detail Modal */}
      <DishDetailModal 
        dish={selectedDish} 
        onClose={() => setSelectedDish(null)} 
        onBookTable={() => setActiveView('reservations')} 
      />

      {/* Footer */}
      <Footer setActiveView={setActiveView} />

    </div>
  );
}
