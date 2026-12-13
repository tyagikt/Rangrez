import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, ShieldCheck, Clock, Sparkles, Check, Gift } from 'lucide-react';
import { Product, CartItem, FORMAT_INR } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedBlouseStyle, setSelectedBlouseStyle] = useState<
    'Unstitched Fabric' | 'Classic Sleeveless' | 'Royal Elbow Sleeve' | 'Bespoke Custom Stitching'
  >('Unstitched Fabric');
  const [selectedSize, setSelectedSize] = useState('M (38)');
  const [includeGiftWrap, setIncludeGiftWrap] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [activeTab, setActiveTab] = useState<'craft' | 'details' | 'care' | 'styling'>('craft');

  const handleAdd = () => {
    onAddToCart({
      product,
      quantity,
      selectedBlouseStyle,
      blouseSize: selectedSize,
      giftWrap: includeGiftWrap,
    });
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      
      {/* Background Click to dismiss with smooth fade */}
      <motion.div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md" 
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Main Modal Box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-5xl bg-[#081812] border border-[#d4af37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.9)] max-h-[92vh] flex flex-col md:flex-row overflow-hidden"
      >
        
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-[#e6ded2] hover:text-[#eed36e] bg-black/50 hover:bg-black/80 rounded-full transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </motion.button>

        {/* Left Side: Images Gallery */}
        <div className="w-full md:w-1/2 bg-[#05110d] flex flex-col justify-between p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#d4af37]/15">
          {/* Main Large Display Image */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#071611]">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />
            
            {/* Authenticity Hallmark Tag */}
            <div className="absolute bottom-3 left-3 bg-[#081611]/90 backdrop-blur-xs border border-[#d4af37]/40 px-3 py-1.5 flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase text-[#eed36e]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Silk Mark Certified &bull; 100% Heirloom</span>
            </div>
          </div>

          {/* Thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-20 shrink-0 border transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-[#eed36e] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                      : 'border-[#d4af37]/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Editorial Information & Purchase Flow */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-none">
          <div>
            {/* Eyebrow / Origin */}
            <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#d4af37] mb-2 font-sans">
              <span>{product.craft} &bull; {product.fabric}</span>
              <span className="text-[#a49683]">{product.origin}</span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#fbf8f2] leading-tight font-normal">
              {product.name}
            </h2>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#c8beaf] italic font-serif mt-1 mb-4">
              {product.subtitle}
            </p>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-[#d4af37]/20">
              <span className="font-serif text-2xl sm:text-3xl text-[#fbf8f2] font-semibold">
                {FORMAT_INR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#a49683] line-through font-light">
                  {FORMAT_INR(product.originalPrice)}
                </span>
              )}
              <span className="ml-auto text-[10px] text-[#48c78e] tracking-wider uppercase font-medium">
                Complimentary Bespoke Stitching & Shipping
              </span>
            </div>

            {/* Artisan Weave Metrics */}
            <div className="grid grid-cols-2 gap-3 py-4 border-b border-[#d4af37]/20 text-xs">
              <div className="flex items-center gap-2 text-[#e6ded2]">
                <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{product.weaveHours} Hours Handloom Looming</span>
              </div>
              <div className="flex items-center gap-2 text-[#e6ded2]">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Zari: {(product as any).zariType || 'Pure Gold Zari'}</span>
              </div>
            </div>

            {/* Blouse Stitching Customization */}
            <div className="py-4 border-b border-[#d4af37]/20">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#c59b27] font-sans mb-2">
                Atelier Blouse Customization
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(
                  [
                    'Unstitched Fabric',
                    'Classic Sleeveless',
                    'Royal Elbow Sleeve',
                    'Bespoke Custom Stitching',
                  ] as const
                ).map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedBlouseStyle(style)}
                    className={`p-2.5 text-left border text-[11px] transition-all cursor-pointer ${
                      selectedBlouseStyle === style
                        ? 'border-[#eed36e] bg-[#0c241b] text-[#fbf8f2]'
                        : 'border-[#d4af37]/20 bg-[#071611]/60 text-[#a99e8d] hover:border-[#d4af37]/50 hover:text-[#f5f0e8]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            {selectedBlouseStyle !== 'Unstitched Fabric' && (
              <div className="py-4 border-b border-[#d4af37]/20">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#c59b27] font-sans">
                    Blouse Size (Inches Bust)
                  </label>
                  <span className="text-[10px] text-[#a49683] underline cursor-pointer">
                    Bespoke Size Guide
                  </span>
                </div>
                <div className="flex gap-2">
                  {['XS (34)', 'S (36)', 'M (38)', 'L (40)', 'XL (42)', 'Custom'].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`flex-1 py-1.5 text-xs border transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'border-[#eed36e] bg-[#c59b27] text-[#081611] font-bold'
                          : 'border-[#d4af37]/20 text-[#c8beaf] hover:border-[#eed36e]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Gift Wrap Toggle */}
            <div className="py-3 border-b border-[#d4af37]/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#eed36e]" />
                <span className="text-xs text-[#e6ded2]">Royal Scented Saffron Box Trousseau Gift Wrap</span>
              </div>
              <button
                onClick={() => setIncludeGiftWrap(!includeGiftWrap)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                  includeGiftWrap ? 'bg-[#c59b27]' : 'bg-[#0b1f18] border border-[#d4af37]/30'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-[#fbf8f2] transition-transform ${
                    includeGiftWrap ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Tabbed Specs (Craft / Care / Details) */}
            <div className="pt-4">
              <div className="flex border-b border-[#d4af37]/20 text-xs">
                <button
                  onClick={() => setActiveTab('craft')}
                  className={`pb-2 mr-4 uppercase tracking-wider font-sans cursor-pointer ${
                    activeTab === 'craft'
                      ? 'border-b-2 border-[#eed36e] text-[#eed36e]'
                      : 'text-[#8e8272] hover:text-[#d6cebf]'
                  }`}
                >
                  Weaver Story
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 mr-4 uppercase tracking-wider font-sans cursor-pointer ${
                    activeTab === 'details'
                      ? 'border-b-2 border-[#eed36e] text-[#eed36e]'
                      : 'text-[#8e8272] hover:text-[#d6cebf]'
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`pb-2 uppercase tracking-wider font-sans cursor-pointer ${
                    activeTab === 'care'
                      ? 'border-b-2 border-[#eed36e] text-[#eed36e]'
                      : 'text-[#8e8272] hover:text-[#d6cebf]'
                  }`}
                >
                  Heritage Care
                </button>
              </div>

              <div className="pt-3 text-xs text-[#c8beaf] min-h-[60px] leading-relaxed">
                {activeTab === 'craft' && <p>{product.artisanStory}</p>}
                {activeTab === 'details' && (
                  <ul className="list-disc pl-4 space-y-1">
                    {product.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                )}
                {activeTab === 'care' && <p>{product.careGuide}</p>}
              </div>
            </div>

          </div>

          {/* Bottom Actions Row */}
          <div className="mt-6 pt-4 border-t border-[#d4af37]/25 flex items-center gap-3">
            {/* Quantity */}
            <div className="flex items-center border border-[#d4af37]/30 bg-[#071611]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-sm text-[#f5f0e8] hover:text-[#eed36e]"
              >
                -
              </button>
              <span className="px-2 text-xs font-semibold text-[#eed36e]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-sm text-[#f5f0e8] hover:text-[#eed36e]"
              >
                +
              </button>
            </div>

            {/* Add To Bag Primary */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAdd}
              className={`flex-1 py-3.5 px-6 font-sans text-xs tracking-[0.24em] uppercase font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                addedAnimation
                  ? 'bg-[#1b4332] text-[#48c78e] border border-[#48c78e]'
                  : 'bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] shadow-[0_4px_20px_rgba(197,155,39,0.3)]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Shopping Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Acquire Masterpiece</span>
                </>
              )}
            </motion.button>

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onToggleWishlist(product)}
              className={`p-3.5 border transition-all cursor-pointer ${
                isWishlisted
                  ? 'border-[#c59b27] bg-[#c59b27] text-[#081611]'
                  : 'border-[#d4af37]/30 bg-[#081913] text-[#e6ded2] hover:text-[#eed36e] hover:border-[#eed36e]'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </motion.button>
          </div>

        </div>

      </motion.div>

    </div>
  );
};
