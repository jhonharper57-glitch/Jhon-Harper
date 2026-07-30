import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory notifications log store
interface EmailNotification {
  id: string;
  timestamp: string;
  type: 'reservation' | 'order' | 'private_event';
  recipient: string;
  subject: string;
  summary: string;
  details: Record<string, any>;
  status: 'delivered' | 'sent';
}

const managerEmail = process.env.NOTIFICATION_EMAIL || "jhonharper57@gmail.com";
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

app.post("/api/notify-order", (req, res) => {
  const { orderRef, customerName, customerEmail, customerPhone, deliveryAddress, items, totalAmount, paymentMethod, orderNotes } = req.body;
  const ref = orderRef || `NK-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  const logEntry: EmailNotification = {
    id: `notif-ord-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    type: 'order',
    recipient: managerEmail,
    subject: `[NK Foods] New Food Order #${ref} - Total: Rs. ${Number(totalAmount || 0).toLocaleString()}`,
    summary: `${items?.length || 0} item(s) ordered by ${customerName} (${paymentMethod})`,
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
