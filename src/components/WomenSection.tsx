import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, ArrowRight, SlidersHorizontal, X, RotateCcw, Check, ShoppingBag, ChevronRight } from 'lucide-react';
import {
  WOMEN_GROUPS,
  WOMEN_PRODUCTS,
  WOMEN_COLORS,
  WomenSubCategory,
  WomenProductItem,
  getSubCategoryCount,
  toFullProduct,
} from '../data/womenData';
import { Product, CartItem, FORMAT_INR } from '../types';

interface WomenSectionProps {
  initialSubCategory?: string;
  onNavigateHome: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (itemOrProduct: CartItem | Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const WomenSection: React.FC<WomenSectionProps> = ({
  initialSubCategory,
  onNavigateHome,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  // View mode: 'category' (landing) or 'listing' (filtered products)
  const [activeSub, setActiveSub] = useState<string | null>(initialSubCategory || null);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(45000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [addedItemAnim, setAddedItemAnim] = useState<string | null>(null);

  // Find active subcategory meta if in listing mode
  const activeSubMeta: WomenSubCategory | undefined = useMemo(() => {
    if (!activeSub) return undefined;
    for (const group of WOMEN_GROUPS) {
      const found = group.subs.find((s) => s.slug === activeSub);
      if (found) return found;
    }
    return undefined;
  }, [activeSub]);

  // Unique fabrics available in Women catalog
  const availableFabrics = useMemo(() => {
    const set = new Set<string>();
    WOMEN_PRODUCTS.forEach((p) => set.add(p.fabric));
    return Array.from(set);
  }, []);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let list = WOMEN_PRODUCTS;

    if (activeSub && activeSub !== 'all') {
      list = list.filter((p) => p.sub === activeSub);
    }

    if (selectedFabrics.length > 0) {
      list = list.filter((p) => selectedFabrics.includes(p.fabric));
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c.name)));
    }

    list = list.filter((p) => p.price <= maxPrice);

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [activeSub, selectedFabrics, selectedColors, maxPrice, sortBy]);

