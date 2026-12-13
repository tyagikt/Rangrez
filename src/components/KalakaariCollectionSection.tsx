import React from 'react';
import { motion } from 'motion/react';

interface KalakaariCollectionSectionProps {
  onExploreCategory: (category: string) => void;
}

export const KalakaariCollectionSection: React.FC<KalakaariCollectionSectionProps> = ({
  onExploreCategory,
}) => {
  const panels = [
    {
      id: 'sarees',
      image: '/assets/s4-p1.jpg',
      title: 'KALAKAARI SAREES',
      line: 'Stories painted in fabric.',
      alt: 'Hand-painted kalamkari saree fabric with floral vine motifs',
    },
    {
      id: 'kurta-sets',
      image: '/assets/s4-p2.jpg',
      title: 'KURTA SETS',
      line: 'Heritage in everyday form.',
      alt: 'Model in a kalamkari kurta set beside a carved stone palace arch',
    },
    {
      id: 'dupattas',
      image: '/assets/s4-p3.jpg',
      title: 'DUPATTAS',
      line: 'A touch of tradition.',
      alt: 'Kalamkari dupatta draped over a hand-carved heritage teak chair',
    },
  ];

  return (
    <section 
      id="kalakaari" 
      aria-label="Kalakaari collection"
      className="relative py-24 md:py-32 overflow-hidden bg-[#16240f] select-none"
    >
      {/* Background Room Atmosphere with Model seated on left */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <picture>
          <img
            src="/assets/s4-room.jpg"
            alt="Kalakaari Atelier Heritage Palace Room with Model"
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.04]"
            loading="lazy"
          />
        </picture>

        {/* Ambient Overlay Scrim for text readability */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(16, 28, 14, 0.72) 0%, rgba(16, 28, 14, 0.3) 35%, rgba(16, 28, 14, 0.25) 65%, rgba(12, 22, 10, 0.85) 100%)'
          }}
        />

        {/* Top & Bottom Gradient Seams */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#243c2c] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#081611] to-transparent" />
      </div>

      {/* Left Side Vertical Rail: Lotus + "ROOTED IN INDIAN ARTISTRY" */}
      <motion.aside 
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden xl:flex absolute left-8 2xl:left-14 top-36 z-20 flex-col items-start gap-3 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="w-[1px] h-16 bg-[#c9a35f]/60 ml-3.5 mb-1 block" />

        {/* Lotus Icon matching reference */}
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
          <span>ROOTED</span>
          <span>IN INDIAN</span>
          <span>ARTISTRY</span>
        </div>
      </motion.aside>

      {/* Right Side Vertical Rail: "HERITAGE INSPIRATION MODERN EXPRESSIONS" */}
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
          <span>HERITAGE</span>
          <span>INSPIRATION</span>
          <span>MODERN</span>
          <span>EXPRESSIONS</span>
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
            DISCOVER
          </p>

          <h2 
            className="font-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-[#f2ecdc] uppercase tracking-[0.028em] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Kalakaari Collection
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
            Art. Culture. Craftsmanship. Woven into every story.
          </p>
        </motion.header>

        {/* Two-Column Stage: Left Editorial Quote & Button + Right 3 Vertical Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end max-w-[1360px] mx-auto">
          
          {/* Left Column: Editorial Quote over the Photograph */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-start pb-4 lg:pb-12"
          >
            <p 
              className="font-serif italic text-2xl sm:text-3xl lg:text-[34px] text-[#f2ecdc] leading-[1.38] font-normal drop-shadow-[0_2px_15px_rgba(0,0,0,0.7)] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              A canvas of<br />
              tradition, for<br />
              today&rsquo;s world.
            </p>

            <motion.span 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="w-10 h-[1px] bg-[rgba(226,214,184,0.75)] block mb-6 origin-left" 
            />

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onExploreCategory('kalakaari')}
              className="inline-flex items-center gap-3 px-6 py-3 bg-transparent hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 hover:border-[#eccf8b] text-[#efe4c8] hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
            >
              <span>EXPLORE KALAKAARI</span>
              <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6]">
                <path d="M0 5h24M20 1l5 4-5 4" />
              </svg>
            </motion.button>

            {/* Bottom-Left Corner Accent */}
            <div className="hidden sm:flex items-center gap-3 text-[9px] tracking-[0.35em] uppercase text-[#dfcfab]/75 font-sans mt-16 select-none">
              <span>ART</span>
              <span>&bull;</span>
              <span>PEOPLE</span>
              <span>&bull;</span>
              <span>PLACES</span>
              <span>&bull;</span>
              <span>STORIES</span>
            </div>
          </motion.div>

          {/* Right Column: 3 Vertical Panels */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {panels.map((panel, idx) => (
                <motion.article
                  key={panel.id}
                  onClick={() =>
                    onExploreCategory(
                      panel.id === 'sarees'
                        ? 'kalakaari:kalamkari-sarees'
                        : panel.id === 'kurta-sets'
                        ? 'kalakaari:kalamkari-dress-sets'
                        : 'kalakaari:kalamkari-dupattas'
                    )
                  }
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.85, delay: idx * 0.14, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.985 }}
                  className="group relative aspect-[3/4.4] sm:aspect-[3/4.8] border border-[rgba(198,162,96,0.55)] hover:border-[#eccf8b] shadow-[0_15px_40px_rgba(5,12,8,0.5)] hover:shadow-[0_20px_50px_rgba(5,12,8,0.7)] overflow-hidden transition-all duration-500 cursor-pointer"
                >
                  {/* Panel Image */}
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.95]"
                    loading="lazy"
                  />

                  {/* Dark Scrim */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(180deg, rgba(8, 14, 9, 0) 45%, rgba(8, 14, 9, 0.65) 75%, rgba(5, 10, 6, 0.94) 100%)'
                    }}
                  />

                  {/* Caption & Circular Arrow at Bottom */}
                  <div className="absolute inset-x-4 bottom-5 z-10 flex items-end justify-between gap-2">
                    <div className="flex-1 min-w-0 text-left">
                      <h3 
                        className="font-serif font-medium text-lg sm:text-xl text-[#f7efdc] uppercase tracking-[0.04em] leading-snug group-hover:text-[#f9ecc4] transition-colors"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {panel.title}
                      </h3>
                      <p 
                        className="font-serif text-xs text-[#dcd0ae] font-light mt-0.5 line-clamp-1"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {panel.line}
                      </p>
                    </div>

                    {/* Circular Arrow Button (→) */}
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-8 h-8 rounded-full border border-[#c9a35f]/60 group-hover:border-[#eccf8b] group-hover:bg-[#c9a35f]/20 flex items-center justify-center shrink-0 transition-all text-[#efe4c8] group-hover:text-[#f7efdc]"
                    >
                      <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 stroke-current fill-none stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5">
                        <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Bottom "EXPLORE ALL KALAKAARI →" Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onExploreCategory('kalakaari')}
                className="w-full sm:w-auto mx-auto inline-flex items-center justify-center gap-4 px-8 py-3.5 bg-transparent hover:bg-[#c9a35f]/15 border border-[#c9a35f]/70 hover:border-[#eccf8b] text-[#efe4c8] hover:text-[#f7efdc] font-sans text-[11px] tracking-[0.24em] uppercase transition-colors duration-300 rounded-none cursor-pointer"
              >
                <span>EXPLORE ALL KALAKAARI</span>
                <svg viewBox="0 0 28 10" className="w-5 h-2 stroke-current fill-none stroke-[1.6]">
                  <path d="M0 5h24M20 1l5 4-5 4" />
                </svg>
              </motion.button>
            </div>
          </div>

        </div>

        {/* Bottom-Right Corner Tagline */}
        <div className="hidden sm:flex justify-end mt-8 text-[9px] tracking-[0.34em] uppercase text-[#dfcfab]/75 font-sans select-none">
          <span>MORE THAN&emsp;FASHION&emsp;A LEGACY</span>
        </div>

      </div>
    </section>
  );
};
