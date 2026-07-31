import { InventoryItem, StockMovement, PurchaseOrder } from '../types';

export const INITIAL_INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: 'inv-001',
    sku: 'MEAT-MUT-01',
    name: 'Royal Prime Mutton Shank & Leg',
    category: 'Meat & Seafood',
    quantity: 45,
    minReorderLevel: 20,
    targetQuantity: 80,
    unit: 'kg',
    unitCost: 2400,
    supplier: 'Margalla Organic Farms, Rawalpindi',
    location: 'Cold Room A - Shelf 1',
    lastRestocked: '2026-07-28',
    status: 'In Stock',
    recipeLinks: ['Royal Mutton Karahi', 'Dum Pukht Mutton Biryani']
  },
  {
    id: 'inv-002',
    sku: 'MEAT-WAG-02',
    name: 'Sichuan Wagyu Beef Striploin A5',
    category: 'Meat & Seafood',
    quantity: 12,
    minReorderLevel: 15,
    targetQuantity: 40,
    unit: 'kg',
    unitCost: 8500,
    supplier: 'Highland Fine Meats Import',
    location: 'Cold Room A - Shelf 3',
    lastRestocked: '2026-07-25',
    status: 'Low Stock',
    recipeLinks: ['Sichuan Fiery Wagyu Beef', 'Black Pepper Wagyu Stir-Fry']
  },
  {
    id: 'inv-003',
    sku: 'GRAIN-RICE-01',
    name: 'Super Kernel Aged Basmati Rice',
    category: 'Spices & Grains',
    quantity: 150,
    minReorderLevel: 50,
    targetQuantity: 300,
    unit: 'kg',
    unitCost: 420,
    supplier: 'Punjab Golden Grains Estate',
    location: 'Dry Storage Room B - Bay 4',
    lastRestocked: '2026-07-20',
    status: 'In Stock',
    recipeLinks: ['Dum Pukht Mutton Biryani', 'Sichuan Crab Fried Rice']
  },
  {
    id: 'inv-004',
    sku: 'PANTRY-GHEE-01',
    name: 'Organic Pure Desi Ghee',
    category: 'Produce & Dairy',
    quantity: 28,
    minReorderLevel: 10,
    targetQuantity: 60,
    unit: 'kg',
    unitCost: 1850,
    supplier: 'Kaghan Valley Dairy Co-op',
    location: 'Dry Storage Room B - Bay 2',
    lastRestocked: '2026-07-26',
    status: 'In Stock',
    recipeLinks: ['Royal Mutton Karahi', 'Gulab Jamun Flambé']
  },
  {
    id: 'inv-005',
    sku: 'PANTRY-SPICE-SAF',
    name: 'Grade-A Saffron Threads (Iran/Kashmir)',
    category: 'Spices & Grains',
    quantity: 0.8,
    minReorderLevel: 0.5,
    targetQuantity: 2.5,
    unit: 'kg',
    unitCost: 450000,
    supplier: 'Silk Road Spice Traders',
    location: 'High-Value Safe Storage',
    lastRestocked: '2026-07-15',
    status: 'In Stock',
    recipeLinks: ['Dum Pukht Mutton Biryani', 'Kheer-e-Khas']
  },
  {
    id: 'inv-006',
    sku: 'CHINESE-PEPPER-01',
    name: 'Authentic Sichuan Red Peppercorns & Chili Oil',
    category: 'Pantry & Asian Sauces',
    quantity: 8,
    minReorderLevel: 15,
    targetQuantity: 35,
    unit: 'liters',
    unitCost: 1600,
    supplier: 'Chengdu Wok Direct Imports',
    location: 'Asian Pantry Shelf 2',
    lastRestocked: '2026-07-18',
    status: 'Low Stock',
    recipeLinks: ['Sichuan Fiery Wagyu Beef', 'Steamed Crystal Dim Sum']
  },
  {
    id: 'inv-007',
    sku: 'PANTRY-TRUFFLE-01',
    name: 'Piedmont Black Truffle Oil & Butter',
    category: 'Pantry & Asian Sauces',
    quantity: 4,
    minReorderLevel: 8,
    targetQuantity: 20,
    unit: 'liters',
    unitCost: 14500,
    supplier: 'EuroGourmet Import House',
    location: 'Cold Room B - Shelf 1',
    lastRestocked: '2026-07-12',
    status: 'Low Stock',
    recipeLinks: ['Truffle Edamame Dumplings']
  },
  {
    id: 'inv-008',
    sku: 'PROD-HERBS-01',
    name: 'Fresh Hydroponic Cilantro, Mint & Thai Basil',
    category: 'Produce & Dairy',
    quantity: 5,
    minReorderLevel: 10,
    targetQuantity: 25,
    unit: 'kg',
    unitCost: 350,
    supplier: 'Islamabad Green Hydro Farms',
    location: 'Produce Chiller - Box 2',
    lastRestocked: '2026-07-29',
    status: 'Low Stock',
    recipeLinks: ['Royal Mutton Karahi', 'Sichuan Fiery Wagyu Beef']
  },
  {
    id: 'inv-009',
    sku: 'BEV-TEA-01',
    name: 'High-Mountain Jasmine & Oolong Loose Tea',
    category: 'Beverages & Cellar',
    quantity: 18,
    minReorderLevel: 10,
    targetQuantity: 40,
    unit: 'kg',
    unitCost: 3200,
    supplier: 'Fujian Artisan Tea Estate',
    location: 'Tea & Cellar Vault',
    lastRestocked: '2026-07-22',
    status: 'In Stock',
    recipeLinks: ['Sommelier Cellar Tea Pairings']
  },
  {
    id: 'inv-010',
    sku: 'PKG-BOX-01',
    name: 'NK Luxury Gold Foil Takeaway Eco Boxes',
    category: 'Packaging & Supplies',
    quantity: 450,
    minReorderLevel: 200,
    targetQuantity: 1000,
    unit: 'units',
    unitCost: 85,
    supplier: 'EcoCraft Packaging Solutions',
    location: 'Packaging Depot Room C',
    lastRestocked: '2026-07-24',
    status: 'In Stock',
    recipeLinks: ['All Delivery Food Orders']
  }
];

