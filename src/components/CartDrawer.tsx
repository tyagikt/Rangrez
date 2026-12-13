import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ArrowRight, ShieldCheck, Gift, Tag } from 'lucide-react';
import { CartItem, FORMAT_INR } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ROYAL10') {
      const discount = Math.round(subtotal * 0.1);
      setPromoDiscount(discount);
      setPromoApplied(true);
      setPromoError('');
    } else if (promoCode.trim().toUpperCase() === 'HEIRLOOM') {
      setPromoDiscount(5000);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid royal invitation code. Try "ROYAL10"');
    }
  };

  const finalTotal = Math.max(0, subtotal - promoDiscount);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs" 
        onClick={onClose} 
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10 pointer-events-none">
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-screen max-w-md bg-[#081812] border-l border-[#d4af37]/30 shadow-2xl flex flex-col justify-between pointer-events-auto"
        >
          
          {/* Header */}
          <div className="p-5 border-b border-[#d4af37]/20 flex items-center justify-between bg-[#06140f]">
            <div>
              <h2 className="font-serif text-xl text-[#fbf8f2] tracking-wide">
                Your Curated Bag
              </h2>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#eed36e] mt-0.5">
                {items.length} {items.length === 1 ? 'Masterpiece' : 'Masterpieces'}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-1.5 text-[#d6cebf] hover:text-[#eed36e] transition-colors cursor-pointer"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="w-16 h-16 rounded-full border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] mb-4">
                  <Gift className="w-8 h-8 stroke-[1.2]" />
                </div>
                <p className="font-serif text-lg text-[#fbf8f2]">Your bag is unadorned</p>
                <p className="text-xs text-[#a99e8d] mt-1 mb-6 max-w-xs">
                  Discover our heirloom handloom sarees and royal kalakaari artisan masterworks.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#c59b27] text-[#081611] text-xs uppercase tracking-widest font-semibold hover:bg-[#d4af37] transition-colors cursor-pointer"
                >
                  Explore Collections
                </motion.button>
              </div>
            ) : (
              items.map((item, index) => (
                <motion.div
                  key={`${item.product.id}-${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="p-3.5 bg-[#0b1f18] border border-[#d4af37]/15 flex gap-3.5 relative"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover object-center border border-[#d4af37]/20 shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-sm text-[#fbf8f2] line-clamp-1 pr-4">
                          {item.product.name}
                        </h3>
                        <motion.button
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => onRemoveItem(index)}
                          className="text-[#8e8272] hover:text-red-400 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>

                      <p className="text-[10px] text-[#eed36e] uppercase tracking-wider mt-0.5">
                        {item.selectedBlouseStyle} &bull; {item.blouseSize}
                      </p>

                      {item.giftWrap && (
                        <p className="text-[10px] text-[#48c78e] flex items-center gap-1 mt-1">
                          <Gift className="w-3 h-3" /> Royal Saffron Trousseau Box Included
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#d4af37]/10 mt-2">
                      <div className="flex items-center border border-[#d4af37]/30 bg-[#071611]">
                        <button
                          onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-xs text-[#d6cebf] hover:text-[#eed36e]"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs text-[#eed36e] font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#d6cebf] hover:text-[#eed36e]"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-serif text-sm text-[#fbf8f2] font-semibold">
                        {FORMAT_INR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#d4af37]/25 bg-[#06140f] space-y-3.5">
              
              {/* Promo Code Input */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-[#eed36e]" />
                  <input
                    type="text"
                    placeholder="Invitation Code (e.g. ROYAL10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#0b1f18] border border-[#d4af37]/25 text-xs text-[#f5f0e8] placeholder-[#7d7160] focus:border-[#eed36e] focus:outline-hidden"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleApplyPromo}
                  className="px-3 py-2 bg-[#0d2a20] border border-[#d4af37]/40 text-[#eed36e] text-xs tracking-wider uppercase font-medium hover:bg-[#12382c] transition-colors cursor-pointer"
                >
                  Apply
                </motion.button>
              </div>

              {promoError && (
                <p className="text-[10px] text-red-400 tracking-wide">{promoError}</p>
              )}
              {promoApplied && (
                <p className="text-[10px] text-[#48c78e] tracking-wide">
                  ✓ Royal privilege discount applied: -{FORMAT_INR(promoDiscount)}
                </p>
              )}

              {/* Pricing Breakdown */}
              <div className="space-y-1.5 text-xs pt-1 text-[#c2b6a5]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#f5f0e8]">{FORMAT_INR(subtotal)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#48c78e]">
                    <span>Atelier Privilege</span>
                    <span>-{FORMAT_INR(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Hand-Delivered Shipping</span>
                  <span className="text-[#eed36e] uppercase tracking-widest text-[10px]">Complimentary</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#fbf8f2] pt-2 border-t border-[#d4af37]/20">
                  <span>Total Investment</span>
                  <span className="text-[#eed36e]">{FORMAT_INR(finalTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] font-sans font-bold text-xs tracking-[0.24em] uppercase flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(197,155,39,0.35)] cursor-pointer"
              >
                <span>PROCEED TO CONCIERGE CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#8e8170] tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-[#eed36e]" />
                <span>100% Guaranteed Authentic Handloom Silk</span>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};
