import React from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Product, FORMAT_INR } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group relative flex flex-col bg-[#0b1f18]/60 border border-[#d4af37]/15 hover:border-[#d4af37]/45 transition-all duration-400 overflow-hidden"
    >
      
      {/* Image Container with Badges & Hover Actions */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#071712]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.92] contrast-[1.04]"
          loading="lazy"
        />

        {/* Subtle Dark Gradient Overlay at base of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#081611]/90 via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Badges (Top Left) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isKalakaariEdition && (
            <span className="px-2.5 py-1 bg-[#2b0c14]/90 backdrop-blur-xs text-[#eed36e] text-[9px] tracking-[0.2em] uppercase font-semibold border border-[#eed36e]/40 shadow-xs">
              Kalakaari Edition
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 bg-[#0b1f18]/90 backdrop-blur-xs text-[#f5f0e8] text-[9px] tracking-[0.2em] uppercase font-medium border border-[#d4af37]/30">
              New Arrival
            </span>
          )}
          {product.isBestSeller && !product.isNewArrival && (
            <span className="px-2.5 py-1 bg-[#c59b27]/90 text-[#081611] text-[9px] tracking-[0.2em] uppercase font-bold">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button (Top Right) */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.88 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${
            isWishlisted
              ? 'bg-[#c59b27] text-[#081611] shadow-[0_0_12px_rgba(212,175,55,0.7)]'
              : 'bg-black/50 text-[#f5f0e8] hover:text-[#eed36e] hover:bg-black/70'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : 'stroke-[1.6]'}`} />
        </motion.button>

        {/* Hover Quick Actions Bar (Bottom of image) */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#081611] to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between gap-2 z-10">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onQuickView(product)}
            className="flex-1 py-2 px-3 bg-[#0d2920]/90 hover:bg-[#12382c] border border-[#d4af37]/30 text-[#f5f0e8] text-[10px] tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#eed36e]" />
            <span>Examine</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onAddToCart(product)}
            className="flex-1 py-2 px-3 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] text-[10px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </motion.button>
        </div>

        {/* Weave Time Micro Indicator */}
        <div className="absolute bottom-3 left-3 group-hover:opacity-0 transition-opacity text-[10px] text-[#e6ca65] tracking-widest font-sans uppercase">
          <span>{product.weaveHours}h Handloom Craft</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-[#081913]">
        <div>
          {/* Craft and Fabric Subtitle */}
          <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#d4af37]/80 mb-1.5">
            <span>{product.craft}</span>
            <span className="text-[#a49683]">{product.fabric}</span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onQuickView(product)}
            className="font-serif text-lg sm:text-xl text-[#f5f0e8] group-hover:text-[#eed36e] transition-colors cursor-pointer leading-snug line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-[11px] text-[#a99e8d] line-clamp-1 mt-1 font-light italic">
            {product.subtitle}
          </p>
        </div>

        {/* Pricing & Callout */}
        <div className="mt-4 pt-3 border-t border-[#d4af37]/15 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-base sm:text-lg text-[#fbf8f2] font-semibold">
              {FORMAT_INR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8e8272] line-through font-light">
                {FORMAT_INR(product.originalPrice)}
              </span>
            )}
          </div>

          <span className="text-[10px] text-[#eed36e] tracking-widest uppercase">
            {product.origin.split(',')[0]}
          </span>
        </div>

      </div>
    </motion.div>
  );
};
