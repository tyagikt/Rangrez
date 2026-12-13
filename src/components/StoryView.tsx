import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, MapPin, Calendar, Clock, Check } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const StoryView: React.FC = () => {
  const [salonBooked, setSalonBooked] = useState(false);
  const [salonCity, setSalonCity] = useState('Mumbai - Colaba Flagship');
  const [salonDate, setSalonDate] = useState('2026-11-15');

  const handleBookSalon = (e: React.FormEvent) => {
    e.preventDefault();
    setSalonBooked(true);
    setTimeout(() => setSalonBooked(false), 4000);
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 bg-[#081611] text-[#f5f0e8] select-none">
      
      {/* Editorial Header */}
      <motion.div 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto px-6 text-center mb-16 md:mb-24"
      >
        <BrandLogo size="large" className="mb-6 mx-auto" />
        <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.36em] uppercase text-[#eed36e] block mb-3 font-sans">
          OUR SACRED ORIGIN
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#fbf8f2] font-normal leading-tight">
          Where Millennia of Silk Meet Modern Royalty
        </h1>
        <p className="font-serif italic text-base sm:text-xl text-[#c5b9a8] mt-4 font-light max-w-2xl mx-auto leading-relaxed">
          Founded on the banks of the sacred Ganga, RANGREZ was born to resurrect the endangered royal textile arts of the Indian subcontinent.
        </p>
      </motion.div>

      {/* Story Chapter 1: The Weave */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden border border-[#d4af37]/30 bg-[#06140f]"
          >
            <img
              src="/assets/s5-p1.jpg"
              alt="Ancestral Handloom Silk Craftsmanship"
              className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081611]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-[10px] text-[#eed36e] tracking-widest uppercase">
              Varanasi Wooden Pit Loom &bull; Chowk Atelier
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#eed36e] font-sans">
              CHAPTER I &bull; THE LIVING ARCHIVE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf8f2] leading-snug">
              Resurrecting the Awadhi & Mughal Court Drapes
            </h2>
            <p className="text-sm text-[#baa994] leading-relaxed">
              In the royal courts of 18th-century India, a single saree was not viewed as clothing, but as an heirloom investment that outlived generations. The finest mulberry silk threads were entwined with beaten silver wire, dipped in pure saffron and rosewater.
            </p>
            <p className="text-sm text-[#baa994] leading-relaxed">
              At RANGREZ, we refused to allow industrial machinery to hollow out this irreplaceable legacy. Every warp and weft in our atelier is set by hand on vintage wooden pit looms, guided solely by generational memory and mathematical symmetry.
            </p>
            <div className="pt-4 border-t border-[#d4af37]/20 flex items-center gap-6 text-xs text-[#eed36e] tracking-wider uppercase">
              <span>100% Zero-Carbon Handloom</span>
              <span>&bull;</span>
              <span>Pure Zari Hallmarking</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Chapter 2: The Karigar Charter */}
      <section className="bg-[#06140f] py-20 border-y border-[#d4af37]/20 mb-24">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 order-2 lg:order-1"
            >
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#eed36e] font-sans">
                CHAPTER II &bull; ARTISAN DIGNITY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf8f2] leading-snug">
                The Rangrez Karigar Sovereign Charter
              </h2>
              <p className="text-sm text-[#baa994] leading-relaxed">
                True luxury cannot exist at the expense of human dignity. For decades, master weavers who produced royal garments were marginalized by predatory middlemen.
              </p>
              <p className="text-sm text-[#baa994] leading-relaxed">
                Under the Rangrez Sovereign Charter, every artisan is an equal equity partner in the craft. We provide guaranteed three-times fair living wages, comprehensive healthcare for artisan households, clean solar-powered weaving lofts, and educational trusts for the weavers&apos; children.
              </p>
              <div className="p-4 bg-[#0a2018] border border-[#d4af37]/20 text-xs text-[#eed36e]">
                &ldquo;When an artisan is honored, love and reverence weave themselves into every thread of silk.&rdquo;
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden border border-[#d4af37]/30 bg-[#06140f] order-1 lg:order-2"
            >
              <img
                src="/assets/s3-kurta.jpg"
                alt="The Karigar Sovereign Guild"
                className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081611]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-[10px] text-[#eed36e] tracking-widest uppercase">
                Jaipur Gota Patti & Zardozi Guild
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Flagship Boutiques */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#eed36e] block mb-2 font-sans">
            SANCTUARIES OF LUXURY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf8f2] font-normal">
            Flagship Bridal Salons
          </h2>
          <p className="text-xs text-[#baa994] mt-2">
            Step into our candlelit heritage salons for a private one-on-one trousseau consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              city: 'Mumbai',
              neighborhood: 'Colaba Waterfront',
              address: 'The Taj Heritage Wing, Apollo Bunder, Colaba',
              phone: '+91 22 6665 3300',
            },
            {
              city: 'New Delhi',
              neighborhood: 'Mehrauli Heritage Corridor',
              address: 'The Kila, Seven Style Mile, Near Qutub Minar',
              phone: '+91 11 4105 8820',
            },
            {
              city: 'Hyderabad',
              neighborhood: 'Banjara Hills',
              address: 'Road No. 10, Banjara Hills Palace Row',
              phone: '+91 40 2335 1199',
            },
          ].map((boutique, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="p-8 bg-[#0b1f18] border border-[#d4af37]/20 flex flex-col justify-between transition-colors hover:border-[#d4af37]/50"
            >
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#eed36e] mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{boutique.city}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#fbf8f2] mb-1">{boutique.neighborhood}</h3>
                <p className="text-xs text-[#c5b9a8] mt-2">{boutique.address}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#d4af37]/20 text-xs text-[#baa994]">
                <span>Concierge: {boutique.phone}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Book Private Salon Appointment Form */}
      <section className="max-w-3xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-12 bg-[#06140f] border border-[#d4af37]/35 text-center shadow-2xl"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#eed36e] font-sans">
            BY INVITATION & APPOINTMENT
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#fbf8f2] mt-1 mb-2">
            Schedule a Private Bridal Viewing
          </h2>
          <p className="text-xs text-[#baa994] max-w-md mx-auto mb-6">
            Enjoy champagne, traditional kahwa, and personal styling by our head couture draping master.
          </p>

          <form onSubmit={handleBookSalon} className="space-y-4 text-xs text-left max-w-md mx-auto">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#c59b27] mb-1">
                Preferred Boutique
              </label>
              <select
                value={salonCity}
                onChange={(e) => setSalonCity(e.target.value)}
                className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
              >
                <option value="Mumbai - Colaba Flagship">Mumbai - Colaba Flagship</option>
                <option value="New Delhi - Mehrauli The Kila">New Delhi - Mehrauli The Kila</option>
                <option value="Hyderabad - Banjara Hills">Hyderabad - Banjara Hills</option>
                <option value="Virtual Video Salon Concierge">Virtual Video Salon Concierge</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#c59b27] mb-1">
                Preferred Viewing Date
              </label>
              <input
                type="date"
                required
                value={salonDate}
                onChange={(e) => setSalonDate(e.target.value)}
                className="w-full bg-[#0b1f18] border border-[#d4af37]/25 p-2.5 text-[#f5f0e8] focus:border-[#eed36e] focus:outline-hidden"
              >
              </input>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Request Private Salon Reservation
            </motion.button>
          </form>

          {salonBooked && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-[#48c78e] mt-4 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" /> Appointment request logged. Our Chief Concierge will reach you within 2 hours.
            </motion.p>
          )}
        </motion.div>
      </section>

    </div>
  );
};
