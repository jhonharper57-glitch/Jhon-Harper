import React, { useState, useEffect } from 'react';
import { X, Mail, CheckCircle2, ShieldCheck, RefreshCw, Send, Calendar, ShoppingBag, Wine } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NotificationLog {
  id: string;
  timestamp: string;
  type: 'reservation' | 'order' | 'private_event';
  recipient: string;
  subject: string;
  summary: string;
  details: Record<string, any>;
  status: 'delivered' | 'sent';
}

export const NotificationModal: React.FC<NotificationModalProps> = ({ isOpen, onClose }) => {
  const [logs, setLogs] = useState<NotificationLog[]>([]);
  const [managerEmail, setManagerEmail] = useState('jhonharper57@gmail.com');
  const [inputEmail, setInputEmail] = useState('jhonharper57@gmail.com');
  const [savingEmail, setSavingEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [testSending, setTestSending] = useState(false);
  const [testSuccess, setTestSuccess] = useState('');

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/notifications/settings');
      if (res.ok) {
        const data = await res.json();
        setLogs(data.recentNotifications || []);
        if (data.managerEmail) {
          setManagerEmail(data.managerEmail);
          setInputEmail(data.managerEmail);
        }
      }
    } catch (err) {
      console.log('Error fetching notification logs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputEmail.includes('@')) return;
    setSavingEmail(true);
    try {
      const res = await fetch('/api/notifications/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newEmail: inputEmail })
      });
      if (res.ok) {
        const data = await res.json();
        setManagerEmail(data.managerEmail);
        setTestSuccess(`Target notification email updated to ${data.managerEmail}`);
        await fetchSettings();
      }
    } catch (err) {
      console.log('Error updating email:', err);
    } finally {
      setSavingEmail(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchSettings();
    }
  }, [isOpen]);

  const sendTestEmail = async () => {
    setTestSending(true);
    setTestSuccess('');
    try {
      const res = await fetch('/api/notify-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderRef: `TEST-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: "Manager Test Order",
          customerEmail: "jhonharper57@gmail.com",
          customerPhone: "+92 300 1234567",
          deliveryAddress: "Sector F-6 Markaz, Islamabad",
          items: [{ name: "Royal Mutton Karahi", price: 3800, quantity: 1 }, { name: "Sichuan Fiery Wagyu Beef", price: 4500, quantity: 1 }],
          totalAmount: 8300,
          paymentMethod: "Cash on Delivery",
          orderNotes: "Test notification dispatched to verify manager inbox."
        })
      });

      if (res.ok) {
        setTestSuccess("Test order alert dispatched to jhonharper57@gmail.com!");
        await fetchSettings();
      }
    } catch (err) {
      setTestSuccess("Error sending test notification.");
    } finally {
      setTestSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#0b0c10] border border-[#c5a059]/40 rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2a2c35] bg-[#181a22] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#c5a059]/10 border border-[#c5a059]/30 rounded-sm text-[#c5a059]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-playfair text-xl font-bold text-[#e0ded8] flex items-center gap-2">
                NK Foods Email Dispatch Center
              </h2>
              <p className="text-xs font-sans-montserrat text-[#a09e99]">
                Manager Email Alerts: <strong className="text-[#c5a059]">{managerEmail}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#a09e99] hover:text-[#e0ded8] hover:bg-[#2a2c35] rounded-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs font-sans-montserrat">
          
          {/* Target Email Config Form */}
          <div className="p-4 bg-[#14161f] border border-[#c5a059]/30 rounded-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#c5a059]">
                <Mail className="w-4 h-4" />
                <span className="font-bold text-sm text-[#e0ded8]">Order Dispatch Email Address</span>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                ACTIVE
              </span>
            </div>
            
            <p className="text-[11px] text-[#a09e99] leading-relaxed">
              Whenever a customer places an order, books a table, or inquires about private dining, full details (Customer Name, Phone, Address, Items & Total) are dispatched to this email address.
            </p>

            <form onSubmit={handleUpdateEmail} className="flex gap-2">
              <input
                type="email"
                required
                value={inputEmail}
                onChange={(e) => setInputEmail(e.target.value)}
                placeholder="Enter recipient email (e.g. jhonharper57@gmail.com)"
                className="flex-1 bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3 py-2 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
              />
              <button
                type="submit"
                disabled={savingEmail}
                className="px-4 py-2 bg-[#c5a059] hover:bg-[#dfba73] text-[#0b0c10] font-bold text-xs rounded-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {savingEmail ? 'Saving...' : 'Update Email'}
              </button>
            </form>
          </div>

          {/* Test Action */}
          <div className="flex items-center justify-between p-3.5 bg-[#181a22] border border-[#2a2c35] rounded-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-[#e0ded8]">Test automatic dispatch to <strong>{managerEmail}</strong></span>
            </div>
            <button
              onClick={sendTestEmail}
              disabled={testSending}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-[#2a2c35] hover:bg-[#383b47] text-[#c5a059] font-semibold text-xs rounded-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              {testSending ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Send Test Order Email</span>
            </button>
          </div>

          {testSuccess && (
            <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 rounded-sm flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{testSuccess}</span>
            </div>
          )}

          {/* Email Logs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-playfair text-base font-bold text-[#e0ded8]">
                Recent Dispatch History ({logs.length})
              </h3>
              <button
                onClick={fetchSettings}
                className="text-[11px] text-[#c5a059] hover:underline flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh Logs</span>
              </button>
            </div>

            {logs.length === 0 ? (
              <p className="text-[#8a8883] italic text-center py-6 border border-[#2a2c35] rounded-sm">
                No notifications logged yet. Place an order or book a table to trigger an instant email notification!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3.5 bg-[#181a22] border border-[#2a2c35] rounded-sm space-y-1.5 hover:border-[#c5a059]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {log.type === 'order' && <ShoppingBag className="w-3.5 h-3.5 text-[#c5a059]" />}
                        {log.type === 'reservation' && <Calendar className="w-3.5 h-3.5 text-[#c5a059]" />}
                        {log.type === 'private_event' && <Wine className="w-3.5 h-3.5 text-[#c5a059]" />}
                        <span className="font-semibold text-[#e0ded8]">{log.subject}</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                        {log.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#a09e99]">{log.summary}</p>
                    <div className="flex items-center justify-between text-[10px] text-[#6e6c67] pt-1 border-t border-[#2a2c35]/60">
                      <span>To: {log.recipient}</span>
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#2a2c35] bg-[#14161f] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-sans-montserrat font-medium text-[#e0ded8] bg-[#2a2c35] hover:bg-[#383b47] rounded-sm transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
