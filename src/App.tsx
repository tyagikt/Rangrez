import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { PRODUCTS } from './data/products';
import { Product, CartItem, UserOrder } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WomenNewCollectionsSection } from './components/WomenNewCollectionsSection';
import { ExploreCollectionSection } from './components/ExploreCollectionSection';
import { KalakaariCollectionSection } from './components/KalakaariCollectionSection';
import { BestSellersSection } from './components/BestSellersSection';
import { CollectionBrowser } from './components/CollectionBrowser';
import { StoryView } from './components/StoryView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { CurtainsIntro } from './components/CurtainsIntro';
import { WomenSection } from './components/WomenSection';
import { KalakaariSection } from './components/KalakaariSection';
import { WOMEN_PRODUCTS, toFullProduct } from './data/womenData';
import { KALAKAARI_PRODUCTS, toKalakaariFullProduct } from './data/kalakaariData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [replayIntroTrigger, setReplayIntroTrigger] = useState<number>(0);
  const pendingScrollIdRef = useRef<string | null>(null);

  // Modals & Drawers State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Persisted Cart & Wishlist State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rangrez_cart');
      return saved ? JSON.parse(saved) : [
        {
          product: PRODUCTS[0],
          quantity: 1,
          selectedBlouseStyle: 'Unstitched Fabric',
          blouseSize: 'M (38)',
          giftWrap: true,
        }
      ];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('rangrez_wishlist');
      return saved ? JSON.parse(saved) : [PRODUCTS[1]];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<UserOrder[]>(() => {
    try {
      const saved = localStorage.getItem('rangrez_orders');
      return saved ? JSON.parse(saved) : [
        {
          id: 'RG-924810',
          date: 'Oct 04, 2026',
          items: [{ product: PRODUCTS[1], quantity: 1, selectedBlouseStyle: 'Royal Elbow Sleeve', blouseSize: 'M (38)' }],
          total: 84000,
          status: 'In Weaver Workshop',
          trackingNumber: 'RANGREZ-COURIER-882190',
        }
      ];
    } catch {
      return [];
    }
  });

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('rangrez_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('rangrez_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('rangrez_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  // Handle Tab Navigation with Smooth Scroll
  const handleNavigate = (tab: string) => {
    if (tab === 'new-arrivals') {
      if (activeTab === 'home') {
        document.getElementById('women-new')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        pendingScrollIdRef.current = 'women-new';
        setActiveTab('home');
      }
      return;
    }

    pendingScrollIdRef.current = null;
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeRef = useCallback((node: HTMLDivElement | null) => {
    if (node && pendingScrollIdRef.current) {
      const targetId = pendingScrollIdRef.current;
      pendingScrollIdRef.current = null;
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  // Cart Handlers
  const handleAddToCart = (itemOrProduct: CartItem | Product) => {
    let newItem: CartItem;
    if ('product' in itemOrProduct) {
      newItem = itemOrProduct;
    } else {
      newItem = {
        product: itemOrProduct,
        quantity: 1,
        selectedBlouseStyle: 'Unstitched Fabric',
        giftWrap: true,
      };
    }

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === newItem.product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      return [newItem, ...prev];
    });

    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, quantity: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleRemoveFromWishlist = (product: Product) => {
    setWishlist((prev) => prev.filter((p) => p.id !== product.id));
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product);
  };

  // Order Handlers
  const handleOrderSuccess = (orderData: UserOrder) => {
    setOrders((prev) => [orderData, ...prev]);
    setCart([]);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistIds = wishlist.map((p) => p.id);

  // Aggregated catalog for cross-site search
  const allCatalogProducts = React.useMemo<Product[]>(() => {
    const women = WOMEN_PRODUCTS.map(toFullProduct);
    const kalakaari = KALAKAARI_PRODUCTS.map(toKalakaariFullProduct);
    return [...PRODUCTS, ...women, ...kalakaari];
  }, []);

  const activeTabKey =
    activeTab === 'women' || activeTab.startsWith('women:') || activeTab === 'sarees'
      ? 'women-group'
      : activeTab === 'kalakaari' || activeTab.startsWith('kalakaari:')
      ? 'kalakaari-group'
      : activeTab;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#081611] text-[#f5f0e8] flex flex-col selection:bg-[#d4af37]/35 selection:text-[#fbf7ee]">
        
        {/* 0. ROYAL THEATRICAL BURGUNDY VELVET CURTAINS & AMBIENT DUST INTRO */}
        <CurtainsIntro replayTrigger={replayIntroTrigger} />

        {/* 1. TOP NAVIGATION BAR */}
        <Navbar
          activeTab={activeTab}
          onNavigate={handleNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAccount={() => setIsAccountOpen(true)}
          cartCount={totalCartCount}
          wishlistCount={wishlist.length}
          cartItems={cart}
          wishlistItems={wishlist}
        />

        {/* 2. MAIN VIEW SWITCHER WITH LUXURY PAGE TRANSITIONS */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'home' && (
                <div ref={handleHomeRef}>
                  {/* Cinematic Hero Section matching reference exactly */}
                  <Hero
                    onExploreClick={() => handleNavigate('women')}
                    onNewArrivalsClick={() => handleNavigate('new-arrivals')}
                  />

                  {/* New Collections For Women (3 Arched Masterpiece Cards) */}
                  <WomenNewCollectionsSection
                    onExploreCategory={(cat) => handleNavigate(cat)}
                  />

                  {/* Explore The Collection (Women & Kalamkari Wide Cards) */}
                  <ExploreCollectionSection
                    onExploreCategory={(cat) => handleNavigate(cat)}
                  />

                  {/* Kalakaari Collection (Heritage Room, Quote, & 3 Panels) */}
                  <KalakaariCollectionSection
                    onExploreCategory={(cat) => handleNavigate(cat)}
                  />

                  {/* Best Sellers (4-Card Asymmetric Grid) + Craftsmanship Seal Bar + Editorial Story */}
                  <BestSellersSection
                    onExploreCategory={(cat) => handleNavigate(cat)}
                    onNavigateToStory={() => handleNavigate('our-story')}
                  />
                </div>
              )}

              {(activeTab === 'women' || activeTab.startsWith('women:') || activeTab === 'sarees') && (
                <WomenSection
                  initialSubCategory={
                    activeTab.startsWith('women:') ? activeTab.split(':')[1] : activeTab === 'sarees' ? 'sarees' : undefined
                  }
                  onNavigateHome={() => handleNavigate('home')}
                  onSelectProduct={(prod) => setSelectedProduct(prod)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                />
              )}

              {(activeTab === 'kalakaari' || activeTab.startsWith('kalakaari:')) && (
                <KalakaariSection
                  initialSubCategory={
                    activeTab.startsWith('kalakaari:') ? activeTab.split(':')[1] : undefined
                  }
                  onNavigateHome={() => handleNavigate('home')}
                  onSelectProduct={(prod) => setSelectedProduct(prod)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                />
              )}

              {(activeTab === 'new-arrivals' || activeTab === 'best-sellers') && (
                <CollectionBrowser
                  currentCategory={activeTab}
                  products={PRODUCTS}
                  onQuickView={(prod) => setSelectedProduct(prod)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                />
              )}

              {activeTab === 'our-story' && <StoryView />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* 3. FOOTER */}
        {activeTab !== 'women' &&
          !activeTab.startsWith('women:') &&
          activeTab !== 'sarees' &&
          activeTab !== 'kalakaari' &&
          !activeTab.startsWith('kalakaari:') && (
            <Footer 
              onNavigate={handleNavigate} 
              onReplayIntro={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setReplayIntroTrigger((prev) => prev + 1);
              }}
            />
          )}

        {/* 4. MODALS & DRAWERS WITH ANIMATEPRESENCE */}
        
        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
            />
          )}
        </AnimatePresence>

        {/* Shopping Bag Drawer */}
        <AnimatePresence>
          {isCartOpen && (
            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              items={cart}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveFromCart}
              onProceedToCheckout={() => setIsCheckoutOpen(true)}
            />
          )}
        </AnimatePresence>

        {/* Wishlist Drawer */}
        <AnimatePresence>
          {isWishlistOpen && (
            <WishlistDrawer
              isOpen={isWishlistOpen}
              onClose={() => setIsWishlistOpen(false)}
              items={wishlist}
              onRemoveFromWishlist={handleRemoveFromWishlist}
              onMoveToCart={handleMoveWishlistToCart}
            />
          )}
        </AnimatePresence>

        {/* Search Modal */}
        <AnimatePresence>
          {isSearchOpen && (
            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              products={allCatalogProducts}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
            />
          )}
        </AnimatePresence>

        {/* User Account & Measurements Modal */}
        <AnimatePresence>
          {isAccountOpen && (
            <AccountModal
              isOpen={isAccountOpen}
              onClose={() => setIsAccountOpen(false)}
              orders={orders}
            />
          )}
        </AnimatePresence>

        {/* Imperial Checkout Modal */}
        <AnimatePresence>
          {isCheckoutOpen && (
            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              items={cart}
              onOrderSuccess={handleOrderSuccess}
            />
          )}
        </AnimatePresence>

      </div>
    </MotionConfig>
  );
}
