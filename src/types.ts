export type PageView = 'home' | 'menu' | 'reservations' | 'story' | 'events';

export interface MenuItem {
  id: string;
  name: string;
  subName?: string;
  frenchName?: string;
  category: 'tasting' | 'entree' | 'plat' | 'dessert' | 'wine' | 'pakistani' | 'chinese';
  cuisine?: 'pakistani' | 'chinese' | 'international' | 'signature';
  description: string;
  ingredients: string[];
  price: number;
  imageUrl: string;
  dietary: ('vegetarian' | 'pescatarian' | 'gluten-free' | 'chef-signature' | 'halal')[];
  winePairing?: {
    name: string;
    vintage: string;
    region: string;
    note: string;
  };
  calories?: number;
  origin?: string;
}

export interface TastingMenu {
  id: string;
  title: string;
  subTitle?: string;
  frenchTitle?: string;
  coursesCount: number;
  pricePerPerson: number;
  winePairingPrice: number;
  description: string;
  courses: {
    courseNumber: number;
    dishName: string;
    subName?: string;
    frenchName?: string;
    description: string;
    wineMatch: string;
  }[];
}

export interface ReservationData {
  guests: number;
  date: string;
  time: string;
  seatingArea: 'main-dining' | 'chefs-counter' | 'private-salon' | 'garden-terrace';
  winePairing: 'none' | 'classic' | 'reserve' | 'grand-vintage' | 'botanical';
  occasion: string;
  dietaryNotes: string;
  specialRequests: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  bookingRef?: string;
}

export interface SupplierPartner {
  id: string;
  name: string;
  location: string;
  produce: string;
  description: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  source: string;
  rating: number;
  quote: string;
  date: string;
}