export const INITIAL_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'sm-001',
    itemId: 'inv-001',
    itemName: 'Royal Prime Mutton Shank & Leg',
    type: 'Stock In',
    quantityChange: 50,
    unit: 'kg',
    reason: 'Weekly fresh livestock shipment received',
    timestamp: '2026-07-28 09:30 AM',
    performedBy: 'Sous Chef Tariq'
  },
  {
    id: 'sm-002',
    itemId: 'inv-002',
    itemName: 'Sichuan Wagyu Beef Striploin A5',
    type: 'Kitchen Usage',
    quantityChange: -8,
    unit: 'kg',
    reason: 'Dinner service orders (16 Wagyu Portions)',
    timestamp: '2026-07-29 09:45 PM',
    performedBy: 'Head Wok Master Chen'
  },
  {
    id: 'sm-003',
    itemId: 'inv-008',
    itemName: 'Fresh Hydroponic Cilantro, Mint & Thai Basil',
    type: 'Waste / Loss',
    quantityChange: -1.5,
    unit: 'kg',
    reason: 'Spoilage during heavy heatwave storage',
    timestamp: '2026-07-29 11:00 AM',
    performedBy: 'Kitchen Supervisor Ali'
  }
];

export const INITIAL_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: 'po-101',
    poNumber: 'NK-PO-2026-004',
    supplierName: 'Highland Fine Meats Import',
    supplierEmail: 'orders@highlandmeats.pk',
    createdDate: '2026-07-29',
    expectedDelivery: '2026-07-31',
    items: [
      {
        itemId: 'inv-002',
        itemName: 'Sichuan Wagyu Beef Striploin A5',
        quantity: 25,
        unit: 'kg',
        unitCost: 8500,
        totalCost: 212500
      }
    ],
    totalAmount: 212500,
    status: 'Sent',
    notes: 'Urgent restocking for upcoming private salon VIP dinner.'
  },
  {
    id: 'po-102',
    poNumber: 'NK-PO-2026-003',
    supplierName: 'Chengdu Wok Direct Imports',
    supplierEmail: 'supply@chengduwok.com',
    createdDate: '2026-07-27',
    expectedDelivery: '2026-08-01',
    items: [
      {
        itemId: 'inv-006',
        itemName: 'Authentic Sichuan Red Peppercorns & Chili Oil',
        quantity: 30,
        unit: 'liters',
        unitCost: 1600,
        totalCost: 48000
      }
    ],
    totalAmount: 48000,
    status: 'Sent',
    notes: 'Custom shipment including organic chili oil batch.'
  }
];
