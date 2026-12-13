import React, { useState } from 'react';
import { ArrowRight, Sparkles, Feather, ShieldCheck, HeartHandshake, Check } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomeSectionsProps {
  products: Product[];
  onNavigate: (tab: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const HomeSections: React.FC<HomeSectionsProps> = ({
  products,
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = products.slice(0, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <div className="bg-[#081611] text-[#f5f0e8] select-none">
      
      {/* 1. CURATED HEIRLOOM SHOWCASE */}
      <section className="py-20 md:py-28 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 border-b border-[#d4af37]/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-[1px] bg-[#d4af37]" />
              <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.32em] uppercase text-[#eed36e] font-sans">
                THE ROYAL CURATION
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fbf8f2] font-normal leading-tight">
              Masterpieces of the Loom
            </h2>
            <p className="font-serif italic text-sm sm:text-base text-[#baa994] mt-2 max-w-xl font-light">
              Each piece represents between 95 and 210 hours of handloom dexterity, woven with real zari and fine mulberry silk.
            </p>
          </div>

          <button
            onClick={() => onNavigate('sarees')}
            className="group self-start md:self-auto flex items-center gap-2.5 px-6 py-3 border border-[#d4af37]/40 hover:border-[#eed36e] text-xs uppercase tracking-[0.22em] text-[#eed36e] transition-all hover:bg-[#eed36e]/10"
          >
            <span>VIEW ALL HEIRLOOMS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 4-Column Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(prod.id)}
            />
          ))}
        </div>
      </section>

      {/* 2. KALAKAARI ATELIER EDITORIAL BANNER */}
      <section className="relative py-24 md:py-36 overflow-hidden bg-[#06140f] border-b border-[#d4af37]/20">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/s7-story.jpg"
            alt="Kalakaari Atelier Heritage Indian Drape"
            className="w-full h-full object-cover object-center opacity-30 filter brightness-[0.75] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06140f] via-[#06140f]/90 to-[#19050b]/80" />
          <div className="absolute inset-0 bg-radial from-transparent to-[#040e0b]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.38em] uppercase text-[#eed36e] block mb-3 font-sans">
            THE ARTISAN MOVEMENT &bull; KALAKAARI
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#fbf8f2] font-normal leading-tight max-w-4xl mx-auto">
            &ldquo;In a world of fleeting haste, we honor the deliberate patience of the needle.&rdquo;
          </h2>

          <p className="font-serif italic text-base sm:text-xl text-[#c5b9a8] mt-6 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Every Rangrez Kalakaari edition is woven without synthetic shortcuts. Our karigars receive triple ethical wages and generational pension security.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('kalakaari')}
              className="px-8 py-4 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] font-sans font-bold text-xs tracking-[0.24em] uppercase transition-all shadow-[0_4px_25px_rgba(197,155,39,0.4)]"
            >
              EXPLORE THE KALAKAARI ATELIER →
            </button>
            <button
              onClick={() => onNavigate('our-story')}
              className="px-8 py-4 border border-[#d4af37]/50 hover:border-[#eed36e] text-[#eed36e] font-sans font-medium text-xs tracking-[0.24em] uppercase transition-all hover:bg-[#eed36e]/10"
            >
              OUR VARANASI LOOMS →
            </button>
          </div>
        </div>
      </section>

      {/* 3. FOUR PILLARS OF RANGREZ CRAFTSMANSHIP */}
      <section className="py-20 md:py-28 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 border-b border-[#d4af37]/15">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#eed36e] block mb-2 font-sans">
            THE PROMISE OF ROYALTY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf8f2] font-normal">
            The Pillars of Our Atelier
          </h2>
          <div className="w-16 h-[1px] bg-[#d4af37] mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Feather,
              title: 'Ancestral Wooden Pit Looms',
              desc: 'Weaved exclusively on vintage manual wooden looms in Varanasi and Chanderi. Zero automated mass-production.',
            },
            {
              icon: Sparkles,
              title: 'Real Electroplated Zari',
              desc: 'Pure metallic silver and copper core threads electroplated in authentic gold for a luminous, non-tarnishing glow.',
            },
            {
              icon: HeartHandshake,
              title: 'Ethical Karigar Charter',
              desc: 'Our 140+ generational weavers earn 300% industry standard wages with complete healthcare and family apprenticeships.',
            },
            {
              icon: ShieldCheck,
              title: 'Hallmarked Authenticity',
              desc: 'Accompanied by official Silk Mark certification and an individualized master weaver signature registry seal.',
            },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-[#0b1f18]/60 border border-[#d4af37]/20 flex flex-col items-center text-center group hover:border-[#eed36e]/60 transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full border border-[#d4af37]/40 bg-[#081812] flex items-center justify-center text-[#eed36e] mb-6 group-hover:scale-110 group-hover:border-[#eed36e] transition-all">
                  <Icon className="w-6 h-6 stroke-[1.4]" />
                </div>
                <h3 className="font-serif text-xl text-[#fbf8f2] mb-3 group-hover:text-[#eed36e] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#baa994] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. EDITORIAL PRESS & ACCOLADES */}
      <section className="py-20 md:py-28 bg-[#06140f] border-b border-[#d4af37]/15">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#eed36e] block mb-6 font-sans">
            CRITICAL ACCLAIM
          </span>

          <div className="p-8 md:p-12 border border-[#d4af37]/25 bg-[#081913] relative">
            <span className="font-serif text-6xl text-[#d4af37]/30 absolute top-2 left-6 select-none">“</span>
            
            <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#fbf8f2] italic leading-relaxed relative z-10">
              Rangrez redefines Indian haute couture. Their handwoven golden tissue sarees evoke the regal splendor of Awadh while moving with modern sculptural grace.
            </p>

            <div className="mt-8 pt-6 border-t border-[#d4af37]/20 flex flex-wrap items-center justify-center gap-8 md:gap-16 text-xs tracking-[0.28em] uppercase text-[#baa994]">
              <span className="text-[#eed36e] font-serif font-bold text-sm tracking-[0.2em]">VOGUE INDIA</span>
              <span className="text-[#eed36e] font-serif font-bold text-sm tracking-[0.2em]">HARPER&apos;S BAZAAR</span>
              <span className="text-[#eed36e] font-serif font-bold text-sm tracking-[0.2em]">ARCHITECTURAL DIGEST</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRIVATE SALON VIP NEWSLETTER */}
      <section className="py-20 md:py-28 max-w-4xl mx-auto px-6 text-center">
        <div className="p-8 sm:p-14 bg-[#0a2018] border border-[#d4af37]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-radial from-[#d4af37]/20 to-transparent blur-2xl pointer-events-none" />

          <span className="text-[10px] font-semibold tracking-[0.32em] uppercase text-[#eed36e] block mb-2 font-sans">
            PRIVATE ATELIER DISPATCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#fbf8f2] font-normal mb-3">
            Join the Rangrez Circle
          </h2>
          <p className="text-xs sm:text-sm text-[#c5b9a8] max-w-md mx-auto mb-8 font-light">
            Receive private salon previews, bridal trunk show invitations, and private access to limited Kalakaari loom editions.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your distinguished email address"
              className="flex-1 bg-[#06140f] border border-[#d4af37]/30 px-4 py-3 text-xs text-[#f5f0e8] placeholder-[#7d7160] focus:border-[#eed36e] focus:outline-hidden"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#c59b27] hover:bg-[#d4af37] text-[#081611] font-sans font-bold text-xs tracking-[0.2em] uppercase transition-colors shrink-0 cursor-pointer"
            >
              Request Access
            </button>
          </form>

          {subscribed && (
            <p className="text-xs text-[#48c78e] mt-4 flex items-center justify-center gap-1.5 font-medium">
              <Check className="w-4 h-4" /> You are now registered with our private concierge circle.
            </p>
          )}

          <p className="text-[10px] text-[#8e8170] tracking-wider uppercase mt-6">
            Confidentiality Assured &bull; No Frequency Spam &bull; Unsubscribe Anytime
          </p>
        </div>
      </section>

    </div>
  );
};
