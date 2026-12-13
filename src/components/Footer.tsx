import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onReplayIntro }) => {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative bg-[#0d1c12] text-[#e6ded2] pt-20 md:pt-28 pb-10 select-none overflow-hidden">
      
      {/* Decorative Botanical Leaf & Heritage Arch overlays matching reference website */}
      <img
        src="/assets/f-leaves.jpg"
        alt=""
        className="absolute left-0 top-0 w-[min(30vw,360px)] opacity-45 pointer-events-none select-none z-0"
        style={{
          WebkitMaskImage: 'radial-gradient(100% 100% at 0% 0%, #000 40%, transparent 78%)',
          maskImage: 'radial-gradient(100% 100% at 0% 0%, #000 40%, transparent 78%)'
        }}
        loading="lazy"
      />
      <img
        src="/assets/f-arch.jpg"
        alt=""
        className="absolute right-0 top-0 w-[min(28vw,330px)] opacity-50 pointer-events-none select-none z-0"
        style={{
          WebkitMaskImage: 'radial-gradient(110% 110% at 100% 0%, #000 42%, transparent 80%)',
          maskImage: 'radial-gradient(110% 110% at 100% 0%, #000 42%, transparent 80%)'
        }}
        loading="lazy"
      />
      
      {/* Top Statement Block matching Screenshot 3 */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center pb-20 border-b border-[rgba(201,163,95,0.25)]">
        {/* Lotus Icon */}
        <svg 
          viewBox="0 0 40 32" 
          className="w-9 h-7 text-[#c9a35f] stroke-current fill-none stroke-[1.2] mx-auto mb-4"
        >
          <path d="M20 4c2.5 4 2.5 9 0 13-2.5-4-2.5-9 0-13zM12 8c4 2.5 6.5 7 6.5 11.5C14 18 11 13.5 12 8zM28 8c1 5.5-2 10-6.5 11.5 0-4.5 2.5-9 6.5-11.5zM5 14c4.5.7 8.5 3.8 10.5 8C11 22 7 19 5 14zM35 14c-2 5-6 8-10.5 8 2-4.2 6-7.3 10.5-8z" />
        </svg>

        <p className="text-xs sm:text-sm tracking-[0.44em] uppercase text-[#e2d6b8] font-sans font-medium mb-1">
          MORE THAN FASHION
        </p>
        <p className="text-[11px] sm:text-xs tracking-[0.44em] uppercase text-[#c9a35f] font-sans font-normal mb-5">
          A FEELING
        </p>

        <span className="w-[1px] h-10 bg-[#c9a35f]/60 block mx-auto mb-5" />

        <p className="font-serif text-sm sm:text-base text-[#dcd0ae] leading-relaxed font-light">
          Rooted in tradition. Woven for tomorrow.<br />
          Thank you for being a part of our story.
        </p>
      </div>

      {/* Main 5-Column Grid matching Screenshot 3 & 4 */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand (Span 4) */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-8">
            <BrandLogo size="large" onClick={() => onNavigate('home')} className="mb-5 items-start" />
            
            <p className="text-xs text-[#baa994] leading-relaxed mb-6 font-light max-w-sm">
              Thoughtfully curated sarees, kurtas and timeless pieces &mdash; bringing India&rsquo;s finest craftsmanship to your everyday.
            </p>

            <div className="mt-auto">
              <p 
                className="font-serif italic text-2xl text-[#eccf8b] font-normal"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Tradition <span className="font-serif italic text-[#f7efdc]">Lives Beautifully</span>
              </p>
              <span className="w-28 h-[1px] bg-[#c9a35f]/60 block mt-2" />
            </div>
          </div>

          {/* Column 2: SHOP (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.26em] uppercase text-[#f7efdc] font-sans font-semibold mb-2">
              SHOP
            </h4>
            <span className="w-8 h-[1px] bg-[#c9a35f]/60 block mb-5" />
            
            <ul className="space-y-3 text-xs text-[#baa994]">
              {['New Arrivals', 'Sarees', 'Kurta Sets', 'Kalakaari', 'Best Sellers', 'All Collections'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => {
                      if (link === 'Sarees') onNavigate('sarees');
                      else if (link === 'Kurta Sets') onNavigate('women:kurta-sets');
                      else if (link === 'All Collections') onNavigate('women');
                      else if (link === 'Kalakaari') onNavigate('kalakaari');
                      else if (link === 'New Arrivals') onNavigate('new-arrivals');
                      else if (link === 'Best Sellers') onNavigate('best-sellers');
                    }} 
                    className="hover:text-[#eccf8b] transition-colors text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: ABOUT (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.26em] uppercase text-[#f7efdc] font-sans font-semibold mb-2">
              ABOUT
            </h4>
            <span className="w-8 h-[1px] bg-[#c9a35f]/60 block mb-5" />
            
            <ul className="space-y-3 text-xs text-[#baa994]">
              {['Our Story', 'The Complete Journey', 'Craftsmanship', 'Sustainability', 'Journal', 'Care Guide', 'Contact Us'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => onNavigate('our-story')} 
                    className="hover:text-[#eccf8b] transition-colors text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: HELP (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.26em] uppercase text-[#f7efdc] font-sans font-semibold mb-2">
              HELP
            </h4>
            <span className="w-8 h-[1px] bg-[#c9a35f]/60 block mb-5" />
            
            <ul className="space-y-3 text-xs text-[#baa994]">
              {['Track Your Order', 'Shipping & Delivery', 'Returns & Exchanges', 'Size Guide', 'FAQs', 'Contact Support'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="hover:text-[#eccf8b] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: STAY IN TOUCH (Span 2 / Newsletter) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-xs tracking-[0.26em] uppercase text-[#f7efdc] font-sans font-semibold mb-2">
                STAY IN TOUCH
              </h4>
              <span className="w-8 h-[1px] bg-[#c9a35f]/60 block mb-5" />
              
              <p className="text-xs text-[#baa994] leading-relaxed mb-4 font-light">
                Be the first to know about new collections, exclusive offers and stories from our artisans.
              </p>

              {/* Email Subscription Field */}
              <form onSubmit={handleSubmit} className="relative mb-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-[#14281a] border border-[#c9a35f]/40 rounded-full py-2.5 pl-4 pr-11 text-xs text-[#f5f0e8] placeholder-[#8a7f6f] focus:outline-hidden focus:border-[#eccf8b]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#c9a35f] text-[#0d1c12] hover:bg-[#eccf8b] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 stroke-current fill-none stroke-[1.6]">
                    <path d="M0 6h12M9 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>

              {submitted && (
                <p className="text-[10px] text-[#48c78e] mb-3">
                  Thank you. Welcome to the story.
                </p>
              )}

              {/* Agreement Checkbox */}
              <label className="flex items-center gap-2 text-[10px] text-[#9e8f7a] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="accent-[#c9a35f]"
                />
                <span>I agree to receive updates from Rangrez Atelier.</span>
              </label>
            </div>

            {/* Circular Social Media Icons */}
            <div className="flex items-center gap-2.5 mt-6">
              {[
                { name: 'Instagram', svg: <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /> },
                { name: 'Facebook', svg: <path d="M14.8 4.5h-2.1a3.4 3.4 0 0 0-3.4 3.4v2.6H7v3h2.3v6h3.1v-6h2.4l.5-3h-2.9V8.2c0-.5.4-.9.9-.9h2z" /> },
                { name: 'Pinterest', svg: <path d="M12 4a8 8 0 0 0-3 15.4c-.1-.8-.2-2 .1-2.9l1.4-6s-.4-.7-.4-1.8c0-1.7 1-3 2.2-3 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.7-2.2 3.7-5.4 0-2.8-2-4.8-4.9-4.8a5.1 5.1 0 0 0-5.3 5.1c0 1 .4 2.1.9 2.7l-1 .8" /> },
                { name: 'YouTube', svg: <rect x="3" y="6.5" width="18" height="11" rx="3" /> },
                { name: 'WhatsApp', svg: <path d="M12 4.2a7.8 7.8 0 0 0-6.7 11.8L4.1 20l4.1-1.1A7.8 7.8 0 1 0 12 4.2z" /> },
              ].map((social) => (
                <a
                  key={social.name}
                  href={`#${social.name.toLowerCase()}`}
                  aria-label={social.name}
                  className="w-8 h-8 rounded-full border border-[#c9a35f]/30 hover:border-[#eccf8b] hover:bg-[#c9a35f]/15 flex items-center justify-center text-[#c9a35f] hover:text-[#f7efdc] transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.4]">
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar matching Screenshot 4 */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-8 border-t border-[rgba(201,163,95,0.25)]">
        
        {/* Centered Diamond Line */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-[#c9a35f]/50 to-[#c9a35f]" />
          <span className="w-2 h-2 rotate-45 bg-[#c9a35f]" />
          <span className="w-24 sm:w-36 h-[1px] bg-gradient-to-l from-transparent via-[#c9a35f]/50 to-[#c9a35f]" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8e8170]">
          <p>&copy; {new Date().getFullYear()} Rangrez Atelier. All rights reserved.</p>

          <nav aria-label="Legal links" className="flex items-center gap-4 text-xs">
            <a href="#privacy" className="hover:text-[#c9a35f] transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-[#c9a35f] transition-colors">Terms &amp; Conditions</a>
            <span>|</span>
            <a href="#sitemap" className="hover:text-[#c9a35f] transition-colors">Sitemap</a>
            <span>|</span>
            <span className="text-[#c9a35f] flex items-center gap-1 cursor-pointer">
              India ⌵
            </span>
          </nav>

          <div className="flex items-center gap-4">
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                aria-label="Replay Royal Intro"
                className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#c9a35f] hover:text-[#f7efdc] transition-colors cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full border border-[#c9a35f]/50 group-hover:border-[#eccf8b] flex items-center justify-center transition-all">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.4] transition-transform group-hover:scale-110">
                    <path d="M4 4v16M20 4v16M4 4c4 4 12 4 16 0M4 20c4-4 12-4 16 0" />
                  </svg>
                </div>
                <span>REPLAY INTRO</span>
              </button>
            )}

            {/* Circular Back To Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#c9a35f] hover:text-[#f7efdc] transition-colors cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full border border-[#c9a35f]/50 group-hover:border-[#eccf8b] flex items-center justify-center transition-all">
                <svg viewBox="0 0 12 14" className="w-3 h-3 stroke-current fill-none stroke-[1.4] transition-transform group-hover:-translate-y-0.5">
                  <path d="M6 13V2M2 6l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span>BACK TO TOP</span>
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};
