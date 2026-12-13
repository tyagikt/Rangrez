import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MegaMenu } from './MegaMenu';
import { Product, CartItem, FORMAT_INR } from '../types';

interface NavbarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  cartCount: number;
  wishlistCount: number;
  cartItems?: CartItem[];
  wishlistItems?: Product[];
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  cartCount,
  wishlistCount,
  cartItems = [],
  wishlistItems = [],
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuCategory, setMegaMenuCategory] = useState<'women' | 'kalakaari' | null>(null);
  const [activePopover, setActivePopover] = useState<'account' | 'wishlist' | 'bag' | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (cat: 'women' | 'kalakaari') => {
    setActivePopover(null);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaMenuCategory(cat);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuCategory(null);
    }, 250);
  };

  const togglePopover = (which: 'account' | 'wishlist' | 'bag') => {
    setMegaMenuCategory(null);
    setActivePopover((prev) => (prev === which ? null : which));
  };

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.util-pop-wrap')) {
        setActivePopover(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePopover(null);
      }
    };
    document.addEventListener('click', handleDocumentClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightMode =
    activeTab === 'women' ||
    activeTab.startsWith('women') ||
    activeTab === 'sarees' ||
    activeTab === 'kalakaari' ||
    activeTab.startsWith('kalakaari');

  const navLinkClass = (id: string) => `
    relative py-2 text-[11px] xl:text-[12px] font-normal tracking-[0.2em] uppercase transition-all duration-300
    ${
      activeTab === id
        ? isLightMode
          ? 'text-[#17261B] font-semibold after:scale-x-100'
          : 'text-[#f7efdc] font-medium after:scale-x-100'
        : isLightMode
          ? 'text-[#3B3025]/85 hover:text-[#17261B]'
          : 'text-[rgba(240,232,210,0.92)] hover:text-[#eccf8b]'
    }
    after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-1 after:h-[1px]
    after:bg-[#B89A62] after:origin-left after:transition-transform after:duration-300
    ${activeTab !== id ? 'after:scale-x-0 hover:after:scale-x-100' : ''}
  `;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex items-center justify-between px-6 sm:px-10 lg:px-14 select-none ${
          isLightMode
            ? 'h-[84px] bg-gradient-to-b from-[#FBF6EC] to-[#F3EBDD] border-b border-[#B89A62]/40 text-[#3B3025] shadow-[0_1px_0_rgba(184,154,98,0.42),0_10px_30px_rgba(45,34,20,0.06)]'
            : scrolled
              ? 'h-[78px] bg-[#0b150e]/92 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-[#c9a35f]/15 text-[#f5f0e8]'
              : 'h-[92px] bg-gradient-to-b from-[#09100b]/70 via-[#09100b]/25 to-transparent text-[#f5f0e8]'
        }`}
      >
        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center lg:hidden z-20">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className={`p-2 transition-colors focus:outline-hidden ${
              isLightMode ? 'text-[#3B3025] hover:text-[#B89A62]' : 'text-[#efe4c8] hover:text-[#c9a35f]'
            }`}
            aria-label="Open mobile menu"
          >
            <Menu className="w-5 h-5 stroke-[1.4]" />
          </button>
        </div>

        {/* Left Navigation Group (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-10 z-10 w-[35%] justify-start">
          <button onClick={() => onNavigate('home')} className={navLinkClass('home')}>
            HOME
          </button>

          <div 
            className="relative py-2"
            onMouseEnter={() => handleMouseEnter('women')}
            onMouseLeave={handleMouseLeave}
          >
            <button onClick={() => onNavigate('women')} className={navLinkClass('women')}>
              WOMEN
            </button>
          </div>

          <div 
            className="relative py-2"
            onMouseEnter={() => handleMouseEnter('kalakaari')}
            onMouseLeave={handleMouseLeave}
          >
            <button onClick={() => onNavigate('kalakaari')} className={navLinkClass('kalakaari')}>
              KALAKAARI
            </button>
          </div>
        </nav>

        {/* Brand Logo Pinned Exactly in the Center */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto">
          <BrandLogo
            onClick={() => onNavigate('home')}
            size={scrolled ? 'compact' : 'normal'}
          />
        </div>

        {/* Right Navigation Group & Utilities */}
        <div className="flex items-center justify-end z-10 w-[35%] ml-auto gap-6 xl:gap-9">
          
          {/* Right Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            <button onClick={() => onNavigate('new-arrivals')} className={navLinkClass('new-arrivals')}>
              NEW ARRIVALS
            </button>
            <button onClick={() => onNavigate('best-sellers')} className={navLinkClass('best-sellers')}>
              BEST SELLERS
            </button>
            <button onClick={() => onNavigate('our-story')} className={navLinkClass('our-story')}>
              OUR STORY
            </button>
          </nav>

          {/* Far-Right Utility Icons with Luxury Popovers matching reference exactly */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-4.5">
            
            {/* Search Icon */}
            <button
              onClick={() => {
                setActivePopover(null);
                onOpenSearch();
              }}
              className={`p-1.5 transition-colors duration-200 group relative ${
                isLightMode ? 'text-[#3B3025] hover:text-[#B89A62]' : 'text-[rgba(240,232,210,0.92)] hover:text-[#eccf8b]'
              }`}
              aria-label="Search Collection"
              title="Search Collection"
            >
              <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-none stroke-current stroke-[1.3] transition-transform duration-300 group-hover:scale-110">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.4 15.4 21 21" strokeLinecap="round" />
              </svg>
            </button>

            {/* Account Icon + Popover */}
            <div className="relative util-pop-wrap">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePopover('account');
                }}
                className={`p-1.5 transition-colors duration-200 group relative ${
                  activePopover === 'account'
                    ? isLightMode ? 'text-[#B89A62]' : 'text-[#eccf8b]'
                    : isLightMode ? 'text-[#3B3025] hover:text-[#B89A62]' : 'text-[rgba(240,232,210,0.92)] hover:text-[#eccf8b]'
                }`}
                aria-label="My Account"
                aria-expanded={activePopover === 'account'}
                title="Client Account"
              >
                <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-none stroke-current stroke-[1.3] transition-transform duration-300 group-hover:scale-110">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.5 20c1.6-3.6 4.2-5.4 7.5-5.4s5.9 1.8 7.5 5.4" strokeLinecap="round" />
                </svg>
              </button>

              {/* Account Popover matching Screenshot 2026-10-15 131924.png */}
              {activePopover === 'account' && (
                <div
                  className="pop-container select-none animate-in fade-in slide-in-from-top-1 duration-200"
                  role="menu"
                  aria-label="Account Menu"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p 
                    className="text-[9.5px] uppercase tracking-[0.34em] text-[#c9a35f] font-sans font-medium mb-3.5 select-none"
                    style={{ textIndent: '0.34em' }}
                  >
                    MY MAHIRA
                  </p>

                  <div className="space-y-1 mb-2">
                    <button
                      onClick={() => {
                        setActivePopover(null);
                        onOpenAccount();
                      }}
                      className="w-full text-left py-1.5 text-[13.5px] tracking-[0.035em] text-[rgba(238,230,208,0.96)] hover:text-[#eed36e] hover:translate-x-1 transition-all duration-200 cursor-pointer block"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      My Account
                    </button>

                    <button
                      onClick={() => {
                        setActivePopover(null);
                        onOpenAccount();
                      }}
                      className="w-full text-left py-1.5 text-[13.5px] tracking-[0.035em] text-[rgba(238,230,208,0.96)] hover:text-[#eed36e] hover:translate-x-1 transition-all duration-200 cursor-pointer block"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Orders
                    </button>

                    <button
                      onClick={() => {
                        setActivePopover('wishlist');
                      }}
                      className="w-full text-left py-1.5 text-[13.5px] tracking-[0.035em] text-[rgba(238,230,208,0.96)] hover:text-[#eed36e] hover:translate-x-1 transition-all duration-200 cursor-pointer flex items-center justify-between"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      <span>Wishlist</span>
                      {wishlistCount > 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#c9a35f]/25 text-[#eed36e] font-sans rounded-xs">
                          {wishlistCount}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Gold divider rule */}
                  <span className="block h-[1px] bg-[#c9a35f]/24 my-3.5" />

                  {/* Login CTA */}
                  <button
                    onClick={() => {
                      setActivePopover(null);
                      onOpenAccount();
                    }}
                    className="pop-cta-btn"
                  >
                    <span className="cta-fill" />
                    <span className="cta-label">LOGIN</span>
                  </button>

                  {/* Sign Up Link */}
                  <button
                    onClick={() => {
                      setActivePopover(null);
                      onOpenAccount();
                    }}
                    className="w-full text-center mt-2.5 text-[10px] tracking-[0.2em] uppercase text-[rgba(226,214,184,0.84)] hover:text-[#eed36e] transition-colors cursor-pointer font-sans"
                  >
                    SIGN UP
                  </button>
                </div>
              )}
            </div>

            {/* Wishlist Icon + Popover */}
            <div className="relative util-pop-wrap">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePopover('wishlist');
                }}
                className={`p-1.5 transition-colors duration-200 group relative ${
                  activePopover === 'wishlist'
                    ? isLightMode ? 'text-[#B89A62]' : 'text-[#eccf8b]'
                    : isLightMode ? 'text-[#3B3025] hover:text-[#B89A62]' : 'text-[rgba(240,232,210,0.92)] hover:text-[#eccf8b]'
                }`}
                aria-label="Saved Wishlist"
                aria-expanded={activePopover === 'wishlist'}
                title="Saved Wishlist"
              >
                <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-none stroke-current stroke-[1.3] transition-transform duration-300 group-hover:scale-110">
                  <path d="M12 20.2 5 13.4a4.6 4.6 0 0 1 0-6.6 4.7 4.7 0 0 1 6.6 0l.4.4.4-.4a4.7 4.7 0 0 1 6.6 0 4.6 4.6 0 0 1 0 6.6Z" strokeLinejoin="round" />
                </svg>
                {wishlistCount > 0 && (
                  <span
                    className={`absolute -top-1 -right-1 w-3.5 h-3.5 font-bold text-[8.5px] flex items-center justify-center rounded-full ${
                      isLightMode ? 'bg-[#17261B] text-[#FBF6EC]' : 'bg-[#c9a35f] text-[#0f1d15]'
                    }`}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Wishlist Popover matching Screenshot 2026-10-15 131930.png */}
              {activePopover === 'wishlist' && (
                <div
                  className="pop-container select-none animate-in fade-in slide-in-from-top-1 duration-200"
                  role="menu"
                  aria-label="Wishlist"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p 
                    className="text-[9.5px] uppercase tracking-[0.34em] text-[#c9a35f] font-sans font-medium mb-3.5 select-none"
                    style={{ textIndent: '0.34em' }}
                  >
                    WISHLIST
                  </p>

                  {wishlistCount === 0 ? (
                    <>
                      <div className="mb-4">
                        <p 
                          className="font-serif text-[15.5px] text-[#e9e0c8] font-normal leading-snug"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Nothing saved yet.
                        </p>
                        <p 
                          className="font-serif italic text-[#c9a35f] text-[13px] leading-relaxed mt-0.5" 
                          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                        >
                          Pieces you love will live here.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setActivePopover(null);
                          onNavigate('women');
                        }}
                        className="pop-cta-btn"
                      >
                        <span className="cta-fill" />
                        <span className="cta-label">EXPLORE WOMEN</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="max-h-52 overflow-y-auto space-y-2 mb-3.5 pr-1">
                        {wishlistItems.slice(0, 3).map((item) => (
                          <div 
                            key={item.id} 
                            onClick={() => {
                              setActivePopover(null);
                              onOpenWishlist();
                            }}
                            className="flex items-center gap-2.5 group/item cursor-pointer p-1 rounded-xs hover:bg-[#c9a35f]/10 transition-colors"
                          >
                            <img src={item.images[0]} alt={item.name} className="w-9 h-11 object-cover border border-[#c9a35f]/25 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-[12px] font-serif text-[#e9e0c8] truncate group-hover/item:text-[#eed36e]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                {item.name}
                              </p>
                              <p className="text-[11px] text-[#c9a35f] font-sans font-medium mt-0.5">
                                {FORMAT_INR(item.price)}
                              </p>
                            </div>
                          </div>
                        ))}
                        {wishlistCount > 3 && (
                          <p className="text-[10px] tracking-wider text-[#dfcfab]/70 uppercase text-center pt-1 font-sans">
                            +{wishlistCount - 3} more {wishlistCount - 3 === 1 ? 'piece' : 'pieces'}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setActivePopover(null);
                          onOpenWishlist();
                        }}
                        className="pop-cta-btn"
                      >
                        <span className="cta-fill" />
                        <span className="cta-label">VIEW WISHLIST ({wishlistCount})</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Shopping Bag Icon + Popover */}
            <div className="relative util-pop-wrap">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePopover('bag');
                }}
                className={`p-1.5 transition-colors duration-200 group relative ${
                  activePopover === 'bag'
                    ? isLightMode ? 'text-[#B89A62]' : 'text-[#eccf8b]'
                    : isLightMode ? 'text-[#3B3025] hover:text-[#B89A62]' : 'text-[rgba(240,232,210,0.92)] hover:text-[#eccf8b]'
                }`}
                aria-label="Shopping Bag"
                aria-expanded={activePopover === 'bag'}
                title="Your Bag"
              >
                <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-none stroke-current stroke-[1.3] transition-transform duration-300 group-hover:scale-110">
                  <path d="M5.5 8.5h13l-.9 11a1.6 1.6 0 0 1-1.6 1.5H8a1.6 1.6 0 0 1-1.6-1.5Z" strokeLinejoin="round" />
                  <path d="M8.8 8.2V7a3.2 3.2 0 0 1 6.4 0v1.2" strokeLinecap="round" />
                </svg>
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-1 -right-1 w-3.5 h-3.5 font-bold text-[8.5px] flex items-center justify-center rounded-full ${
                      isLightMode ? 'bg-[#17261B] text-[#FBF6EC]' : 'bg-[#c9a35f] text-[#0f1d15]'
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Your Bag Popover matching Screenshot 2026-10-15 131935.png */}
              {activePopover === 'bag' && (
                <div
                  className="pop-container select-none animate-in fade-in slide-in-from-top-1 duration-200"
                  role="menu"
                  aria-label="Your Bag"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p 
                    className="text-[9.5px] uppercase tracking-[0.34em] text-[#c9a35f] font-sans font-medium mb-3.5 select-none"
                    style={{ textIndent: '0.34em' }}
                  >
                    YOUR BAG
                  </p>

                  {cartCount === 0 ? (
                    <>
                      <div className="mb-4">
                        <p 
                          className="font-serif text-[15.5px] text-[#e9e0c8] font-normal leading-snug"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Your bag is empty.
                        </p>
                        <p 
                          className="font-serif italic text-[#c9a35f] text-[13px] leading-relaxed mt-0.5" 
                          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                        >
                          Every story begins somewhere.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setActivePopover(null);
                          onNavigate('best-sellers');
                        }}
                        className="pop-cta-btn"
                      >
                        <span className="cta-fill" />
                        <span className="cta-label">SHOP BEST SELLERS</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="max-h-52 overflow-y-auto space-y-2 mb-3.5 pr-1">
                        {cartItems.slice(0, 3).map((item, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => {
                              setActivePopover(null);
                              onOpenCart();
                            }}
                            className="flex items-center gap-2.5 group/item cursor-pointer p-1 rounded-xs hover:bg-[#c9a35f]/10 transition-colors"
                          >
                            <img src={item.product.images[0]} alt={item.product.name} className="w-9 h-11 object-cover border border-[#c9a35f]/25 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-[12px] font-serif text-[#e9e0c8] truncate group-hover/item:text-[#eed36e]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                {item.product.name}
                              </p>
                              <p className="text-[11px] text-[#dfcfab]/85 font-sans mt-0.5">
                                Qty {item.quantity} &bull; <span className="text-[#c9a35f] font-medium">{FORMAT_INR(item.product.price * item.quantity)}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                        {cartCount > 3 && (
                          <p className="text-[10px] tracking-wider text-[#dfcfab]/70 uppercase text-center pt-1 font-sans">
                            +{cartCount - 3} more {cartCount - 3 === 1 ? 'item' : 'items'}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setActivePopover(null);
                          onOpenCart();
                        }}
                        className="pop-cta-btn"
                      >
                        <span className="cta-fill" />
                        <span className="cta-label">VIEW BAG & CHECKOUT</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* MegaMenu Dropdown for Women & Kalakaari Collections */}
        <div 
          onMouseEnter={() => {
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          <MegaMenu
            isOpen={Boolean(megaMenuCategory)}
            category={megaMenuCategory || 'women'}
            onClose={() => setMegaMenuCategory(null)}
            onSelectSubcategory={(sub) => {
              if (sub.startsWith('kalakaari:')) {
                onNavigate(sub);
              } else if (sub === 'kalakaari') {
                onNavigate('kalakaari');
              } else if (sub.startsWith('women:')) {
                onNavigate(sub);
              } else if (sub === 'women') {
                onNavigate('women');
              } else {
                const normalized = sub.toLowerCase().replace(/\s+/g, '-');
                if (['sarees', 'kurta-sets', 'anarkali', 'lehengas', 'co-ord-sets', 'dresses', 'tops', 'trousers', 'suits'].includes(normalized)) {
                  onNavigate(normalized === 'suits' ? 'women:anarkali' : `women:${normalized}`);
                } else {
                  onNavigate(`women:${normalized}`);
                }
              }
            }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-0 left-0 bottom-0 w-[84vw] max-w-sm bg-[#0b150e] border-r border-[#c9a35f]/25 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#c9a35f]/20">
              <BrandLogo
                size="compact"
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
              />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#efe4c8] hover:text-[#c9a35f]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-4">
              {[
                { id: 'home', label: 'Home' },
                { id: 'women', label: 'Women' },
                { id: 'kalakaari', label: 'Kalakaari' },
                { id: 'sarees', label: 'Heirloom Sarees' },
                { id: 'new-arrivals', label: 'New Arrivals' },
                { id: 'best-sellers', label: 'Best Sellers' },
                { id: 'our-story', label: 'Our Story' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-xs tracking-[0.22em] uppercase py-2.5 transition-colors flex items-center justify-between ${
                    activeTab === item.id
                      ? 'text-[#eccf8b] font-medium border-l-2 border-[#c9a35f] pl-3'
                      : 'text-[rgba(240,232,210,0.85)] hover:text-[#efe4c8]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[#c9a35f]/60 text-xs">→</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#c9a35f]/20 flex flex-col gap-3">
            <div className="flex items-center justify-around py-2.5 bg-[#0e1d14] rounded-xs border border-[#c9a35f]/20">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="text-xs text-[#efe4c8] hover:text-[#c9a35f]"
              >
                Search
              </button>
              <span className="w-[1px] h-3.5 bg-[#c9a35f]/25" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist();
                }}
                className="text-xs text-[#efe4c8] hover:text-[#c9a35f]"
              >
                Wishlist ({wishlistCount})
              </button>
              <span className="w-[1px] h-3.5 bg-[#c9a35f]/25" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="text-xs text-[#efe4c8] hover:text-[#c9a35f]"
              >
                Account
              </button>
            </div>
            <p className="text-[9.5px] text-center text-[#dfcfab]/75 tracking-[0.25em] uppercase">
              Timeless &bull; Ethical &bull; Exquisite
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
