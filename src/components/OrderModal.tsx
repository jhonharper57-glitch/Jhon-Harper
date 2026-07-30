import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, Send, Mail, MapPin, Phone, User, CreditCard } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: { dish: MenuItem; quantity: number }[];
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Card on Delivery' | 'Online Banking'>('Cash on Delivery');
  const [orderNotes, setOrderNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 300 : 0;
  const totalAmount = subtotal + deliveryFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    const orderRef = `NK-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderPayload = {
      orderRef,
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      paymentMethod,
      orderNotes,
      items: cart.map(item => ({
        name: item.dish.name,
        category: item.dish.category,
        price: item.dish.price,
        quantity: item.quantity,
        total: item.dish.price * item.quantity
      })),
      totalAmount
    };

    try {
      const res = await fetch('/api/notify-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      if (res.ok) {
        const result = await res.json();
        setOrderSuccess(result);
        onClearCart();
      } else {
        alert("Server response error. Please try again.");
      }
    } catch (err) {
      console.log('Error submitting order:', err);
      alert("Order submission error. Please check connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#0b0c10] border border-[#c5a059]/40 rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2a2c35] bg-[#181a22] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#c5a059]/10 border border-[#c5a059]/30 rounded-sm text-[#c5a059]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-playfair text-xl font-bold text-[#e0ded8]">
                NK Foods Order Checkout
              </h2>
              <p className="text-xs font-sans-montserrat text-[#a09e99]">
                Instant email notification forwards to <span className="text-[#c5a059]">jhonharper57@gmail.com</span>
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
        <div className="p-6 overflow-y-auto flex-1 font-sans-montserrat text-xs space-y-6">
          
          {orderSuccess ? (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif-playfair text-2xl font-bold text-[#e0ded8]">
                  Order Placed Successfully!
                </h3>
                <p className="text-xs text-[#c5a059] font-medium">
                  Order Reference: {orderSuccess.notification?.details?.ref}
                </p>
              </div>

              <div className="p-4 bg-[#14161f] border border-[#c5a059]/30 rounded-sm text-left max-w-md mx-auto space-y-2">
                <div className="flex items-center gap-2 text-[#c5a059]">
                  <Mail className="w-4 h-4" />
                  <span className="font-semibold text-xs">Manager Email Alert Dispatched</span>
                </div>
                <p className="text-[11px] text-[#a09e99] leading-relaxed">
                  An instant order confirmation email has been sent to manager <strong className="text-[#e0ded8]">jhonharper57@gmail.com</strong> for kitchen preparation.
                </p>
                <div className="pt-2 border-t border-[#2a2c35] text-[11px] text-[#8a8883] space-y-1">
                  <p>Customer: {orderSuccess.notification?.details?.customerName}</p>
                  <p>Delivery: {orderSuccess.notification?.details?.deliveryAddress}</p>
                  <p>Total Paid: <strong className="text-[#c5a059]">Rs. {Number(orderSuccess.notification?.details?.totalAmount || 0).toLocaleString()}</strong></p>
                </div>
              </div>

              <button
                onClick={() => {
                  setOrderSuccess(null);
                  onClose();
                }}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0b0c10] bg-[#c5a059] hover:bg-[#dfba73] rounded-sm transition-colors"
              >
                Back to Restaurant
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Cart Items List */}
              <div className="space-y-3">
                <h3 className="font-serif-playfair text-base font-bold text-[#e0ded8] flex items-center justify-between">
                  <span>Selected Dishes ({cart.length})</span>
                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-[11px] text-red-400 hover:underline flex items-center gap-1 font-normal"
                    >
                      <Trash2 className="w-3 h-3" /> Clear Cart
                    </button>
                  )}
                </h3>

                {cart.length === 0 ? (
                  <div className="py-8 text-center text-[#8a8883] border border-dashed border-[#2a2c35] rounded-sm">
                    <p>Your ordering cart is empty.</p>
                    <p className="text-[11px] mt-1 text-[#a09e99]">Select Pakistani or Chinese dishes from the menu to build your order.</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div
                        key={item.dish.id}
                        className="p-3 bg-[#181a22] border border-[#2a2c35] rounded-sm flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.dish.imageUrl}
                            alt={item.dish.name}
                            className="w-12 h-12 rounded object-cover border border-[#c5a059]/30"
                          />
                          <div>
                            <p className="font-semibold text-[#e0ded8]">{item.dish.name}</p>
                            <p className="text-[11px] text-[#c5a059]">Rs. {item.dish.price.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-[#2a2c35] rounded bg-[#0b0c10]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.dish.id, -1)}
                              className="p-1 text-[#a09e99] hover:text-[#e0ded8]"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 font-semibold text-[#e0ded8]">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.dish.id, 1)}
                              className="p-1 text-[#a09e99] hover:text-[#e0ded8]"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.dish.id)}
                            className="p-1 text-[#8a8883] hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <>
                  {/* Customer Information Form */}
                  <div className="space-y-3 pt-2 border-t border-[#2a2c35]">
                    <h3 className="font-serif-playfair text-base font-bold text-[#e0ded8]">
                      Delivery & Contact Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#a09e99] mb-1">Your Full Name *</label>
                        <div className="relative">
                          <User className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-3" />
                          <input
                            type="text"
                            required
                            placeholder="John Harper"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] pl-9 pr-3 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-[#a09e99] mb-1">Your Email Address *</label>
                        <div className="relative">
                          <Mail className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-3" />
                          <input
                            type="email"
                            required
                            placeholder="jhonharper57@gmail.com"
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] pl-9 pr-3 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-[#a09e99] mb-1">Phone Number *</label>
                        <div className="relative">
                          <Phone className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-3" />
                          <input
                            type="tel"
                            required
                            placeholder="+92 300 1234567"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] pl-9 pr-3 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-[#a09e99] mb-1">Payment Method</label>
                        <div className="relative">
                          <CreditCard className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-3" />
                          <select
                            value={paymentMethod}
                            onChange={(e: any) => setPaymentMethod(e.target.value)}
                            className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] pl-9 pr-3 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                          >
                            <option value="Cash on Delivery">Cash on Delivery</option>
                            <option value="Card on Delivery">Card on Delivery</option>
                            <option value="Online Banking">Online Banking</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#a09e99] mb-1">Delivery Address *</label>
                      <div className="relative">
                        <MapPin className="w-3.5 h-3.5 text-[#c5a059] absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="House / Office #, Sector F-6/2, Islamabad"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] pl-9 pr-3 py-2.5 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#a09e99] mb-1">Special Order Notes (Optional)</label>
                      <textarea
                        rows={2}
                        placeholder="Spice level preference, extra mint chutney, or cutlery requests..."
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        className="w-full bg-[#181a22] border border-[#2a2c35] focus:border-[#c5a059] px-3 py-2 text-xs text-[#e0ded8] rounded-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Summary Footer */}
                  <div className="p-4 bg-[#14161f] border border-[#c5a059]/30 rounded-sm space-y-2">
                    <div className="flex justify-between text-[#a09e99]">
                      <span>Dishes Subtotal:</span>
                      <span>Rs. {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[#a09e99]">
                      <span>Express Gourmet Delivery:</span>
                      <span>Rs. {deliveryFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-serif-playfair text-base font-bold text-[#c5a059] pt-2 border-t border-[#2a2c35]">
                      <span>Total Amount:</span>
                      <span>Rs. {totalAmount.toLocaleString()}</span>
                    </div>

                    <div className="pt-2 text-[10px] text-emerald-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>Order payload will automatically notify manager email <strong>jhonharper57@gmail.com</strong>.</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 mt-2 text-xs font-semibold uppercase tracking-widest text-[#0b0c10] bg-[#c5a059] hover:bg-[#dfba73] rounded-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Processing Order & Alerting Manager...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Place Food Order (Rs. {totalAmount.toLocaleString()})</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
