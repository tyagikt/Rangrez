import React from 'react';
import { motion } from 'motion/react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Product, FORMAT_INR } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveFromWishlist,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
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
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#eed36e] fill-[#eed36e]" />
              <h2 className="font-serif text-xl text-[#fbf8f2] tracking-wide">
                Saved Masterpieces
              </h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-1.5 text-[#d6cebf] hover:text-[#eed36e] transition-colors cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="w-16 h-16 rounded-full border border-[#d4af37]/30 flex items-center justify-center text-[#eed36e] mb-4">
                  <Heart className="w-8 h-8 stroke-[1.2]" />
                </div>
                <p className="font-serif text-lg text-[#fbf8f2]">No pieces saved yet</p>
                <p className="text-xs text-[#a99e8d] mt-1 mb-6 max-w-xs">
                  Save your beloved sarees and bridal drapes to revisit your bespoke trousseau.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#c59b27] text-[#081611] text-xs uppercase tracking-widest font-semibold hover:bg-[#d4af37] transition-colors cursor-pointer"
                >
                  Browse Creations
                </motion.button>
              </div>
            ) : (
              items.map((prod, index) => (
                <motion.div
                  key={prod.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="p-3.5 bg-[#0b1f18] border border-[#d4af37]/15 flex gap-3.5"
                >
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-20 h-24 object-cover border border-[#d4af37]/20 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif text-sm text-[#f5f0e8] line-clamp-1">
                          {prod.name}
                        </h4>
                        <motion.button
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => onRemoveFromWishlist(prod)}
                          className="text-[#9e8f7a] hover:text-red-400 p-0.5 cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                      <p className="text-[10px] text-[#d4af37] tracking-wider uppercase mt-0.5">
                        {prod.craft} &bull; {prod.fabric}
                      </p>
                      <p className="font-serif text-sm font-semibold text-[#eed36e] mt-2">
                        {FORMAT_INR(prod.price)}
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onMoveToCart(prod);
                        onRemoveFromWishlist(prod);
                      }}
                      className="mt-2 w-full py-2 bg-[#0e2d21] hover:bg-[#c59b27] hover:text-[#081611] border border-[#d4af37]/30 text-[#eed36e] text-[10px] tracking-widest uppercase font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Bag</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 border-t border-[#d4af37]/20 bg-[#06140f] text-center text-xs text-[#a99e8d]">
              Saved pieces remain secured in your private device vault.
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};
