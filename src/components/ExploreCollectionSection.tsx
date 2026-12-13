import React from 'react';
import { motion } from 'motion/react';

interface ExploreCollectionSectionProps {
  onExploreCategory: (category: string) => void;
}

export const ExploreCollectionSection: React.FC<ExploreCollectionSectionProps> = ({
  onExploreCategory,
}) => {
  return (
    <section 
      id="explore" 
      aria-label="Explore the collection"
      className="relative py-24 md:py-32 overflow-hidden bg-[#243c2c] select-none"
    >
      {/* Background Room Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/s2-room.jpg"
          alt="Palace Salon Room Background"
          className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.04]"
          loading="lazy"
        />

        {/* Top Vignette Gradient */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#162215] to-transparent" />
        {/* Bottom Vignette Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#16240f] to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.header 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 md:mb-18"
        >
          <div className="flex items-center justify-center gap-3.5 mb-3">
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-12 sm:w-16 h-[1px] bg-[#d6be8c]/75 origin-right" 
            />
            <span className="text-[10px] sm:text-[11px] font-normal tracking-[0.44em] uppercase text-[#dcd0ae] font-sans">
              DISCOVER
            </span>
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-12 sm:w-16 h-[1px] bg-[#d6be8c]/75 origin-left" 
            />
          </div>

          <h2 
            className="font-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#efe8d4] uppercase tracking-[0.045em] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Explore The Collection
          </h2>

          <p 
            className="font-serif italic text-base sm:text-lg md:text-xl text-[#e7d9b6] mt-3 font-normal"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Timeless traditions. Modern stories.
          </p>
        </motion.header>

        {/* 2 Wide Showcase Cards Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-[1360px] mx-auto">
          
          {/* Card 1: WOMEN */}
          <motion.article 
            onClick={() => onExploreCategory('women')}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.985 }}
            className="group relative rounded-xl sm:rounded-2xl border border-[rgba(206,170,100,0.8)] hover:border-[#eccf8b] overflow-hidden aspect-[16/11] sm:aspect-[16/10] shadow-[0_20px_50px_rgba(6,11,7,0.5)] hover:shadow-[0_26px_65px_rgba(6,11,7,0.7)] transition-all duration-500 cursor-pointer"
          >
            <img
              src="/assets/s2-card-women.jpg"
              alt="Model in champagne saree seated in warm heritage light"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
              loading="lazy"
            />

            {/* Left Vignette for Typography Readability */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(100deg, rgba(9, 14, 10, 0.75) 0%, rgba(9, 14, 10, 0.45) 38%, rgba(9, 14, 10, 0) 65%)'
              }}
            />

            {/* Card Content Overlay */}
            <div className="absolute left-6 sm:left-10 lg:left-12 top-8 sm:top-12 lg:top-14 max-w-[85%] sm:max-w-[70%] z-10 flex flex-col items-start">
              <h3 
                className="font-serif font-medium text-3xl sm:text-4xl lg:text-[46px] text-[#f3edda] uppercase tracking-[0.055em] leading-none mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                WOMEN
              </h3>

              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="w-12 sm:w-16 h-[1.5px] bg-[#c9a35f] block mb-4 origin-left" 
              />

              <p 
                className="font-serif text-base sm:text-xl lg:text-[22px] text-[#efe6cd] leading-snug mb-6 font-normal"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Elegance in every drape,<br />
                for <em className="font-serif italic text-[#f7efdc]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>every you</em>.
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onExploreCategory('women');
                }}
                className="inline-flex items-center gap-3 px-6 py-2.5 bg-transparent group-hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 group-hover:border-[#eccf8b] text-[#efe4c8] group-hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
              >
                <span>EXPLORE</span>
                <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M0 5h24M20 1l5 4-5 4" />
                </svg>
              </motion.button>
            </div>
          </motion.article>

          {/* Card 2: KALAMKARI */}
          <motion.article 
            onClick={() => onExploreCategory('kalakaari')}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.985 }}
            className="group relative rounded-xl sm:rounded-2xl border border-[rgba(206,170,100,0.8)] hover:border-[#eccf8b] overflow-hidden aspect-[16/11] sm:aspect-[16/10] shadow-[0_20px_50px_rgba(6,11,7,0.5)] hover:shadow-[0_26px_65px_rgba(6,11,7,0.7)] transition-all duration-500 cursor-pointer"
          >
            <img
              src="/assets/s2-card-kala.jpg"
              alt="Hand-painted kalamkari fabric draped beside a brass pot"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
              loading="lazy"
            />

            {/* Left Vignette for Typography Readability */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(100deg, rgba(9, 14, 10, 0.75) 0%, rgba(9, 14, 10, 0.45) 38%, rgba(9, 14, 10, 0) 65%)'
              }}
            />

            {/* Card Content Overlay */}
            <div className="absolute left-6 sm:left-10 lg:left-12 top-8 sm:top-12 lg:top-14 max-w-[85%] sm:max-w-[70%] z-10 flex flex-col items-start">
              <h3 
                className="font-serif font-medium text-3xl sm:text-4xl lg:text-[46px] text-[#f3edda] uppercase tracking-[0.055em] leading-none mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                KALAMKARI
              </h3>

              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="w-12 sm:w-16 h-[1.5px] bg-[#c9a35f] block mb-4 origin-left" 
              />

              <p 
                className="font-serif text-base sm:text-xl lg:text-[22px] text-[#efe6cd] leading-snug mb-6 font-normal"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Art that tells <em className="font-serif italic text-[#f7efdc]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>a story</em>.
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onExploreCategory('kalakaari');
                }}
                className="inline-flex items-center gap-3 px-6 py-2.5 bg-transparent group-hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 group-hover:border-[#eccf8b] text-[#efe4c8] group-hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
              >
                <span>EXPLORE</span>
                <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M0 5h24M20 1l5 4-5 4" />
                </svg>
              </motion.button>
            </div>
          </motion.article>

        </div>

      </div>
    </section>
  );
};
