import React, { useState, useEffect } from 'react';
import { PageView, MenuItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { ReservationsView } from './components/ReservationsView';
import { StoryView } from './components/StoryView';
import { PrivateEventsView } from './components/PrivateEventsView';
import { InventoryView } from './components/InventoryView';
import { DishDetailModal } from './components/DishDetailModal';
import { NotificationModal } from './components/NotificationModal';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  
  // Modals state
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Cart state
  const [cart, setCart] = useState<{ dish: MenuItem; quantity: number }[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  const handleAddToCart = (dish: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prevCart.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { dish, quantity: 1 }];
    });
    setIsOrderModalOpen(true);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as { dish: MenuItem; quantity: number }[]
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.dish.id !== dishId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#e0ded8] flex flex-col font-sans-montserrat selection:bg-[#c5a059] selection:text-black">
      
      {/* Fixed Luxury Navigation Header */}
      <Header 
        activeView={activeView} 
        setActiveView={setActiveView} 
        cartCount={totalCartCount}
        onOpenNotificationModal={() => setIsNotificationModalOpen(true)}
        onOpenOrderModal={() => setIsOrderModalOpen(true)}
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
            onAddToCart={handleAddToCart}
            onOpenCheckout={() => setIsOrderModalOpen(true)}
            cartCount={totalCartCount}
          />
        )}

        {activeView === 'reservations' && (
          <ReservationsView 
            setActiveView={setActiveView} 
          />
        )}

        {activeView === 'inventory' && (
          <InventoryView 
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
        onAddToCart={handleAddToCart}
      />

      {/* Email Notification Status & Log Modal */}
      <NotificationModal 
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
      />

      {/* Food Order Checkout Modal */}
      <OrderModal 
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Footer */}
      <Footer setActiveView={setActiveView} />

    </div>
  );
}
