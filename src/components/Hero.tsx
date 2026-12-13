import React from 'react';
import { motion, type Variants } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
  onNewArrivalsClick: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.25,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onNewArrivalsClick }) => {
  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#0f1d15] select-none">
      
      {/* Background Image Layer with Cinematic Luxury Ken Burns Drift */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <picture>
          <img
            src="/assets/women-clean.jpg"
            alt="Indian woman in embroidered champagne saree seated in a deep green heritage room"
            className="w-full h-full object-cover object-[62%_30%] filter brightness-[0.98] contrast-[1.02]"
          />
        </picture>

        {/* Ambient Dark Emerald Veil for Text Readability */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, rgba(6, 12, 8, 0.62) 0%, rgba(6, 12, 8, 0.38) 42%, rgba(6, 12, 8, 0.05) 75%, rgba(6, 12, 8, 0) 100%)'
          }}
        />

        {/* Top Header Fade */}
        <div 
          className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(9, 16, 11, 0.55) 0%, rgba(9, 16, 11, 0.2) 60%, rgba(9, 16, 11, 0) 100%)'
          }}
        />

        {/* Bottom Seam into Content */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(15, 26, 16, 0) 0%, rgba(15, 26, 16, 0.6) 65%, rgba(15, 26, 16, 0.95) 100%)'
          }}
        />
      </motion.div>

      {/* Main Slide Content (Left Side) */}
      <div className="relative z-10 w-full h-full max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-24 flex items-center">
        <motion.div 
          className="max-w-xl lg:max-w-2xl pt-16 sm:pt-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          
          {/* Eyebrow: TRADITION MEETS TOMORROW with line to the right */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-4 sm:mb-6">
            <span className="text-[10px] sm:text-[11.5px] font-normal tracking-[0.34em] uppercase text-[#d6c496] font-sans">
              TRADITION MEETS TOMORROW
            </span>
            <motion.span 
              className="w-12 sm:w-16 h-[1px] bg-[#c9a35f]/85 block" 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
            />
          </motion.div>

          {/* Main Headline: More Than Fashion */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[94px] text-[#f0e5c6] font-normal leading-[1.05] tracking-[0.004em] drop-shadow-[0_2px_15px_rgba(0,0,0,0.6)] mb-4 sm:mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            More Than<br />
            Fashion
          </motion.h1>

          {/* Italic Subheading: A story in every drape. */}
          <motion.p 
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-[27px] text-[#e4d4aa] italic font-normal tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] mb-8 sm:mb-11"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            A story in every drape.
          </motion.p>

          {/* CTA Row with Two Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5">
            
            {/* Primary Button: EXPLORE COLLECTIONS → */}
            <motion.button
              onClick={onExploreClick}
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group inline-flex items-center justify-between sm:justify-center gap-5 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#c9a35f] hover:bg-[#eccf8b] text-[#241a0c] font-sans font-semibold text-[11px] sm:text-[12px] tracking-[0.22em] uppercase rounded-none cursor-pointer shadow-[0_4px_20px_rgba(201,163,95,0.3)] hover:shadow-[0_8px_28px_rgba(201,163,95,0.45)] transition-colors duration-300"
            >
              <span>EXPLORE COLLECTIONS</span>
              <svg 
                viewBox="0 0 28 10" 
                className="w-6 h-2.5 stroke-current fill-none stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M0 5h24M20 1l5 4-5 4" />
              </svg>
            </motion.button>

            {/* Secondary Ghost Button: NEW ARRIVALS → */}
            <motion.button
              onClick={onNewArrivalsClick}
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group inline-flex items-center justify-between sm:justify-center gap-5 px-7 sm:px-8 py-3.5 sm:py-4 bg-transparent hover:bg-[#efe4c8]/10 border border-[#efe4c8]/50 hover:border-[#f7efdc] text-[#efe4c8] hover:text-[#f7efdc] font-sans font-normal text-[11px] sm:text-[12px] tracking-[0.22em] uppercase rounded-none cursor-pointer backdrop-blur-[2px] transition-colors duration-300"
            >
              <span>NEW ARRIVALS</span>
              <svg 
                viewBox="0 0 28 10" 
                className="w-6 h-2.5 stroke-current fill-none stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M0 5h24M20 1l5 4-5 4" />
              </svg>
            </motion.button>

          </motion.div>

        </motion.div>
      </div>

      {/* Right Side Vertical Editorial Rail */}
      <motion.aside 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex absolute right-10 xl:right-14 top-[24vh] z-20 flex-col items-center gap-4 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div 
          className="flex flex-col items-center text-[9.5px] xl:text-[10.5px] tracking-[0.38em] uppercase text-[#dfcfab] font-sans leading-relaxed text-center"
          style={{ textIndent: '0.38em' }}
        >
          <span>A</span>
          <span>HERITAGE</span>
          <span>WOVEN FOR</span>
          <span>TOMORROW</span>
        </div>
        <motion.i 
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ originY: 0 }}
          className="w-[1px] h-16 xl:h-20 bg-[#c9a35f]/75 block" 
        />
      </motion.aside>

      {/* Bottom Right Corner Editorial Tagline */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="hidden sm:block absolute right-10 xl:right-14 bottom-8 sm:bottom-10 z-20 text-[9.5px] xl:text-[10.5px] tracking-[0.34em] uppercase text-[#dfcfab] font-sans select-none"
        style={{ textIndent: '0.34em' }}
        aria-hidden="true"
      >
        <span>TIMELESS&emsp;ETHICAL&emsp;EXQUISITE</span>
      </motion.div>

    </section>
  );
};
