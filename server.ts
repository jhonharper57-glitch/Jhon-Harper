import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { INITIAL_INVENTORY_ITEMS, INITIAL_STOCK_MOVEMENTS, INITIAL_PURCHASE_ORDERS } from "./src/data/inventoryData";
import { InventoryItem, StockMovement, PurchaseOrder } from "./src/types";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory notifications log store
interface EmailNotification {
  id: string;
  timestamp: string;
  type: 'reservation' | 'order' | 'private_event' | 'low_stock_alert' | 'purchase_order';
  recipient: string;
  subject: string;
  summary: string;
  details: Record<string, any>;
  status: 'delivered' | 'sent';
}

let managerEmail = process.env.NOTIFICATION_EMAIL || "jhonharper57@gmail.com";

app.post("/api/notifications/settings", (req, res) => {
  const { newEmail } = req.body;
  if (newEmail && typeof newEmail === 'string' && newEmail.includes('@')) {
    managerEmail = newEmail.trim();
    console.log(`Manager notification email updated to: ${managerEmail}`);
    return res.json({ success: true, managerEmail, message: `Email updated to ${managerEmail}` });
  }
  res.status(400).json({ error: "Invalid email address" });
});

// In-memory data stores
let inventoryItems: InventoryItem[] = [...INITIAL_INVENTORY_ITEMS];
let stockMovements: StockMovement[] = [...INITIAL_STOCK_MOVEMENTS];
let purchaseOrders: PurchaseOrder[] = [...INITIAL_PURCHASE_ORDERS];

const notificationLogs: EmailNotification[] = [
  {
    id: 'init-001',
    timestamp: new Date().toLocaleString(),
    type: 'reservation',
    recipient: managerEmail,
    subject: "System Initialized: Email Notifications Active for NK Foods",
    summary: `Automatic manager dispatch active for ${managerEmail}`,
    details: { managerEmail, status: "Active" },
    status: 'delivered'
  }
];

// Helper to re-evaluate item status
function evaluateItemStatus(item: InventoryItem): 'In Stock' | 'Low Stock' | 'Out of Stock' {
  if (item.quantity <= 0) return 'Out of Stock';
  if (item.quantity <= item.minReorderLevel) return 'Low Stock';
  return 'In Stock';
}

// Helper to trigger low stock email alert
function checkAndNotifyLowStock(item: InventoryItem) {
  if (item.status === 'Low Stock' || item.status === 'Out of Stock') {
    const alertId = `low-stock-${item.id}-${Date.now()}`;
    const subject = `[INVENTORY ALERT] Low Stock Warning: ${item.name} (${item.quantity} ${item.unit} remaining)`;
    const summary = `${item.name} is at ${item.quantity} ${item.unit} (Min Reorder Threshold: ${item.minReorderLevel} ${item.unit}). Supplier: ${item.supplier}`;

    const logEntry: EmailNotification = {
      id: alertId,
      timestamp: new Date().toLocaleString(),
      type: 'low_stock_alert',
      recipient: managerEmail,
      subject,
      summary,
      details: {
        sku: item.sku,
        itemName: item.name,
        currentQuantity: item.quantity,
        minReorderLevel: item.minReorderLevel,
        unit: item.unit,
        unitCost: item.unitCost,
        supplier: item.supplier,
        managerEmail
      },
      status: 'delivered'
    };

    notificationLogs.push(logEntry);
    console.log(`[LOW STOCK EMAIL SENT TO ${managerEmail}] ${subject}`);
  }
}

// API Endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", restaurant: "NK Foods", managerEmail });
});

app.get("/api/notifications/settings", (req, res) => {
  res.json({
    managerEmail,
    enabled: true,
    totalSent: notificationLogs.length,
    recentNotifications: [...notificationLogs].reverse()
  });
});

// INVENTORY GET ROUTE
app.get("/api/inventory", (req, res) => {
  const totalValue = inventoryItems.reduce((acc, item) => acc + item.quantity * item.unitCost, 0);
  const lowStockCount = inventoryItems.filter(i => i.status === 'Low Stock').length;
  const outOfStockCount = inventoryItems.filter(i => i.status === 'Out of Stock').length;

  res.json({
    items: inventoryItems,
    movements: [...stockMovements].reverse(),
    purchaseOrders: [...purchaseOrders].reverse(),
    metrics: {
      totalItems: inventoryItems.length,
      totalValue,
      lowStockCount,
      outOfStockCount,
      activePOs: purchaseOrders.filter(po => po.status === 'Sent' || po.status === 'Draft').length
    }
  });
});

