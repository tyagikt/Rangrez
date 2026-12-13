import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Sparkles, ArrowRight } from 'lucide-react';
import { Product, FORMAT_INR } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.craft.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.occasion.toLowerCase().includes(q)
    );
  }, [searchTerm, products]);

  if (!isOpen) return null;

  const popularSearches = [
    'Banarasi Katan Silk',
    'Zardozi & Dabka',
    'Tissue Organza',
    'Heritage Velvet',
    'Emerald Green',
    'Bridal Trousseau',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md" 
        onClick={onClose} 
      />

      <motion.div 
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl bg-[#081812] border border-[#d4af37]/35 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#d4af37]/25 flex items-center gap-3 bg-[#06140f]">
          <Search className="w-5 h-5 text-[#eed36e]" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by silk, craft, color, or motif..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#fbf8f2] placeholder-[#7d7160] focus:outline-hidden font-serif"
          />
          {searchTerm && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSearchTerm('')}
              className="p-1 text-[#8c8070] hover:text-[#eed36e] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-1.5 text-[#d6cebf] hover:text-[#eed36e] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Popular Tags */}
        <div className="px-5 py-3 bg-[#0a1e17] border-b border-[#d4af37]/15 flex items-center gap-2 overflow-x-auto text-[10px] tracking-wider uppercase">
          <span className="text-[#a09482] shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#eed36e]" /> Suggested:
          </span>
          {popularSearches.map((term) => (
            <motion.button
              key={term}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSearchTerm(term)}
              className="shrink-0 px-2.5 py-1 bg-[#06140f] border border-[#d4af37]/25 text-[#eed36e] hover:border-[#eed36e] transition-colors cursor-pointer"
            >
              {term}
            </motion.button>
          ))}
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {searchTerm.trim() ? (
            filteredProducts.length > 0 ? (
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#a09482]">
                  Found {filteredProducts.length} Heirloom Creations
                </p>
                {filteredProducts.map((prod, idx) => (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      onSelectProduct(prod);
                      onClose();
                    }}
                    className="p-3 bg-[#0b1f18] border border-[#d4af37]/15 hover:border-[#eed36e]/50 flex items-center gap-4 cursor-pointer group transition-colors"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-14 h-18 object-cover border border-[#d4af37]/20 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] uppercase tracking-widest text-[#d4af37]">
                        {prod.craft} &bull; {prod.fabric}
                      </div>
                      <h4 className="font-serif text-base text-[#f5f0e8] group-hover:text-[#eed36e] truncate transition-colors">
                        {prod.name}
                      </h4>
                      <div className="text-xs text-[#eed36e] font-serif font-semibold mt-1">
                        {FORMAT_INR(prod.price)}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8c8070] group-hover:text-[#eed36e] transition-colors shrink-0" />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-[#9a8d7a]">
                <p className="font-serif text-lg text-[#fbf8f2] mb-1">No bespoke drapes found</p>
                <p className="text-xs">Try searching for &quot;Banarasi&quot;, &quot;Zardozi&quot;, or &quot;Emerald&quot;</p>
              </div>
            )
          ) : (
            <div className="text-center py-10 text-[#8e8272] text-xs">
              <p>Type to search across our Varanasi handloom archives and bridal ateliers.</p>
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
};
