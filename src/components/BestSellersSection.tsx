import React from 'react';
import { motion } from 'motion/react';

interface BestSellersSectionProps {
  onExploreCategory: (category: string) => void;
  onNavigateToStory: () => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  onExploreCategory,
  onNavigateToStory,
}) => {
  return (
    <>
      {/* ================= S05 · BEST SELLERS ASYMMETRIC GRID ================= */}
      <section 
        id="best-sellers" 
        aria-label="Best sellers"
        className="relative py-24 md:py-32 overflow-hidden bg-[#0e1d14] select-none"
      >
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <picture>
            <img
              src="/assets/s5-bg.jpg"
              alt="Deep emerald palace courtyard wall"
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.04]"
              loading="lazy"
            />
          </picture>

          {/* Ambient Scrim Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(14, 29, 20, 0.75) 0%, rgba(14, 29, 20, 0.3) 30%, rgba(14, 29, 20, 0.3) 70%, rgba(10, 20, 14, 0.88) 100%)'
            }}
          />

          {/* Seams */}
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#16240f] to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#162719] to-transparent pointer-events-none" />
        </div>

        {/* Left Side Vertical Rail: Lotus + "A STORY IN EVERY DRAPE" */}
        <motion.aside 
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden xl:flex absolute left-8 2xl:left-14 top-36 z-20 flex-col items-start gap-3 pointer-events-none select-none"
          aria-hidden="true"
        >
          <span className="w-[1px] h-16 bg-[#c9a35f]/60 ml-3.5 mb-1 block" />

          <svg 
            viewBox="0 0 40 32" 
            className="w-8 h-6 text-[#c9a35f] stroke-current fill-none stroke-[1.2] ml-0.5"
          >
            <path d="M20 4c2.5 4 2.5 9 0 13-2.5-4-2.5-9 0-13zM12 8c4 2.5 6.5 7 6.5 11.5C14 18 11 13.5 12 8zM28 8c1 5.5-2 10-6.5 11.5 0-4.5 2.5-9 6.5-11.5zM5 14c4.5.7 8.5 3.8 10.5 8C11 22 7 19 5 14zM35 14c-2 5-6 8-10.5 8 2-4.2 6-7.3 10.5-8z" />
          </svg>

          <div 
            className="flex flex-col items-start text-[10px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed text-left"
            style={{ textIndent: '0.3em' }}
          >
            <span>A STORY</span>
            <span>IN EVERY</span>
            <span>DRAPE</span>
          </div>
        </motion.aside>

        {/* Right Side Vertical Rail: "CRAFTED FOR TODAY" */}
        <motion.aside 
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden xl:flex absolute right-8 2xl:right-14 top-36 z-20 flex-col items-end gap-3 pointer-events-none select-none text-right"
          aria-hidden="true"
        >
          <span className="w-[1px] h-14 bg-[#c9a35f]/60 mr-0 mb-1 block" />

          <div 
            className="flex flex-col items-end text-[10px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed text-right"
            style={{ textIndent: '0.3em' }}
          >
            <span>CRAFTED</span>
            <span>FOR</span>
            <span>TODAY</span>
          </div>
        </motion.aside>

        {/* Main Section Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          
          {/* Section Header */}
          <motion.header 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-14 md:mb-18"
          >
            <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.46em] uppercase text-[#cbb684] mb-3 font-sans">
              RANGREZ ATELIER
            </p>

            <h2 
              className="font-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#f2ecdc] uppercase tracking-[0.038em] leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Best Sellers
            </h2>

            {/* Ornamental Divider with Diamond ◆ */}
            <div className="flex items-center justify-center gap-3 my-4">
              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f]/80 to-[#c9a35f] origin-right" 
              />
              <motion.span 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="w-2 h-2 rotate-45 bg-[#c9a35f]" 
              />
              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f]/80 to-[#c9a35f] origin-left" 
              />
            </div>

            <p 
              className="font-serif text-sm sm:text-base md:text-lg text-[#ece3cb] tracking-wide font-normal"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              The pieces our customers reach for most.
            </p>
          </motion.header>

          {/* Asymmetric 4-Card Grid matching Screenshot 2 & 6 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 max-w-[1360px] mx-auto">
            
            {/* Card 01: Embroidered Sarees (Tall Left Card) */}
            <motion.article 
              onClick={() => onExploreCategory('women:sarees')}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.985 }}
              className="lg:col-span-4 group relative aspect-[3/4.2] sm:aspect-[3/4.6] lg:aspect-[3/4.4] border border-[rgba(206,170,100,0.7)] hover:border-[#eccf8b] shadow-[0_18px_50px_rgba(6,11,7,0.5)] overflow-hidden transition-all duration-500 cursor-pointer"
            >
              <img
                src="/assets/s5-p1.jpg"
                alt="Model seated in an embroidered floral saree"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
                loading="lazy"
              />
              
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(8, 14, 9, 0.45) 0%, rgba(8, 14, 9, 0.15) 30%, rgba(8, 14, 9, 0.6) 75%, rgba(6, 11, 7, 0.92) 100%)'
                }}
              />

              {/* Top Details */}
              <div className="absolute top-6 left-6 z-10 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-2 text-[#c9a35f] text-xs font-mono font-semibold tracking-wider">
                  <span>01</span>
                  <span className="w-8 h-[1px] bg-[#c9a35f]/70" />
                </div>
                <h3 
                  className="font-serif font-medium text-2xl sm:text-3xl text-[#f7efdc] leading-tight mb-2 group-hover:text-[#f9ecc4] transition-colors"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Embroidered<br />Sarees
                </h3>
                <p 
                  className="font-serif text-sm text-[rgba(240,232,212,0.92)] font-light leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Grace in<br />every drape.
                </p>
              </div>

              {/* Bottom "Shop Now" Action */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#efe4c8] group-hover:text-[#f7efdc] font-sans font-medium">
                  SHOP NOW
                </span>
                <div className="w-8 h-8 rounded-full border border-[#c9a35f]/60 group-hover:border-[#eccf8b] group-hover:bg-[#c9a35f]/20 flex items-center justify-center transition-all text-[#efe4c8]">
                  <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 stroke-current fill-none stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5">
                    <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.article>

            {/* Middle Column (Two Stacked Cards: 02 & 03) */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-7">
              
              {/* Card 02: Kurta Sets (with circular "NEW ARRIVAL" badge) */}
              <motion.article 
                onClick={() => onExploreCategory('women:kurta-sets')}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                className="group relative flex-1 aspect-[16/10] sm:aspect-[16/9.5] border border-[rgba(206,170,100,0.7)] hover:border-[#eccf8b] shadow-[0_18px_50px_rgba(6,11,7,0.5)] overflow-hidden transition-all duration-500 cursor-pointer"
              >
                <img
                  src="/assets/s5-p2.jpg"
                  alt="Sage green embroidered kurta on wooden hanger"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
                  loading="lazy"
                />

                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, rgba(8, 14, 9, 0.45) 0%, rgba(8, 14, 9, 0.15) 30%, rgba(8, 14, 9, 0.6) 75%, rgba(6, 11, 7, 0.92) 100%)'
                  }}
                />

                {/* Circular "NEW ARRIVAL" Seal Badge matching screenshot */}
                <motion.div 
                  whileHover={{ rotate: 12 }}
                  className="absolute top-5 right-5 z-20 w-16 h-16 rounded-full bg-[#fcf8f0] text-[#1a2b1e] border-2 border-[#c9a35f] flex flex-col items-center justify-center shadow-lg text-center p-1 pointer-events-none"
                >
                  <span className="text-[8.5px] uppercase font-bold tracking-widest leading-none">NEW</span>
                  <span className="text-[7.5px] uppercase font-semibold tracking-wider leading-none mt-0.5">ARRIVAL</span>
                  <span className="w-5 h-[1px] bg-[#c9a35f] mt-1" />
                </motion.div>

                <div className="absolute top-5 left-5 z-10 flex flex-col items-start">
                  <div className="flex items-center gap-2 mb-1.5 text-[#c9a35f] text-xs font-mono font-semibold tracking-wider">
                    <span>02</span>
                    <span className="w-8 h-[1px] bg-[#c9a35f]/70" />
                  </div>
                  <h3 
                    className="font-serif font-medium text-2xl text-[#f7efdc] leading-tight mb-1 group-hover:text-[#f9ecc4] transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Kurta Sets
                  </h3>
                  <p 
                    className="font-serif text-xs text-[rgba(240,232,212,0.92)] font-light leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Everyday elegance,<br />redefined.
                  </p>
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between">
                  <span className="text-[9.5px] tracking-[0.24em] uppercase text-[#efe4c8] group-hover:text-[#f7efdc] font-sans font-medium">
                    SHOP NOW
                  </span>
                  <div className="w-7 h-7 rounded-full border border-[#c9a35f]/60 group-hover:border-[#eccf8b] group-hover:bg-[#c9a35f]/20 flex items-center justify-center transition-all text-[#efe4c8]">
                    <svg viewBox="0 0 16 12" className="w-3 h-2 stroke-current fill-none stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5">
                      <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </motion.article>

              {/* Card 03: Printed Sarees */}
              <motion.article 
                onClick={() => onExploreCategory('women:sarees')}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                className="group relative flex-1 aspect-[16/10] sm:aspect-[16/9.5] border border-[rgba(206,170,100,0.7)] hover:border-[#eccf8b] shadow-[0_18px_50px_rgba(6,11,7,0.5)] overflow-hidden transition-all duration-500 cursor-pointer"
              >
                <img
                  src="/assets/s5-p3.jpg"
                  alt="Printed saree fabric folded beside jasmine flowers"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
                  loading="lazy"
                />

                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, rgba(8, 14, 9, 0.45) 0%, rgba(8, 14, 9, 0.15) 30%, rgba(8, 14, 9, 0.6) 75%, rgba(6, 11, 7, 0.92) 100%)'
                  }}
                />

                <div className="absolute top-5 left-5 z-10 flex flex-col items-start">
                  <div className="flex items-center gap-2 mb-1.5 text-[#c9a35f] text-xs font-mono font-semibold tracking-wider">
                    <span>03</span>
                    <span className="w-8 h-[1px] bg-[#c9a35f]/70" />
                  </div>
                  <h3 
                    className="font-serif font-medium text-2xl text-[#f7efdc] leading-tight mb-1 group-hover:text-[#f9ecc4] transition-colors"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Printed Sarees
                  </h3>
                  <p 
                    className="font-serif text-xs text-[rgba(240,232,212,0.92)] font-light leading-snug"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Art in<br />every thread.
                  </p>
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between">
                  <span className="text-[9.5px] tracking-[0.24em] uppercase text-[#efe4c8] group-hover:text-[#f7efdc] font-sans font-medium">
                    SHOP NOW
                  </span>
                  <div className="w-7 h-7 rounded-full border border-[#c9a35f]/60 group-hover:border-[#eccf8b] group-hover:bg-[#c9a35f]/20 flex items-center justify-center transition-all text-[#efe4c8]">
                    <svg viewBox="0 0 16 12" className="w-3 h-2 stroke-current fill-none stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5">
                      <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </motion.article>

            </div>

            {/* Card 04: Kalakaari Collection (Tall Right Card) */}
            <motion.article 
              onClick={() => onExploreCategory('kalakaari')}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.985 }}
              className="lg:col-span-4 group relative aspect-[3/4.2] sm:aspect-[3/4.6] lg:aspect-[3/4.4] border border-[rgba(206,170,100,0.7)] hover:border-[#eccf8b] shadow-[0_18px_50px_rgba(6,11,7,0.5)] overflow-hidden transition-all duration-500 cursor-pointer"
            >
              <img
                src="/assets/s5-p4.jpg"
                alt="Model in deep red kalakaari drape"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
                loading="lazy"
              />

              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(8, 14, 9, 0.45) 0%, rgba(8, 14, 9, 0.15) 30%, rgba(8, 14, 9, 0.6) 75%, rgba(6, 11, 7, 0.92) 100%)'
                }}
              />

              <div className="absolute top-6 left-6 z-10 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-2 text-[#c9a35f] text-xs font-mono font-semibold tracking-wider">
                  <span>04</span>
                  <span className="w-8 h-[1px] bg-[#c9a35f]/70" />
                </div>
                <h3 
                  className="font-serif font-medium text-2xl sm:text-3xl text-[#f7efdc] leading-tight mb-2 group-hover:text-[#f9ecc4] transition-colors"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Kalakaari<br />Collection
                </h3>
                <p 
                  className="font-serif text-sm text-[rgba(240,232,212,0.92)] font-light leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Stories<br />woven in<br />tradition.
                </p>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#efe4c8] group-hover:text-[#f7efdc] font-sans font-medium">
                  SHOP NOW
                </span>
                <div className="w-8 h-8 rounded-full border border-[#c9a35f]/60 group-hover:border-[#eccf8b] group-hover:bg-[#c9a35f]/20 flex items-center justify-center transition-all text-[#efe4c8]">
                  <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 stroke-current fill-none stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5">
                    <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.article>

          </div>

          {/* Centered Button & Tagline below cards */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-12 max-w-[1360px] mx-auto gap-4">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onExploreCategory('best-sellers')}
              className="mx-auto sm:mx-0 sm:ml-auto inline-flex items-center justify-center gap-4 px-8 py-3.5 bg-transparent hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 hover:border-[#eccf8b] text-[#efe4c8] hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
            >
              <span>SHOP BEST SELLERS</span>
              <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6]">
                <path d="M0 5h24M20 1l5 4-5 4" />
              </svg>
            </motion.button>
            <div className="hidden sm:block text-[9.5px] tracking-[0.34em] uppercase text-[#dfcfab]/75 font-sans select-none">
              <span>WEAR&emsp;WHAT&emsp;MATTERS</span>
            </div>
          </div>

        </div>
      </section>

      {/* ================= S06 · CRAFTSMANSHIP PROMISE BAR ================= */}
      <section 
        id="craft" 
        aria-label="The Rangrez promise"
        className="relative py-12 md:py-16 bg-[#162719] border-y border-[rgba(201,163,95,0.35)] select-none"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          
          {/* Top Diamond Ornament Line */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f]/60 to-[#c9a35f] origin-right" 
            />
            <motion.span 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="w-2 h-2 rotate-45 bg-[#c9a35f]" 
            />
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-24 sm:w-36 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f]/60 to-[#c9a35f] origin-left" 
            />
          </div>

          {/* 4 Trust Value Pillars matching Screenshot 1 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center text-center">
            
            {/* Pillar 1: Lotus / Authentic Craftsmanship */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col items-center gap-3 px-3"
            >
              <svg viewBox="0 0 40 32" className="w-8 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.3]">
                <path d="M20 4c2.5 4 2.5 9 0 13-2.5-4-2.5-9 0-13zM12 8c4 2.5 6.5 7 6.5 11.5C14 18 11 13.5 12 8zM28 8c1 5.5-2 10-6.5 11.5 0-4.5 2.5-9 6.5-11.5zM5 14c4.5.7 8.5 3.8 10.5 8C11 22 7 19 5 14zM35 14c-2 5-6 8-10.5 8 2-4.2 6-7.3 10.5-8z" />
              </svg>
              <div className="text-[10.5px] sm:text-[11.5px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed">
                <span>AUTHENTIC</span><br />
                <span>CRAFTSMANSHIP</span>
              </div>
            </motion.div>

            {/* Pillar 2: Shield / Premium Quality */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col items-center gap-3 px-3 border-l border-[rgba(201,163,95,0.25)]"
            >
              <svg viewBox="0 0 32 36" className="w-7 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.3]">
                <path d="M16 2 29 7v10c0 8.5-5.5 14.5-13 17C8.5 31.5 3 25.5 3 17V7z" />
              </svg>
              <div className="text-[10.5px] sm:text-[11.5px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed">
                <span>PREMIUM</span><br />
                <span>QUALITY</span>
              </div>
            </motion.div>

            {/* Pillar 3: Truck / Safe & Reliable Shipping */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col items-center gap-3 px-3 border-l-0 lg:border-l border-[rgba(201,163,95,0.25)]"
            >
              <svg viewBox="0 0 44 32" className="w-8 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.3]">
                <rect x="4" y="6" width="22" height="16" rx="1.5" />
                <path d="M26 11h7l6 6v5h-13" />
                <circle cx="12" cy="26" r="3.4" />
                <circle cx="32" cy="26" r="3.4" />
              </svg>
              <div className="text-[10.5px] sm:text-[11.5px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed">
                <span>SAFE &amp; RELIABLE</span><br />
                <span>SHIPPING</span>
              </div>
            </motion.div>

            {/* Pillar 4: Heart / Loved By Thousands */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col items-center gap-3 px-3 border-l border-[rgba(201,163,95,0.25)]"
            >
              <svg viewBox="0 0 36 32" className="w-7 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.3]">
                <path d="M18 29 6.6 18a7.5 7.5 0 0 1 0-10.7 7.7 7.7 0 0 1 10.8 0l.6.6.6-.6a7.7 7.7 0 0 1 10.8 0 7.5 7.5 0 0 1 0 10.7z" />
              </svg>
              <div className="text-[10.5px] sm:text-[11.5px] tracking-[0.3em] uppercase text-[#e2d6b8] font-sans leading-relaxed">
                <span>LOVED</span><br />
                <span>BY THOUSANDS</span>
              </div>
            </motion.div>

          </div>

          {/* Bottom Diamond Ornament Line */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f]/60 to-[#c9a35f] origin-right" 
            />
            <motion.span 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="w-2 h-2 rotate-45 bg-[#c9a35f]" 
            />
            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-24 sm:w-36 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f]/60 to-[#c9a35f] origin-left" 
            />
          </div>

        </div>
      </section>

      {/* ================= S07 · EDITORIAL BRAND STORY ================= */}
      <section 
        id="storyEd" 
        aria-label="Our story"
        className="relative py-24 md:py-32 bg-[#122316] select-none"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Media with Offset Gold Frame matching Screenshot 5 */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              {/* Offset Gold Border Frame */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute -top-3.5 -left-3.5 right-3.5 bottom-3.5 border border-[#c9a35f]/70 rounded-xs pointer-events-none" 
              />

              {/* Main Image Mask */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-xs shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
                <img
                  src="/assets/s7-story.jpg"
                  alt="Model in an embroidered saree beside carved wood"
                  className="w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.03]"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Right Copy */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col items-start lg:pl-6"
            >
              <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.42em] uppercase text-[#c9a35f] mb-3 font-sans">
                OUR STORY
              </p>

              <h2 
                className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#f7efdc] leading-[1.12] mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Tradition lives<br />
                <em className="italic font-normal text-[#eccf8b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  beautifully.
                </em>
              </h2>

              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="w-14 h-[1.5px] bg-[#c9a35f] block mb-6 origin-left" 
              />

              <p className="text-sm sm:text-base text-[#dcd0ae] leading-relaxed mb-4 font-light">
                Thoughtfully curated sarees, kurtas and timeless pieces &mdash; bringing India&rsquo;s finest craftsmanship to your everyday.
              </p>

              <p 
                className="font-serif italic text-base sm:text-lg text-[#eccf8b] mb-8 font-light"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Rooted in tradition. Woven for tomorrow.
              </p>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onNavigateToStory}
                className="inline-flex items-center gap-4 px-8 py-3.5 bg-transparent hover:bg-[#c9a35f]/15 border border-[#c9a35f]/75 hover:border-[#eccf8b] text-[#efe4c8] hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
              >
                <span>DISCOVER OUR STORY</span>
                <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6]">
                  <path d="M0 5h24M20 1l5 4-5 4" />
                </svg>
              </motion.button>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
};
