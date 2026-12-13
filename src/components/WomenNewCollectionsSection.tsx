import React, { useState } from 'react';
import { motion } from 'motion/react';

interface WomenNewCollectionsSectionProps {
  onExploreCategory: (category: string) => void;
}

export const WomenNewCollectionsSection: React.FC<WomenNewCollectionsSectionProps> = ({
  onExploreCategory,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cards = [
    {
      id: 'sarees',
      image: '/assets/s3-sarees.jpg',
      kicker: 'NEW COLLECTION',
      title: 'SAREES',
      line: 'Tradition in a new light.',
      categoryTarget: 'women:sarees',
      alt: 'Model seated in an ivory saree with delicate golden weaves',
    },
    {
      id: 'kurta-sets',
      image: '/assets/s3-kurta.jpg',
      kicker: 'NEW COLLECTION',
      title: 'KURTA SETS',
      line: 'Everyday elegance, elevated.',
      categoryTarget: 'women:kurta-sets',
      alt: 'Model in an embroidered rose kurta set seated gracefully',
    },
    {
      id: 'dresses-sets',
      image: '/assets/s3-dresses.jpg',
      kicker: 'NEW COLLECTION',
      title: 'DRESSES & SETS',
      line: 'Modern silhouettes for every you.',
      categoryTarget: 'women:dresses',
      alt: 'Model standing in an exquisite cream ivory anarkali dress and set',
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      id="women-new" 
      aria-label="New collections for women"
      className="relative py-24 md:py-32 overflow-hidden bg-[#162215] select-none"
    >
      {/* Background Environment Image (Sunlit Botanical Shadows on Moss Green Plaster) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <picture>
          <img
            src="/assets/s3-bg.jpg"
            alt="Warm sunlit botanical wall background"
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
          />
        </picture>
        
        {/* Scrim Overlay matching reference */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(180deg, rgba(12, 20, 12, 0.72) 0%, rgba(12, 20, 12, 0.25) 26%, rgba(12, 20, 12, 0.12) 52%, rgba(10, 17, 10, 0.5) 100%),
              radial-gradient(58% 42% at 50% 16%, rgba(8, 14, 9, 0.42), transparent 70%)
            `
          }}
        />

        {/* Top & Bottom Seamless Transitions */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#0f1d15] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#081611] to-transparent pointer-events-none" />
      </div>

      {/* Left Side Vertical Rail: Lotus + "MODERN ROOTED ALWAYS YOU" */}
      <motion.aside 
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden xl:flex absolute left-8 2xl:left-14 top-36 z-20 flex-col items-center gap-3 pointer-events-none select-none text-center"
        aria-hidden="true"
      >
        {/* Lotus Flower SVG matching reference */}
        <svg 
          viewBox="0 0 40 32" 
          className="w-9 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.2] mb-1"
        >
          <path d="M20 4c2.5 4 2.5 9 0 13-2.5-4-2.5-9 0-13zM12 8c4 2.5 6.5 7 6.5 11.5C14 18 11 13.5 12 8zM28 8c1 5.5-2 10-6.5 11.5 0-4.5 2.5-9 6.5-11.5zM5 14c4.5.7 8.5 3.8 10.5 8C11 22 7 19 5 14zM35 14c-2 5-6 8-10.5 8 2-4.2 6-7.3 10.5-8z" />
        </svg>

        <div 
          className="flex flex-col items-center text-[10px] tracking-[0.38em] uppercase text-[#dfcfab] font-sans leading-relaxed"
          style={{ textIndent: '0.38em' }}
        >
          <span>MODERN</span>
          <span>ROOTED</span>
          <span>ALWAYS</span>
          <span>YOU</span>
        </div>

        <span className="w-[1px] h-16 bg-[#c9a35f]/60 mt-1 block" />
      </motion.aside>

      {/* Right Side Vertical Rail: "ELEGANCE LIVES IN EVERY DETAIL" */}
      <motion.aside 
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden xl:flex absolute right-8 2xl:right-14 top-44 z-20 flex-col items-center gap-3 pointer-events-none select-none text-center"
        aria-hidden="true"
      >
        <div 
          className="flex flex-col items-center text-[10px] tracking-[0.38em] uppercase text-[#dfcfab] font-sans leading-relaxed"
          style={{ textIndent: '0.38em' }}
        >
          <span>ELEGANCE</span>
          <span>LIVES</span>
          <span>IN EVERY</span>
          <span>DETAIL</span>
        </div>

        <span className="w-[1px] h-16 bg-[#c9a35f]/60 mt-1 block" />
      </motion.aside>

      {/* Section Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.header 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 md:mb-18"
        >
          <p className="text-[10.5px] sm:text-[11.5px] font-normal tracking-[0.42em] uppercase text-[#c9a35f] mb-3 font-sans">
            NEW ARRIVALS
          </p>

          <h2 
            className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#f7efdc] leading-[1.14] uppercase tracking-[0.04em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            New Collections<br />
            For Women
          </h2>

          {/* Ornamental Divider: Two lines with central diamond ◆ */}
          <div className="flex items-center justify-center gap-3 my-5">
            <motion.span 
              className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f]/80 to-[#c9a35f]" 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ originX: 1 }}
            />
            <motion.span 
              className="w-2 h-2 rotate-45 bg-[#c9a35f]" 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            />
            <motion.span 
              className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f]/80 to-[#c9a35f]" 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ originX: 0 }}
            />
          </div>

          <p 
            className="font-serif text-sm sm:text-base md:text-lg text-[rgba(240,232,212,0.95)] tracking-wide font-normal"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Fresh silhouettes. Timeless craftsmanship. Made for you.
          </p>
        </motion.header>

        {/* The 3 Arched Collection Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 max-w-[1360px] mx-auto">
          {cards.map((card, idx) => (
            <motion.article
              key={card.id}
              onClick={() => onExploreCategory(card.categoryTarget)}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: idx * 0.16, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className={`group relative flex-1 w-full max-w-[420px] aspect-[397/551] rounded-t-[999px] rounded-b-[16px] overflow-hidden border transition-all duration-500 cursor-pointer shadow-[0_26px_60px_rgba(10,18,12,0.45)] hover:shadow-[0_34px_80px_rgba(10,18,12,0.7)] ${
                activeIndex === idx 
                  ? 'border-[#eccf8b] ring-1 ring-[#eccf8b]/30' 
                  : 'border-[#d6b26e]/65 hover:border-[#eccf8b]'
              }`}
            >
              {/* Card Image */}
              <img
                src={card.image}
                alt={card.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.96] contrast-[1.03]"
                loading="lazy"
              />

              {/* Scrim Overlay at the bottom */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(10, 16, 11, 0) 40%, rgba(10, 16, 11, 0.6) 65%, rgba(7, 11, 8, 0.94) 100%)'
                }}
              />

              {/* Arched Inner Border Line Accent */}
              <div className="absolute inset-1.5 rounded-t-[999px] rounded-b-[12px] border border-[#c9a35f]/20 pointer-events-none transition-colors group-hover:border-[#eccf8b]/40" />

              {/* Content Caption at the bottom */}
              <div className="absolute inset-x-6 bottom-7 text-center z-10 flex flex-col items-center">
                <p 
                  className="text-[9.5px] sm:text-[10.5px] tracking-[0.4em] uppercase text-[#eccf8b] font-sans font-medium mb-1.5"
                  style={{ textIndent: '0.4em' }}
                >
                  {card.kicker}
                </p>

                <h3 
                  className="font-serif font-medium text-2xl sm:text-3xl text-[#f7efdc] uppercase tracking-[0.06em] mb-1 leading-snug group-hover:text-[#f9ecc4] transition-colors"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {card.title}
                </h3>

                <p 
                  className="font-serif text-xs sm:text-[14px] text-[rgba(240,232,212,0.95)] mb-4 font-normal"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {card.line}
                </p>

                {/* Explore Button */}
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onExploreCategory(card.categoryTarget);
                  }}
                  className="inline-flex items-center justify-center gap-3 px-6 py-2.5 bg-transparent group-hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 group-hover:border-[#eccf8b] text-[#efe4c8] group-hover:text-[#f7efdc] font-sans text-[10.5px] tracking-[0.22em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
                >
                  <span>EXPLORE</span>
                  <svg 
                    viewBox="0 0 28 10" 
                    className="w-5 h-2 stroke-current fill-none stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M0 5h24M20 1l5 4-5 4" />
                  </svg>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carousel Pagination Controls matching reference */}
        <div className="flex items-center justify-center gap-6 mt-12 md:mt-16">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-[rgba(222,209,176,0.55)] hover:border-[#c9a35f] text-[#efe4c8] hover:text-[#eccf8b] hover:bg-[#c9a35f]/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous Collection"
          >
            <svg viewBox="0 0 16 12" className="w-4 h-3 stroke-current fill-none stroke-[1.3]">
              <path d="M16 6H4M7 2 3 6l4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>

          <p className="flex items-center gap-3 text-xs tracking-[0.18em] text-[rgba(238,228,205,0.96)] font-sans">
            <span>0{activeIndex + 1}</span>
            <span className="w-10 h-[1px] bg-[#c9a35f]/70 block" />
            <span>03</span>
          </p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-[rgba(222,209,176,0.55)] hover:border-[#c9a35f] text-[#efe4c8] hover:text-[#eccf8b] hover:bg-[#c9a35f]/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next Collection"
          >
            <svg viewBox="0 0 16 12" className="w-4 h-3 stroke-current fill-none stroke-[1.3]">
              <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        {/* Bottom Right Tagline */}
        <div className="hidden sm:flex justify-end mt-4 text-[9.5px] tracking-[0.3em] uppercase text-[#dfcfab]/75 font-sans">
          <span>MADE&emsp;FOR&emsp;WHAT&rsquo;S NEXT</span>
        </div>

      </div>
    </section>
  );
};