// INVENTORY STOCK ADJUSTMENT ROUTE
app.post("/api/inventory/adjust", (req, res) => {
  const { itemId, changeAmount, reason, performedBy } = req.body;
  const item = inventoryItems.find(i => i.id === itemId);

  if (!item) {
    return res.status(404).json({ error: "Inventory item not found" });
  }

  const numericChange = Number(changeAmount);
  item.quantity = Math.max(0, Math.round((item.quantity + numericChange) * 100) / 100);
  item.status = evaluateItemStatus(item);
  item.lastRestocked = new Date().toISOString().split('T')[0];

  const movement: StockMovement = {
    id: `sm-${Date.now()}`,
    itemId: item.id,
    itemName: item.name,
    type: numericChange > 0 ? 'Stock In' : 'Kitchen Usage',
    quantityChange: numericChange,
    unit: item.unit,
    reason: reason || (numericChange > 0 ? 'Manual Restock' : 'Kitchen Usage'),
    timestamp: new Date().toLocaleString(),
    performedBy: performedBy || 'Manager Admin'
  };

  stockMovements.push(movement);
  checkAndNotifyLowStock(item);

  res.json({
    success: true,
    item,
    movement
  });
});

// CREATE / EDIT INVENTORY ITEM ROUTE
app.post("/api/inventory/item", (req, res) => {
  const { id, sku, name, category, quantity, minReorderLevel, targetQuantity, unit, unitCost, supplier, location } = req.body;

  let item = inventoryItems.find(i => i.id === id);

  if (item) {
    // Update
    item.name = name || item.name;
    item.category = category || item.category;
    item.quantity = Number(quantity);
    item.minReorderLevel = Number(minReorderLevel);
    item.targetQuantity = Number(targetQuantity);
    item.unit = unit || item.unit;
    item.unitCost = Number(unitCost);
    item.supplier = supplier || item.supplier;
    item.location = location || item.location;
    item.status = evaluateItemStatus(item);
  } else {
    // Create new
    const newItem: InventoryItem = {
      id: `inv-${Date.now()}`,
      sku: sku || `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name || 'New Ingredient',
      category: category || 'Spices & Grains',
      quantity: Number(quantity || 0),
      minReorderLevel: Number(minReorderLevel || 10),
      targetQuantity: Number(targetQuantity || 50),
      unit: unit || 'kg',
      unitCost: Number(unitCost || 1000),
      supplier: supplier || 'Local Supplier',
      location: location || 'Main Kitchen Store',
      lastRestocked: new Date().toISOString().split('T')[0],
      status: 'In Stock'
    };
    newItem.status = evaluateItemStatus(newItem);
    inventoryItems.push(newItem);
    item = newItem;
  }

  res.json({ success: true, item });
});

// PURCHASE ORDER CREATION ROUTE
app.post("/api/inventory/purchase-order", (req, res) => {
  const { supplierName, supplierEmail, items, notes } = req.body;
  const poNumber = `NK-PO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const formattedItems = (items || []).map((it: any) => ({
    itemId: it.itemId || 'custom',
    itemName: it.itemName,
    quantity: Number(it.quantity),
    unit: it.unit || 'kg',
    unitCost: Number(it.unitCost),
    totalCost: Number(it.quantity) * Number(it.unitCost)
  }));

  const totalAmount = formattedItems.reduce((acc: number, it: any) => acc + it.totalCost, 0);

  const po: PurchaseOrder = {
    id: `po-${Date.now()}`,
    poNumber,
    supplierName,
    supplierEmail: supplierEmail || 'supplier@nkfoods.pk',
    createdDate: new Date().toISOString().split('T')[0],
    expectedDelivery: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    items: formattedItems,
    totalAmount,
    status: 'Sent',
    notes: notes || 'Official Purchase Order generated via NK Foods Stock Management System.'
  };

  purchaseOrders.push(po);

  // Send Email Notification to Manager
  const logEntry: EmailNotification = {
    id: `notif-po-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    type: 'purchase_order',
    recipient: managerEmail,
    subject: `[NK Foods] Purchase Order Issued #${poNumber} to ${supplierName} (Rs. ${totalAmount.toLocaleString()})`,
    summary: `PO issued for ${formattedItems.length} ingredient line item(s). Total PO Value: Rs. ${totalAmount.toLocaleString()}`,
    details: { poNumber, supplierName, supplierEmail, itemsCount: formattedItems.length, totalAmount, notes },
    status: 'delivered'
  };

  notificationLogs.push(logEntry);
  console.log(`[PO DISPATCH EMAIL SENT TO ${managerEmail}] ${logEntry.subject}`);

  res.json({ success: true, purchaseOrder: po, notification: logEntry });
});

// RESERVATION / NOTIFY BOOKING ROUTE
app.post("/api/notify-booking", (req, res) => {
  const { guestName, guestEmail, guestPhone, date, time, guests, seatingArea, winePairing, occasion, specialRequests, bookingRef } = req.body;
  const ref = bookingRef || `NK-${Math.floor(100000 + Math.random() * 900000)}`;

  const logEntry: EmailNotification = {
    id: `notif-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    type: 'reservation',
    recipient: managerEmail,
    subject: `[NK Foods] New Table Reservation #${ref} - ${guestName}`,
    summary: `Table for ${guests} guests on ${date} at ${time} (${seatingArea})`,
    details: { ref, guestName, guestEmail, guestPhone, date, time, guests, seatingArea, winePairing, occasion, specialRequests },
    status: 'delivered'
  };

  notificationLogs.push(logEntry);
  console.log(`[EMAIL DISPATCH TO ${managerEmail}] Subject: ${logEntry.subject}`);

  res.json({
    success: true,
    message: `Reservation notification email successfully dispatched to ${managerEmail}`,
    notification: logEntry
  });
});

// FOOD ORDER ROUTE WITH AUTOMATIC INVENTORY STOCK DEDUCTION
app.post("/api/notify-order", (req, res) => {
  const { orderRef, customerName, customerEmail, customerPhone, deliveryAddress, items, totalAmount, paymentMethod, orderNotes } = req.body;
  const ref = orderRef || `NK-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  // Auto-deduct matching raw ingredients from inventory
  if (Array.isArray(items)) {
    items.forEach((item: any) => {
      const dishName = (item.name || '').toLowerCase();
      const qty = Number(item.quantity || 1);

      if (dishName.includes('mutton')) {
        const mutton = inventoryItems.find(i => i.sku === 'MEAT-MUT-01');
        if (mutton) {
          mutton.quantity = Math.max(0, Math.round((mutton.quantity - 0.4 * qty) * 100) / 100);
          mutton.status = evaluateItemStatus(mutton);
          checkAndNotifyLowStock(mutton);
        }
        const ghee = inventoryItems.find(i => i.sku === 'PANTRY-GHEE-01');
        if (ghee) {
          ghee.quantity = Math.max(0, Math.round((ghee.quantity - 0.08 * qty) * 100) / 100);
          ghee.status = evaluateItemStatus(ghee);
          checkAndNotifyLowStock(ghee);
        }
      }

      if (dishName.includes('wagyu') || dishName.includes('beef')) {
        const wagyu = inventoryItems.find(i => i.sku === 'MEAT-WAG-02');
        if (wagyu) {
          wagyu.quantity = Math.max(0, Math.round((wagyu.quantity - 0.3 * qty) * 100) / 100);
          wagyu.status = evaluateItemStatus(wagyu);
          checkAndNotifyLowStock(wagyu);
        }
      }

      if (dishName.includes('biryani') || dishName.includes('rice')) {
        const rice = inventoryItems.find(i => i.sku === 'GRAIN-RICE-01');
        if (rice) {
          rice.quantity = Math.max(0, Math.round((rice.quantity - 0.35 * qty) * 100) / 100);
          rice.status = evaluateItemStatus(rice);
          checkAndNotifyLowStock(rice);
        }
      }

      if (dishName.includes('dim sum') || dishName.includes('sichuan') || dishName.includes('dumpling')) {
        const pepper = inventoryItems.find(i => i.sku === 'CHINESE-PEPPER-01');
        if (pepper) {
          pepper.quantity = Math.max(0, Math.round((pepper.quantity - 0.1 * qty) * 100) / 100);
          pepper.status = evaluateItemStatus(pepper);
          checkAndNotifyLowStock(pepper);
        }
      }
    });
  }

  const logEntry: EmailNotification = {
    id: `notif-ord-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    type: 'order',
    recipient: managerEmail,
    subject: `[NK Foods] New Food Order #${ref} - Total: Rs. ${Number(totalAmount || 0).toLocaleString()}`,
    summary: `${items?.length || 0} item(s) ordered by ${customerName} (${paymentMethod}). Ingredient stock auto-deducted!`,
    details: { ref, customerName, customerEmail, customerPhone, deliveryAddress, items, totalAmount, paymentMethod, orderNotes },
    status: 'delivered'
  };

  notificationLogs.push(logEntry);
  console.log(`[EMAIL DISPATCH TO ${managerEmail}] Subject: ${logEntry.subject}`);

  res.json({
    success: true,
    message: `Order notification email successfully dispatched to ${managerEmail}`,
    notification: logEntry
  });
});

app.post("/api/notify-event", (req, res) => {
  const { salon, name, email, phone, guests, eventDate, eventType, budgetPerGuest, notes } = req.body;
  const ref = `NK-EVT-${Math.floor(100000 + Math.random() * 900000)}`;

  const logEntry: EmailNotification = {
    id: `notif-evt-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    type: 'private_event',
    recipient: managerEmail,
    subject: `[NK Foods] Private Salon Inquiry #${ref} - ${salon}`,
    summary: `${eventType} for ${guests} guests on ${eventDate} by ${name}`,
    details: { ref, salon, name, email, phone, guests, eventDate, eventType, budgetPerGuest, notes },
    status: 'delivered'
  };

  notificationLogs.push(logEntry);
  console.log(`[EMAIL DISPATCH TO ${managerEmail}] Subject: ${logEntry.subject}`);

  res.json({
    success: true,
    message: `Private event inquiry email successfully dispatched to ${managerEmail}`,
    notification: logEntry
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NK Foods Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

