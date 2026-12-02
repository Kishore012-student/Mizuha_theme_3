import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Truck, X } from 'lucide-react';
import { CAN_ASSETS, PACK_PRODUCTS, PackProduct } from '../data/mizuhaContent';
import {
  calculateCartTotals,
  CartItem,
  CheckoutFormInput,
  formatINR,
  FREE_SHIPPING_THRESHOLD_INR,
  generateOrderNumber,
  validateCheckoutForm,
} from '../utils/cartStore';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onAddPack: (pack: PackProduct) => void;
  onUpdateQty: (packId: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onAddPack,
  onUpdateQty,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [orderId, setOrderId] = useState<string>('');
  const [confirmedSummary, setConfirmedSummary] = useState<{
    name: string;
    city: string;
    totalInr: number;
    totalCans: number;
    paymentMethod: 'upi' | 'cod';
  } | null>(null);

  const [form, setForm] = useState<CheckoutFormInput>({
    fullName: '',
    phone: '',
    city: '',
    pincode: '',
    paymentMethod: 'upi',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});

  const totals = calculateCartTotals(items);
  const shippingPct = Math.min(100, Math.round((totals.subtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100));

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedSummary(null);
    }
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, step, onClose]);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const newId = generateOrderNumber();
    setOrderId(newId);
    setConfirmedSummary({
      name: form.fullName.trim(),
      city: `${form.city.trim()} - ${form.pincode.trim()}`,
      totalInr: totals.totalInr,
      totalCans: totals.totalCans,
      paymentMethod: form.paymentMethod,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mizuha Shopping Bag and Checkout"
        >
          {/* Dim Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#07264D]/50"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[460px] bg-white h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#0A4D9C]/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#0A4D9C]" />
                <h2 className="font-display font-bold text-xl text-[#0A4D9C]">
                  {step === 'confirmed'
                    ? 'Order Confirmed'
                    : step === 'checkout'
                      ? 'Pan-India Delivery'
                      : 'Your Mizuha Bag'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag drawer"
                className="w-9 h-9 rounded-full bg-[#EDF5FB] text-[#0A4D9C] flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress Strip */}
            {step !== 'confirmed' && (
              <div className="px-6 py-3.5 bg-[#EDF5FB] border-b border-[#0A4D9C]/10">
                <div className="flex items-center justify-between text-xs font-semibold text-[#0A4D9C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#3E89D1]" />
                    {totals.qualifiesForFreeShipping
                      ? 'Unlocked: Free Pan-India Shipping!'
                      : `Add ${formatINR(totals.freeShippingRemainingInr)} more for Free Shipping`}
                  </span>
                  <span className="tabular-nums">{shippingPct}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0A4D9C] transition-all duration-300"
                    style={{ width: `${shippingPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Main Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'confirmed' && confirmedSummary && (
                <div data-testid="order-confirmation" className="py-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#EDF5FB] text-[#0A4D9C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#3E89D1]">
                    Order #{orderId} Confirmed
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl text-[#0A4D9C]">
                    Thank you, {confirmedSummary.name}!
                  </h3>
                  <p className="mt-2 text-sm text-[#356396]">
                    Your chilled Mizuha aluminium cans are queued for dispatch from our
                    Indian bottling facility.
                  </p>

                  <div className="mt-6 rounded-2xl bg-[#EDF5FB] p-5 text-left space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#356396]">Delivery To</span>
                      <span className="font-semibold text-[#0A4D9C]">{confirmedSummary.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#356396]">Total Cans</span>
                      <span className="font-semibold text-[#0A4D9C] tabular-nums">
                        {confirmedSummary.totalCans} × 300ml Cans
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#356396]">Payment Mode</span>
                      <span className="font-semibold text-[#0A4D9C]">
                        {confirmedSummary.paymentMethod === 'upi' ? 'UPI Instant Pay' : 'Cash on Delivery'}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#0A4D9C]/10">
                      <span className="font-bold text-[#0A4D9C]">Total Paid / Payable</span>
                      <span className="font-display font-extrabold text-base text-[#0A4D9C] tabular-nums">
                        {formatINR(confirmedSummary.totalInr)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 w-full py-3.5 rounded-full bg-[#0A4D9C] text-white font-semibold hover:bg-[#07366F] transition-colors cursor-pointer"
                  >
                    Continue Exploring Mizuha
                  </button>
                </div>
              )}

              {step === 'cart' && (
                <div className="space-y-6">
                  {/* Active Cart Items */}
                  {items.length > 0 ? (
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.packId}
                          data-testid={`cart-item-${item.packId}`}
                          className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#EDF5FB]/80 border border-[#0A4D9C]/10"
                        >
                          <div className="w-14 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                            <img
                              src={CAN_ASSETS.front}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-auto object-contain"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-display font-bold text-sm text-[#0A4D9C] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#356396] mt-0.5 tabular-nums">
                              {formatINR(item.unitPriceInr)} · {item.cansPerPack} cans
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.packId, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 rounded-full bg-white text-[#0A4D9C] flex items-center justify-center shadow-xs hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span
                              data-testid={`cart-qty-${item.packId}`}
                              className="w-5 text-center text-sm font-bold text-[#0A4D9C] tabular-nums"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.packId, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 rounded-full bg-white text-[#0A4D9C] flex items-center justify-center shadow-xs hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#EDF5FB] p-6 text-center">
                      <p className="font-display font-bold text-lg text-[#0A4D9C]">
                        Your bag is currently empty
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#356396]">
                        Pick any 300ml Mizuha aluminium pack below to get started.
                      </p>
                    </div>
                  )}

                  {/* Quick-Add Pack Catalog */}
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#356396] mb-3">
                      Available Mizuha Packs
                    </h3>
                    <div className="space-y-2.5">
                      {PACK_PRODUCTS.map((pack) => (
                        <div
                          key={pack.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#0A4D9C]/12 hover:border-[#0A4D9C]/30 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-[#0A4D9C] truncate">
                              {pack.shortName}
                            </p>
                            <p className="text-xs text-[#356396] tabular-nums">
                              {formatINR(pack.priceInr)} · {pack.badgeNote}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddPack(pack)}
                            aria-label={`Add ${pack.shortName} to bag`}
                            className="px-3.5 py-1.5 rounded-full bg-[#EDF5FB] text-[#0A4D9C] text-xs font-bold hover:bg-[#0A4D9C] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 'checkout' && (
                <form id="mizuha-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Karthik Subramanian"
                      className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                    >
                      Indian Mobile Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        City
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Bengaluru"
                        className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                      />
                      {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-pincode"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        PIN Code
                      </label>
                      <input
                        id="checkout-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={form.pincode}
                        onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                        placeholder="560038"
                        className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] tabular-nums focus:border-[#0A4D9C] focus:outline-none"
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-xs text-red-600">{errors.pincode}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#0A4D9C] mb-2">
                      Payment Method
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: 'upi' })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          form.paymentMethod === 'upi'
                            ? 'bg-[#0A4D9C] text-white border-[#0A4D9C]'
                            : 'bg-white text-[#0A4D9C] border-[#0A4D9C]/20'
                        }`}
                      >
                        UPI / GPay / PhonePe
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: 'cod' })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          form.paymentMethod === 'cod'
                            ? 'bg-[#0A4D9C] text-white border-[#0A4D9C]'
                            : 'bg-white text-[#0A4D9C] border-[#0A4D9C]/20'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Sticky Bottom Summary & Primary CTA */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="border-t border-[#0A4D9C]/10 px-6 py-5 bg-white space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#356396]">
                    <span>Subtotal ({totals.totalCans} cans)</span>
                    <span className="font-semibold text-[#0A4D9C] tabular-nums">
                      {formatINR(totals.subtotalInr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#356396]">
                    <span>Pan-India Shipping</span>
                    <span className="font-semibold text-[#0A4D9C] tabular-nums">
                      {totals.shippingInr === 0 ? 'Free' : formatINR(totals.shippingInr)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#0A4D9C]/10 font-bold text-[#0A4D9C]">
                    <span>Total</span>
                    <span data-testid="cart-total-inr" className="font-display text-lg tabular-nums">
                      {formatINR(totals.totalInr)}
                    </span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-full bg-[#0A4D9C] text-white font-semibold hover:bg-[#07366F] transition-colors cursor-pointer"
                  >
                    Proceed to Delivery Details
                  </button>
                ) : (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="px-5 py-3.5 rounded-full bg-[#EDF5FB] text-[#0A4D9C] font-semibold hover:bg-[#D8ECFA] transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="mizuha-checkout-form"
                      className="flex-1 py-3.5 rounded-full bg-[#0A4D9C] text-white font-semibold hover:bg-[#07366F] transition-colors cursor-pointer"
                    >
                      Place Order · {formatINR(totals.totalInr)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
