export type PageView = 'home' | 'menu' | 'reservations' | 'story' | 'events' | 'inventory';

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

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: 'Meat & Seafood' | 'Spices & Grains' | 'Produce & Dairy' | 'Pantry & Asian Sauces' | 'Beverages & Cellar' | 'Packaging & Supplies';
  quantity: number;
  minReorderLevel: number;
  targetQuantity: number;
  unit: 'kg' | 'liters' | 'units' | 'packs' | 'bottles' | 'grams';
  unitCost: number; // in PKR Rs.
  supplier: string;
  location: string;
  lastRestocked: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  recipeLinks?: string[]; // IDs or names of menu items using this
}

export interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: 'Stock In' | 'Kitchen Usage' | 'Waste / Loss' | 'Adjustment';
  quantityChange: number;
  unit: string;
  reason: string;
  timestamp: string;
  performedBy: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierName: string;
  supplierEmail: string;
  createdDate: string;
  expectedDelivery: string;
  items: {
    itemId: string;
    itemName: string;
    quantity: number;
    unit: string;
    unitCost: number;
    totalCost: number;
  }[];
  totalAmount: number;
  status: 'Draft' | 'Sent' | 'Received' | 'Cancelled';
  notes?: string;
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
