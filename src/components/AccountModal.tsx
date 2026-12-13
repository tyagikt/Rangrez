import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Crown, Scissors, Package, User, Check, Sparkles } from 'lucide-react';
import { UserOrder, FORMAT_INR } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: UserOrder[];
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'measurements' | 'orders'>('profile');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Saved client measurements ledger in inches
  const [measurements, setMeasurements] = useState({
    bust: '36',
    underbust: '30',
    waist: '28',
    shoulder: '14.5',
    sleeveLength: '11',
    armhole: '16',
    frontNeckDepth: '7.5',
    backNeckDepth: '9.5',
    blouseLength: '14',
  });

  if (!isOpen) return null;

  const handleSaveMeasurements = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('rangrez_measurements', JSON.stringify(measurements));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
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
        className="relative z-10 w-full max-w-2xl bg-[#081812] border border-[#d4af37]/35 shadow-[0_20px_60px_rgba(0,0,0,0.9)] max-h-[92vh] flex flex-col overflow-hidden"
      >
        
        {/* Header */}
        <div className="p-5 border-b border-[#d4af37]/20 flex items-center justify-between bg-[#06140f]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#eed36e]/40 bg-[#0e2c20] flex items-center justify-center text-[#eed36e]">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-[#fbf8f2]">
                Rangrez Royale Private Salon
              </h2>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#eed36e]">
                Tier: Sovereign Patron &bull; Member #RZ-8849
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-1.5 text-[#d6cebf] hover:text-[#eed36e] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#d4af37]/20 bg-[#0a1e16] text-xs">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 font-sans uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#eed36e] text-[#eed36e] bg-[#0c261c]'
                : 'border-transparent text-[#9a8d7b] hover:text-[#f5f0e8]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Patron Profile</span>
          </button>
          
          <button
            onClick={() => setActiveTab('measurements')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 font-sans uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'measurements'
                ? 'border-[#eed36e] text-[#eed36e] bg-[#0c261c]'
                : 'border-transparent text-[#9a8d7b] hover:text-[#f5f0e8]'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Bespoke Fit Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 font-sans uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'border-[#eed36e] text-[#eed36e] bg-[#0c261c]'
                : 'border-transparent text-[#9a8d7b] hover:text-[#f5f0e8]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Orders ({orders.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="p-4 bg-[#0b1f18] border border-[#d4af37]/20 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#12382c] border border-[#eed36e]/50 flex items-center justify-center text-xl font-serif text-[#eed36e]">
                  MR
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#fbf8f2]">Maharani Radhika Devi</h3>
                  <p className="text-xs text-[#a99e8d]">radhika.devi@trousseau.in &bull; +91 98200 44921</p>
                  <p className="text-[10px] text-[#eed36e] mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Assigned Personal Draping Stylist: Ustad Asif Ali (Varanasi Atelier)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#0b1f18] border border-[#d4af37]/15 space-y-1">
                  <span className="text-[10px] uppercase text-[#a99e8d] tracking-wider">Primary Bridal Suite</span>
                  <p className="font-serif text-sm text-[#f5f0e8]">Flat 14A, Sea Face Apartments</p>
                  <p className="text-[#a99e8d]">Worli Sea Face, Mumbai 400018</p>
                </div>

                <div className="p-4 bg-[#0b1f18] border border-[#d4af37]/15 space-y-1">
                  <span className="text-[10px] uppercase text-[#a99e8d] tracking-wider">Exclusive Atelier Privileges</span>
                  <p className="text-[#48c78e]">✓ Lifetime Zari Polishing & Scenting</p>
                  <p className="text-[#48c78e]">✓ Private Flagship Salon Reservation Rights</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'measurements' && (
            <div>
              <div className="mb-4 text-xs text-[#baa994]">
                Maintain your master measurements on file. When purchasing stitched blouses or bridal lehengas, our master drapers reference this ledger directly.
              </div>

              <form onSubmit={handleSaveMeasurements} className="space-y-4">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  {Object.entries(measurements).map(([key, val]) => (
                    <div key={key} className="p-2.5 bg-[#0b1f18] border border-[#d4af37]/20">
                      <label className="block text-[10px] uppercase tracking-wider text-[#eed36e] mb-1 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')} (in)
                      </label>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) =>
                          setMeasurements({ ...measurements, [key]: e.target.value })
                        }
                        className="w-full bg-[#071611] border border-[#d4af37]/25 p-1.5 text-[#fbf8f2] text-xs focus:border-[#eed36e] focus:outline-hidden"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="px-6 py-2.5 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Update Fit Ledger
                  </motion.button>
                  {savedSuccess && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs text-[#48c78e] flex items-center gap-1"
                    >
                      <Check className="w-4 h-4" /> Measurements recorded successfully
                    </motion.span>
                  )}
                </div>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-10 text-[#a99e8d]">
                  <Package className="w-10 h-10 mx-auto text-[#d4af37]/40 mb-3 stroke-[1.2]" />
                  <p className="font-serif text-base text-[#fbf8f2]">No orders recorded</p>
                  <p className="text-xs mt-1">Your commissioned sarees and bridal wear will appear here.</p>
                </div>
              ) : (
                orders.map((ord, idx) => (
                  <motion.div 
                    key={ord.id} 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="p-4 bg-[#0b1f18] border border-[#d4af37]/20 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#d4af37]/15 pb-2">
                      <div>
                        <span className="font-mono text-xs text-[#eed36e] font-bold">{ord.id}</span>
                        <span className="text-[10px] text-[#9b8d7a] ml-2">&bull; {ord.date}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-[#12382c] border border-[#48c78e]/50 text-[#48c78e] uppercase tracking-wider">
                        {ord.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {ord.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-10 h-12 object-cover border border-[#d4af37]/20"
                          />
                          <div className="flex-1">
                            <p className="font-serif text-[#f5f0e8]">{item.product.name}</p>
                            <p className="text-[10px] text-[#baa994]">Qty: {item.quantity} &bull; {item.selectedBlouseStyle || 'Unstitched'}</p>
                          </div>
                          <span className="font-serif text-xs font-semibold text-[#eed36e]">
                            {FORMAT_INR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#d4af37]/15 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-[#a99e8d]">Tracking: {ord.trackingNumber}</span>
                      <span className="font-serif font-bold text-[#fbf8f2]">Total: {FORMAT_INR(ord.total)}</span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
};