  const handleSubCardClick = (slug: string) => {
    setActiveSub(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAdd = (p: WomenProductItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const full = toFullProduct(p);
    onAddToCart({
      product: full,
      quantity: 1,
      selectedBlouseStyle: 'Unstitched Fabric',
      giftWrap: true,
    });
    setAddedItemAnim(p.id);
    setTimeout(() => setAddedItemAnim(null), 1800);
  };

  const resetFilters = () => {
    setSelectedFabrics([]);
    setSelectedColors([]);
    setMaxPrice(45000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedFabrics.length > 0 || selectedColors.length > 0 || maxPrice < 45000 || sortBy !== 'featured';

  return (
    <div className="w-full bg-[#F3EBDD] text-[#3B3025] min-h-screen pt-24 pb-16 font-sans selection:bg-[#B89A62]/30 selection:text-[#17261B]">
      
      {/* 1. TOP BREADCRUMB */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14">
        <nav className="flex items-center gap-2 py-4 text-[12px] tracking-wide text-[#3B3025]/80 select-none">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#B89A62] transition-colors underline-offset-4 hover:underline"
          >
            Home
          </button>
          <span className="text-[#B89A62]">·</span>
          <button
            onClick={() => {
              setActiveSub(null);
              resetFilters();
            }}
            className={`${!activeSub ? 'font-medium text-[#17261B]' : 'hover:text-[#B89A62] transition-colors'}`}
          >
            Women
          </button>
          {activeSub && (
            <>
              <span className="text-[#B89A62]">·</span>
              <span className="font-medium text-[#17261B]" aria-current="page">
                {activeSubMeta?.label || (activeSub === 'all' ? 'All Women Pieces' : activeSub)}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* 2. HERO EDITORIAL BAND */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14 mb-8">
        <section className="relative w-full overflow-hidden rounded-xs border border-[#B89A62]/30 shadow-md min-h-[290px] sm:min-h-[340px] md:min-h-[380px] lg:h-[420px] flex items-end">
          <picture className="absolute inset-0 w-full h-full">
            <source
              media="(max-width: 767px)"
              srcSet={activeSubMeta?.band || '/assets/women-mobile.jpg'}
            />
            <img
              src={activeSubMeta?.band || '/assets/women-clean.jpg'}
              alt={activeSubMeta?.label || "Women's Collection"}
              className="w-full h-full object-cover transition-transform duration-1000 scale-[1.01]"
              style={{ objectPosition: activeSubMeta?.focal || '62% 45%' }}
            />
          </picture>

          {/* Dark gradient overlay for typography legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08100a]/85 via-[#08100a]/50 to-transparent" />

          {/* Hero text overlay matching screenshots */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-[560px] text-[#F6F0E2]">
            <p className="text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.35em] text-[#D9C08A] font-medium mb-2.5">
              {activeSubMeta ? `THE WOMEN’S EDIT · ${activeSubMeta.group.toUpperCase()}` : 'THE WOMEN’S EDIT'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F7F1E4] leading-tight mb-3">
              {activeSubMeta ? activeSubMeta.label : 'Women'}
            </h1>
            <p className="text-[13.5px] sm:text-[15px] text-[#F0E9D6]/90 font-light leading-relaxed max-w-[46ch]">
              {activeSubMeta
                ? activeSubMeta.description
                : 'Handcrafted stories, for the modern you.'}
            </p>
          </div>
        </section>
      </div>

      {/* 3. VIEW MODE TOGGLE / BROWSE SHORTCUTS */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B89A62]/30 pb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => {
                setActiveSub(null);
                resetFilters();
              }}
              className={`px-4 py-2 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] transition-all rounded-xs ${
                activeSub === null
                  ? 'bg-[#17261B] text-[#F7F1E4] shadow-sm font-medium'
                  : 'bg-[#FBF6EC] border border-[#B89A62]/30 text-[#3B3025] hover:border-[#B89A62]'
              }`}
            >
              Categories Overview
            </button>
            <button
              onClick={() => setActiveSub('all')}
              className={`px-4 py-2 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] transition-all rounded-xs ${
                activeSub === 'all'
                  ? 'bg-[#17261B] text-[#F7F1E4] shadow-sm font-medium'
                  : 'bg-[#FBF6EC] border border-[#B89A62]/30 text-[#3B3025] hover:border-[#B89A62]'
              }`}
            >
              All Pieces ({WOMEN_PRODUCTS.length})
            </button>
            {WOMEN_GROUPS.flatMap((g) => g.subs).map((sub) => (
              <button
                key={sub.slug}
                onClick={() => handleSubCardClick(sub.slug)}
                className={`hidden md:inline-flex px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-all rounded-xs ${
                  activeSub === sub.slug
                    ? 'bg-[#B89A62] text-[#17261B] font-medium shadow-xs'
                    : 'bg-[#FBF6EC]/70 text-[#3B3025]/80 hover:text-[#17261B] border border-[#B89A62]/20'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {activeSub && (
            <button
              onClick={() => setActiveSub(null)}
              className="text-[11.5px] uppercase tracking-[0.18em] text-[#B89A62] hover:text-[#17261B] flex items-center gap-1.5 transition-colors font-medium ml-auto"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 4. MAIN CONTENT AREA */}
      {/* If activeSub is null: show CATEGORY GROUPS (Screenshots 1 & 2) */}
      {!activeSub ? (
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
          {WOMEN_GROUPS.map((group) => (
            <section key={group.title} className="cg">
              {/* Group Title and Gold Accent Line */}
              <div className="mb-6">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#3B3025] font-normal tracking-wide">
                  {group.title}
                </h2>
                <i className="block w-10 h-[1.5px] bg-[#B89A62] mt-3" />
              </div>

              {/* Subcategories Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5 lg:gap-6">
                {group.subs.map((sub) => {
                  const count = getSubCategoryCount(sub.slug);
                  return (
                    <motion.div
                      key={sub.slug}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleSubCardClick(sub.slug)}
                      className="group cursor-pointer relative overflow-hidden bg-[#FBF6EC] border border-[#B89A62]/30 hover:border-[#B89A62] transition-colors duration-300 hover:shadow-[0_16px_36px_rgba(45,34,20,0.14)] flex flex-col rounded-xs"
                    >
                      {/* Image Frame with Aspect Ratio 3/4 */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE3CC]">
                        <img
                          src={sub.img}
                          alt={sub.label}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-400" />
                      </div>

                      {/* Card Bottom Meta */}
                      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-[15px] sm:text-[17px] text-[#3B3025] group-hover:text-[#17261B] transition-colors leading-snug">
                            {sub.label}
                          </h3>
                          <span className="block mt-1 text-[11px] sm:text-[11.5px] tracking-wider text-[#3B3025]/75">
                            {count} {count === 1 ? 'piece' : 'pieces'}
                          </span>
                        </div>

                        {/* Arrow indicator that slides in on hover */}
                        <div className="pt-2 flex justify-end">
                          <span className="text-[#B89A62] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            <ArrowRight className="w-4 h-4 stroke-[1.8]" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* If activeSub is selected or 'all': show PRODUCT LISTING VIEW (Screenshot 3) */
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8 xl:gap-12 items-start">
            
            {/* FILTERS SIDEBAR (DESKTOP) */}
            <aside className="hidden lg:block sticky top-28 bg-[#FBF6EC] p-6 border border-[#B89A62]/30 rounded-xs shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-[#B89A62]/30 pb-3">
                <h3 className="font-serif text-[19px] text-[#3B3025] font-normal">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-[11.5px] tracking-wider uppercase text-[#B89A62] hover:text-[#17261B] flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>

              {/* Subcategory Selector */}
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#3B3025] font-medium mb-3">
                  Category
                </h4>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setActiveSub('all')}
                    className={`w-full text-left px-2 py-1.5 text-[12.5px] rounded-xs flex items-center justify-between transition-colors ${
                      activeSub === 'all'
                        ? 'bg-[#B89A62]/20 font-medium text-[#17261B]'
                        : 'text-[#3B3025]/85 hover:bg-[#B89A62]/10'
                    }`}
                  >
                    <span>All Women</span>
                    <span className="text-[11px] opacity-70">{WOMEN_PRODUCTS.length}</span>
                  </button>
                  {WOMEN_GROUPS.flatMap((g) => g.subs).map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => setActiveSub(s.slug)}
                      className={`w-full text-left px-2 py-1.5 text-[12.5px] rounded-xs flex items-center justify-between transition-colors ${
                        activeSub === s.slug
                          ? 'bg-[#B89A62]/20 font-medium text-[#17261B]'
                          : 'text-[#3B3025]/85 hover:bg-[#B89A62]/10'
                      }`}
                    >
                      <span>{s.label}</span>
                      <span className="text-[11px] opacity-70">{getSubCategoryCount(s.slug)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric Filter */}
              <div className="border-t border-[#B89A62]/20 pt-4">
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#3B3025] font-medium mb-3">
                  Fabric
                </h4>
                <div className="space-y-2">
                  {availableFabrics.map((fabric) => {
                    const isChecked = selectedFabrics.includes(fabric);
                    return (
                      <label
                        key={fabric}
                        className="flex items-center gap-2.5 text-[13px] text-[#3B3025]/85 cursor-pointer hover:text-[#17261B] select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            setSelectedFabrics((prev) =>
                              isChecked ? prev.filter((f) => f !== fabric) : [...prev, fabric]
                            );
                          }}
                          className="w-4 h-4 rounded border-[#B89A62] text-[#17261B] focus:ring-[#B89A62]"
                        />
                        <span>{fabric}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Color Filter */}
              <div className="border-t border-[#B89A62]/20 pt-4">
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#3B3025] font-medium mb-3">
                  Color
                </h4>
                <div className="flex flex-wrap gap-2">
                  {Object.values(WOMEN_COLORS).map((c) => {
                    const isSelected = selectedColors.includes(c.name);
                    return (
                      <button
                        key={c.name}
                        onClick={() => {
                          setSelectedColors((prev) =>
                            isSelected ? prev.filter((x) => x !== c.name) : [...prev, c.name]
                          );
                        }}
                        title={c.name}
                        className={`w-6 h-6 rounded-full border transition-all flex items-center justify-center ${
                          isSelected
                            ? 'ring-2 ring-[#B89A62] ring-offset-2 border-black/30 scale-110'
                            : 'border-black/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white drop-shadow-sm" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Filter */}
              <div className="border-t border-[#B89A62]/20 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#3B3025] font-medium">
                    Max Price
                  </h4>
                  <span className="text-[12px] font-medium text-[#17261B]">
                    {FORMAT_INR(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="45000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#B89A62] cursor-pointer"
                />
              </div>
            </aside>

            {/* PRODUCT GRID & SORT CONTROLS */}
            <section className="space-y-6">
              
              {/* Header Bar: Counts, Mobile Filter Trigger, Sort Dropdown */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#B89A62]/30">
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-2xl text-[#3B3025] font-normal">
                    {activeSubMeta?.label || (activeSub === 'all' ? 'All Women Pieces' : 'Collection')}
                  </h2>
                  <span className="text-[12px] tracking-wider text-[#3B3025]/70">
                    ({filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'})
                  </span>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  {/* Mobile Filters Trigger */}
                  <button
                    onClick={() => setMobileFilterOpen(true)}
                    className="lg:hidden flex items-center gap-2 px-3 py-1.5 bg-[#FBF6EC] border border-[#B89A62]/40 rounded-xs text-[12px] tracking-wider uppercase text-[#3B3025]"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filters {hasActiveFilters && '•'}
                  </button>

                  {/* Sort By Dropdown */}
                  <div className="flex items-center gap-2 text-[12.5px] text-[#3B3025]">
                    <span className="text-[#3B3025]/70 hidden sm:inline">Sort:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-[#FBF6EC] border border-[#B89A62]/40 px-3 py-1.5 rounded-xs text-[12px] tracking-wider focus:outline-hidden focus:border-[#B89A62] text-[#3B3025]"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Product Listing Cards */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-[#FBF6EC] border border-[#B89A62]/20 rounded-xs p-8">
                  <p className="font-serif text-xl text-[#3B3025] mb-2">No matching pieces found</p>
                  <p className="text-[13px] text-[#3B3025]/75 max-w-[40ch] mx-auto mb-6">
                    Try adjusting your filters or price limit to explore more of the Women collection.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 bg-[#17261B] text-[#F7F1E4] text-[11.5px] uppercase tracking-[0.2em] hover:bg-[#B89A62] hover:text-[#17261B] transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                  {filteredProducts.map((p, idx) => {
                    const fullProduct = toFullProduct(p);
                    const isWishlisted = wishlistIds.includes(p.id);
                    const isAdded = addedItemAnim === p.id;
                    const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);

                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                        whileHover={{ y: -4 }}
                        onClick={() => onSelectProduct(fullProduct)}
                        className="group bg-[#FBF6EC] border border-[#B89A62]/30 hover:border-[#B89A62] rounded-xs overflow-hidden transition-colors duration-300 hover:shadow-[0_16px_36px_rgba(45,34,20,0.12)] cursor-pointer flex flex-col"
                      >
                        {/* Image Showcase with Hover Secondary Preview */}
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE2CE]">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {p.images[1] && (
                            <img
                              src={p.images[1]}
                              alt={`${p.title} alternate view`}
                              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 scale-105"
                            />
                          )}

                          {/* Top Badges: Discount / New */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                            {p.isNew && (
                              <span className="px-2 py-0.5 bg-[#17261B] text-[#F7F1E4] text-[9.5px] tracking-[0.2em] uppercase font-medium">
                                New
                              </span>
                            )}
                            {discount > 0 && (
                              <span className="px-2 py-0.5 bg-[#B89A62] text-[#17261B] text-[9.5px] tracking-[0.14em] uppercase font-semibold">
                                {discount}% OFF
                              </span>
                            )}
                          </div>

                          {/* Wishlist Heart Icon Button */}
                          <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(fullProduct);
                            }}
                            aria-label="Add to wishlist"
                            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                              isWishlisted
                                ? 'bg-[#9b2c2c] text-white shadow-md'
                                : 'bg-[#FBF6EC]/85 text-[#3B3025] hover:text-[#9b2c2c] hover:bg-white'
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${isWishlisted ? 'fill-current' : 'stroke-[1.6]'}`}
                            />
                          </motion.button>

                          {/* Quick View Button on Hover */}
                          <div className="absolute inset-x-4 bottom-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectProduct(fullProduct);
                              }}
                              className="w-full py-2.5 bg-[#FBF6EC]/95 backdrop-blur-xs text-[#17261B] border border-[#B89A62] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#17261B] hover:text-[#F7F1E4] transition-colors flex items-center justify-center gap-2 shadow-sm"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Quick View
                            </button>
                          </div>
                        </div>

                        {/* Product Information */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-[11px] tracking-wider text-[#B89A62] uppercase mb-1">
                              <span>{p.fabric}</span>
                              <span className="text-[#3B3025]/75">★ {p.rating} ({p.reviews})</span>
                            </div>

                            <h3 className="font-serif text-[17px] text-[#3B3025] group-hover:text-[#17261B] transition-colors leading-snug line-clamp-1 mb-1">
                              {p.title}
                            </h3>

                            <p className="text-[12px] text-[#3B3025]/70 line-clamp-2 leading-relaxed mb-3">
                              {p.desc}
                            </p>
                          </div>

                          <div>
                            {/* Color Swatch Dots */}
                            <div className="flex items-center gap-1.5 mb-3.5">
                              {p.colors.map((c) => (
                                <span
                                  key={c.name}
                                  title={c.name}
                                  className="w-3.5 h-3.5 rounded-full border border-black/20"
                                  style={{ backgroundColor: c.hex }}
                                />
                              ))}
                            </div>

                            {/* Price & Add to Bag Bar */}
                            <div className="flex items-center justify-between pt-3 border-t border-[#B89A62]/20">
                              <div>
                                <span className="font-serif text-[18px] font-semibold text-[#17261B]">
                                  {FORMAT_INR(p.price)}
                                </span>
                                {p.mrp > p.price && (
                                  <span className="ml-2 text-[12px] text-[#3B3025]/50 line-through">
                                    {FORMAT_INR(p.mrp)}
                                  </span>
                                )}
                              </div>

                              <button
                                onClick={(e) => handleQuickAdd(p, e)}
                                disabled={isAdded}
                                className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] rounded-xs flex items-center gap-1.5 transition-all font-medium ${
                                  isAdded
                                    ? 'bg-[#2E5A36] text-white'
                                    : 'bg-[#17261B] text-[#F7F1E4] hover:bg-[#B89A62] hover:text-[#17261B]'
                                }`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    Added
                                  </>
                                ) : (
                                  <>
                                    <ShoppingBag className="w-3 h-3" />
                                    Add
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* MOBILE FILTERS MODAL */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden">
          <div className="w-[85%] max-w-sm bg-[#F3EBDD] h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#B89A62]/30 pb-3">
                <h3 className="font-serif text-xl text-[#3B3025]">Filters</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 text-[#3B3025]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Subcategories */}
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium mb-2">Category</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setActiveSub('all')}
                    className={`px-2 py-1.5 text-[12px] rounded-xs border text-left ${
                      activeSub === 'all'
                        ? 'bg-[#17261B] text-[#F7F1E4] border-[#17261B]'
                        : 'bg-[#FBF6EC] border-[#B89A62]/30 text-[#3B3025]'
                    }`}
                  >
                    All Women
                  </button>
                  {WOMEN_GROUPS.flatMap((g) => g.subs).map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => setActiveSub(s.slug)}
                      className={`px-2 py-1.5 text-[12px] rounded-xs border text-left truncate ${
                        activeSub === s.slug
                          ? 'bg-[#17261B] text-[#F7F1E4] border-[#17261B]'
                          : 'bg-[#FBF6EC] border-[#B89A62]/30 text-[#3B3025]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric */}
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium mb-2">Fabric</h4>
                <div className="space-y-2">
                  {availableFabrics.map((f) => (
                    <label key={f} className="flex items-center gap-2 text-[13px] text-[#3B3025]">
                      <input
                        type="checkbox"
                        checked={selectedFabrics.includes(f)}
                        onChange={() => {
                          setSelectedFabrics((prev) =>
                            prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
                          );
                        }}
                      />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div>
                <div className="flex justify-between text-[12px] mb-2 font-medium">
                  <span>Max Price:</span>
                  <span>{FORMAT_INR(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="45000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#B89A62]"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#B89A62]/30 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 border border-[#B89A62] text-[12px] uppercase tracking-wider text-[#3B3025]"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-[#17261B] text-[#F7F1E4] text-[12px] uppercase tracking-wider"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. LIGHT LUXURY SHOP FOOTER (Matching Screenshots & Reference) */}
      <footer className="mt-20 border-t border-[#B89A62]/30 pt-8 max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.28em] text-[#3B3025]/75">
        <div className="flex items-center gap-3">
          <svg className="w-8 h-8 text-[#B89A62]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="44" strokeWidth="2" />
            <circle cx="50" cy="50" r="36" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M35 65V35L50 55L65 35V65" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium text-[#17261B] tracking-[0.3em]">RANGREZ SELECT</span>
        </div>
        <p>Tradition Lives Beautifully</p>
      </footer>
    </div>
  );
};
