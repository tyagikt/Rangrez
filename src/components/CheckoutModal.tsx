import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle, CreditCard, Smartphone, Truck, Loader2, AlertCircle } from 'lucide-react';
import { CartItem, UserOrder, FORMAT_INR } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderSuccess: (orderData: UserOrder) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderSuccess,
}) => {
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: 'Maharani Gayatri Singh',
    phone: '+91 98200 12345',
    email: 'client@rangrez-haute.com',
    address: 'Bungalow 7, Malabar Hill, Ridge Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400006',
    occasionDate: '2026-11-20',
    specialNotes: 'Please ensure traditional unbleached muslin wrap and personalized golden wax seal.',
    paymentMethod: 'upi',
  });

  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setSubmitError(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (items.length === 0) {
      setSubmitError('Your bag is empty. Add at least one piece before confirming an order.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          occasionDate: formData.occasionDate,
          specialNotes: formData.specialNotes,
          paymentMethod: formData.paymentMethod,
          items: items.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            unitPrice: item.product.price,
            quantity: item.quantity,
            selectedBlouseStyle: item.selectedBlouseStyle,
            blouseSize: item.blouseSize,
            giftWrap: Boolean(item.giftWrap),
          })),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitError(
          typeof result.error === 'string'
            ? result.error
            : 'Unable to save your order right now. Please try again.'
        );
        setIsSubmitting(false);
        return;
      }

      const confirmedOrderNumber = String(result.orderNumber || '');
      const finalTotal = typeof result.totalAmount === 'number' ? result.totalAmount : total;

      setOrderNumber(confirmedOrderNumber);
      setConfirmedTotal(finalTotal);

      const orderData: UserOrder = {
        id: confirmedOrderNumber,
        date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [...items],
        total: finalTotal,
        status: 'In Weaver Workshop',
        trackingNumber: String(result.trackingNumber || ''),
      };

      onOrderSuccess(orderData);
      setStep('success');
    } catch {
      setSubmitError('Network error while saving your order. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md" 
        onClick={onClose} 
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl bg-[#081812] border border-[#d4af37]/35 shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
      >
        
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-5 right-5 text-[#d6cebf] hover:text-[#eed36e] cursor-pointer"
          aria-label="Close checkout"
        >
          <X className="w-5 h-5" />
        </motion.button>

        {step === 'details' ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#eed36e] font-sans">
                BESPOKE COMMISSION
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#fbf8f2] mt-0.5">
                Private Concierge Checkout
              </h2>
              <p className="text-xs text-[#a99e8d] mt-1">
                Your order is reserved directly with master weavers in Varanasi and Jaipur.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-4 p-3 bg-[#2a1215] border border-[#e05252]/50 text-[#f8d7da] text-xs flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-[#f07178] shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                    Patron Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                    VIP Concierge Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                  Email Address for Imperial Certificate
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                  Delivery Palace Address & Suite
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                  Occasion Date (Helps weavers prioritize loom timeline)
                </label>
                <input
                  type="date"
                  value={formData.occasionDate}
                  onChange={(e) => setFormData({ ...formData, occasionDate: e.target.value })}
                  className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-1">
                  Atelier Packaging Instructions
                </label>
                <textarea
                  rows={2}
                  value={formData.specialNotes}
                  onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                  className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden text-xs"
                />
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#d4af37] mb-2">
                  Select Secured Payment Gateway
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'upi', label: 'Instant UPI', icon: Smartphone },
                    { id: 'card', label: 'Metal / Amex Card', icon: CreditCard },
                    { id: 'cod', label: 'White-Glove COD', icon: Truck },
                  ].map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        type="button"
                        key={method.id}
                        onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                        className={`p-3 border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          formData.paymentMethod === method.id
                            ? 'border-[#eed36e] bg-[#0e2c20] text-[#fbf8f2] shadow-xs'
                            : 'border-[#d4af37]/20 bg-[#071611] text-[#9b8d7a]'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#eed36e]" />
                        <span className="text-[10px] tracking-wider uppercase font-medium">{method.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary Bar */}
              <div className="p-4 bg-[#06140f] border border-[#d4af37]/25 flex items-center justify-between">
                <div>
                  <div className="text-[10px] tracking-wider uppercase text-[#a99e8d]">
                    Investment Total ({items.length} {items.length === 1 ? 'item' : 'items'})
                  </div>
                  <div className="font-serif text-xl font-bold text-[#eed36e]">
                    {FORMAT_INR(total)}
                  </div>
                </div>
                <motion.button
                  whileHover={isSubmitting ? undefined : { scale: 1.03 }}
                  whileTap={isSubmitting ? undefined : { scale: 0.97 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-[#c59b27] hover:bg-[#d4af37] disabled:opacity-60 disabled:cursor-not-allowed text-[#081611] font-sans font-bold text-xs tracking-[0.2em] uppercase transition-all shadow-[0_4px_18px_rgba(197,155,39,0.35)] cursor-pointer inline-flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Reserving...
                    </>
                  ) : (
                    'Confirm & Reserve'
                  )}
                </motion.button>
              </div>

            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 300 }}
              className="w-16 h-16 mx-auto rounded-full bg-[#0d2d20] border-2 border-[#48c78e] flex items-center justify-center text-[#48c78e] mb-4"
            >
              <CheckCircle className="w-8 h-8" />
            </motion.div>

            <span className="text-[10px] tracking-[0.3em] uppercase text-[#eed36e]">
              ORDER RESERVED WITH OUR WEAVERS
            </span>
            <h2 className="font-serif text-3xl text-[#fbf8f2] mt-1 mb-2">
              Dhanyawaad, {formData.fullName}
            </h2>
            <p className="text-xs text-[#c5b9a8] max-w-md mx-auto leading-relaxed">
              Your royal acquisition has been transmitted directly to our Varanasi and Jaipur looms. Master artisans are preparing your heirloom in an antique velvet keepsake chest.
            </p>

            <div className="my-6 p-4 bg-[#0a2018] border border-[#d4af37]/30 max-w-sm mx-auto text-left space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#a09482]">Imperial Order Ref:</span>
                <span className="font-mono text-[#eed36e] font-bold">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#a09482]">Dispatched To:</span>
                <span className="text-[#f5f0e8]">{formData.city}, {formData.pincode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#a09482]">Total Amount:</span>
                <span className="text-[#eed36e] font-serif font-bold">{FORMAT_INR(confirmedTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#a09482]">Status:</span>
                <span className="text-[#48c78e]">In Weaver Workshop</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="px-8 py-3 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
            >
              Return to Rangrez Atelier
            </motion.button>
          </div>
        )}

      </motion.div>
    </div>
  );
};
