import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, RotateCcw, X, Check } from 'lucide-react';
import { Product, Fabric, Craft, Occasion, FORMAT_INR } from '../types';
import { ProductCard } from './ProductCard';

interface CollectionBrowserProps {
  currentCategory: string;
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const CollectionBrowser: React.FC<CollectionBrowserProps> = ({
  currentCategory,
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [selectedFabrics, setSelectedFabrics] = useState<Fabric[]>([]);
  const [selectedCrafts, setSelectedCrafts] = useState<Craft[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<Occasion[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(130000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'weave-time'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available options
  const allFabrics: Fabric[] = [
    'Banarasi Katan Silk',
    'Tissue Organza',
    'Heritage Velvet',
    'Raw Silk',
    'Chanderi',
    'Pure Georgette',
  ];

  const allCrafts: Craft[] = [
    'Zardozi & Dabka',
    'Kadhwa Weave',
    'Gota Patti',
    'Chikankari Handwork',
    'Meenakari',
    'Aari Embroidery',
  ];

  const allOccasions: Occasion[] = [
    'Bridal',
    'Royal Wedding',
    'Cocktail Soiree',
    'Sangeet & Festive',
    'Heirloom Trousseau',
  ];

  const allColors = ['Gold', 'Emerald', 'Burgundy', 'Ivory', 'Royal Navy', 'Plum'];

  // Filter products by current active tab & multi-facet filters
  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by category tab
    if (currentCategory === 'sarees') {
      result = result.filter((p) => p.category === 'sarees' || p.secondaryCategories?.includes('sarees'));
    } else if (currentCategory === 'women') {
      result = result.filter((p) => p.category === 'women' || p.secondaryCategories?.includes('women') || p.category === 'sarees');
    } else if (currentCategory === 'kalakaari') {
      result = result.filter((p) => p.isKalakaariEdition || p.secondaryCategories?.includes('kalakaari'));
    } else if (currentCategory === 'new-arrivals') {
      result = result.filter((p) => p.isNewArrival || p.secondaryCategories?.includes('new-arrivals'));
    } else if (currentCategory === 'best-sellers') {
      result = result.filter((p) => p.isBestSeller || p.secondaryCategories?.includes('best-sellers'));
    }

    // Filter by fabric
    if (selectedFabrics.length > 0) {
      result = result.filter((p) => selectedFabrics.includes(p.fabric));
    }

    // Filter by craft
    if (selectedCrafts.length > 0) {
      result = result.filter((p) => selectedCrafts.includes(p.craft));
    }

    // Filter by occasion
    if (selectedOccasions.length > 0) {
      result = result.filter((p) => selectedOccasions.includes(p.occasion));
    }

    // Filter by color
    if (selectedColors.length > 0) {
      result = result.filter((p) => selectedColors.includes(p.colorFamily));
    }

    // Filter by max price
    result = result.filter((p) => p.price <= maxPrice);

    // Sort
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'weave-time') {
      result = [...result].sort((a, b) => b.weaveHours - a.weaveHours);
    }

    return result;
  }, [
    products,
    currentCategory,
    selectedFabrics,
    selectedCrafts,
    selectedOccasions,
    selectedColors,
    maxPrice,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedFabrics([]);
    setSelectedCrafts([]);
    setSelectedOccasions([]);
    setSelectedColors([]);
    setMaxPrice(130000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedFabrics.length > 0 ||
    selectedCrafts.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedColors.length > 0 ||
    maxPrice < 130000;

  // Title & description for each collection
  const collectionMeta: Record<string, { title: string; subtitle: string; eyebrow: string }> = {
    women: {
      eyebrow: 'HERITAGE ENSEMBLES & SAREES',
      title: "The Women's Haute Couture Collection",
      subtitle: 'Sculptural silhouettes, royal drapes, and bespoke bridal wear handcrafted in pure silk and precious zari.',
    },
    sarees: {
      eyebrow: 'TIMELESS DRAPES',
      title: 'Handloom Saree Masterpieces',
      subtitle: 'From pure Katan Banarasi silks to molten gold tissue organzas, woven on ancestral wooden pit looms.',
    },
    kalakaari: {
      eyebrow: 'THE ARTISAN GUILD',
      title: 'Kalakaari Limited Loom Editions',
      subtitle: 'Singular creations requiring 140 to 220 consecutive hours of hand-embroidery by master ustads.',
    },
    'new-arrivals': {
      eyebrow: 'AUTUMN / WINTER 2026',
      title: 'The New Imperial Arrivals',
      subtitle: 'Freshly unpinned from our Varanasi and Jaipur looms, celebrating deep jewel tones and antique gold.',
    },
    'best-sellers': {
      eyebrow: 'ICONIC SILHOUETTES',
      title: 'The Rangrez Best Sellers',
      subtitle: 'The most coveted bridal and ceremonial sarees celebrated across royal trousseaus worldwide.',
    },
  };

  const activeMeta = collectionMeta[currentCategory] || collectionMeta.women;

  return (
    <div className="pt-28 md:pt-36 pb-24 bg-[#081611] min-h-screen">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Collection Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.34em] uppercase text-[#eed36e] block mb-2 font-sans">
            {activeMeta.eyebrow}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fbf8f2] font-normal leading-tight">
            {activeMeta.title}
          </h1>
          <p className="font-serif italic text-sm sm:text-base text-[#c5b9a8] mt-2 font-light max-w-2xl mx-auto">
            {activeMeta.subtitle}
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/60" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#d4af37] bg-[#d4af37]/30" />
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/60" />
          </div>
        </div>

        {/* Toolbar: Filter Toggle on Mobile, Count, Sort Selector */}
        <div className="py-4 px-4 bg-[#0b1f18] border border-[#d4af37]/20 flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3 py-1.5 bg-[#081812] border border-[#d4af37]/30 text-xs text-[#eed36e] uppercase tracking-wider font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters ({hasActiveFilters ? 'Active' : 'All'})</span>
            </button>

            <span className="text-xs text-[#a99e8d] tracking-wide">
              Showing <span className="text-[#f5f0e8] font-semibold">{filteredProducts.length}</span> creations
            </span>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="hidden sm:flex items-center gap-1.5 text-xs text-[#eed36e] hover:underline cursor-pointer ml-3"
              >
                <RotateCcw className="w-3 h-3" /> Reset all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#a09482] uppercase tracking-widest text-[10px]">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#081812] border border-[#d4af37]/30 text-[#f5f0e8] text-xs py-1.5 px-3 focus:outline-hidden focus:border-[#eed36e] uppercase tracking-wider"
            >
              <option value="featured">Curated & Featured</option>
              <option value="price-asc">Price: Royal Modest to Prime</option>
              <option value="price-desc">Price: Prime to Modest</option>
              <option value="weave-time">Artisan Weaving Hours</option>
            </select>
          </div>
        </div>

        {/* Main Grid: Sidebar Filters (Desktop) + Products */}
        <div className="flex gap-8 items-start">
          
          {/* Desktop Left Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0 bg-[#0b1f18]/90 border border-[#d4af37]/20 p-5 space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-[#d4af37]/20">
              <span className="text-xs tracking-[0.24em] uppercase text-[#eed36e] font-semibold flex items-center gap-2">
                <Filter className="w-3.5 h-3.5" /> Refine Atelier
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-[10px] text-[#a99e8d] hover:text-[#eed36e] uppercase tracking-wider"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#d6cebf] mb-2 font-medium">
                <span>Maximum Investment</span>
                <span className="text-[#eed36e] font-serif font-bold">{FORMAT_INR(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="40000"
                max="130000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#c59b27] cursor-pointer"
              />
            </div>

            {/* Fabrics */}
            <div>
              <h4 className="text-[11px] uppercase tracking-widest text-[#eed36e] mb-2.5 font-semibold">
                Pure Weave & Fabric
              </h4>
              <div className="space-y-1.5">
                {allFabrics.map((fabric) => {
                  const isChecked = selectedFabrics.includes(fabric);
                  return (
                    <label
                      key={fabric}
                      className="flex items-center gap-2.5 text-xs text-[#c5b9a8] hover:text-[#fbf8f2] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          setSelectedFabrics(
                            isChecked
                              ? selectedFabrics.filter((f) => f !== fabric)
                              : [...selectedFabrics, fabric]
                          );
                        }}
                        className="accent-[#c59b27] rounded-xs"
                      />
                      <span>{fabric}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Crafts */}
            <div className="pt-2 border-t border-[#d4af37]/15">
              <h4 className="text-[11px] uppercase tracking-widest text-[#eed36e] mb-2.5 font-semibold">
                Heritage Craft Technique
              </h4>
              <div className="space-y-1.5">
                {allCrafts.map((craft) => {
                  const isChecked = selectedCrafts.includes(craft);
                  return (
                    <label
                      key={craft}
                      className="flex items-center gap-2.5 text-xs text-[#c5b9a8] hover:text-[#fbf8f2] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          setSelectedCrafts(
                            isChecked
                              ? selectedCrafts.filter((c) => c !== craft)
                              : [...selectedCrafts, craft]
                          );
                        }}
                        className="accent-[#c59b27] rounded-xs"
                      />
                      <span>{craft}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Occasions */}
            <div className="pt-2 border-t border-[#d4af37]/15">
              <h4 className="text-[11px] uppercase tracking-widest text-[#eed36e] mb-2.5 font-semibold">
                Occasion & Celebration
              </h4>
              <div className="space-y-1.5">
                {allOccasions.map((occ) => {
                  const isChecked = selectedOccasions.includes(occ);
                  return (
                    <label
                      key={occ}
                      className="flex items-center gap-2.5 text-xs text-[#c5b9a8] hover:text-[#fbf8f2] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          setSelectedOccasions(
                            isChecked
                              ? selectedOccasions.filter((o) => o !== occ)
                              : [...selectedOccasions, occ]
                          );
                        }}
                        className="accent-[#c59b27] rounded-xs"
                      />
                      <span>{occ}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Color Family */}
            <div className="pt-2 border-t border-[#d4af37]/15">
              <h4 className="text-[11px] uppercase tracking-widest text-[#eed36e] mb-2.5 font-semibold">
                Royal Color Palette
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {allColors.map((col) => {
                  const isSelected = selectedColors.includes(col);
                  return (
                    <button
                      key={col}
                      onClick={() => {
                        setSelectedColors(
                          isSelected ? selectedColors.filter((c) => c !== col) : [...selectedColors, col]
                        );
                      }}
                      className={`px-2.5 py-1 text-[10px] tracking-wider uppercase border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#eed36e] bg-[#eed36e] text-[#081611] font-bold'
                          : 'border-[#d4af37]/25 text-[#baa994] hover:border-[#eed36e]'
                      }`}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>
            </div>

          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-[#0b1f18]/40 border border-[#d4af37]/15 p-8">
                <p className="font-serif text-2xl text-[#fbf8f2]">No creations match your filter criteria</p>
                <p className="text-xs text-[#a99e8d] mt-2 mb-6">
                  Adjust your price threshold, craft, or fabric selections to view available pieces.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#c59b27] text-[#081611] text-xs uppercase tracking-widest font-semibold hover:bg-[#d4af37]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={onQuickView}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlistIds.includes(product.id)}
                  />
                ))}
              </div>
            )}
          </main>

        </div>

      </div>

      {/* Mobile Drawer Filter */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="absolute inset-0 bg-black/80" onClick={() => setMobileFilterOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-[#081812] border-l border-[#d4af37]/30 p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#d4af37]/20">
                  <span className="text-xs uppercase tracking-widest text-[#eed36e] font-bold">
                    Refine Creations
                  </span>
                  <button onClick={() => setMobileFilterOpen(false)} className="text-[#e6ded2]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6 mt-6">
                  {/* Price */}
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-[#baa994]">Max Price</span>
                      <span className="text-[#eed36e] font-serif font-bold">{FORMAT_INR(maxPrice)}</span>
                    </div>
                    <input
                      type="range"
                      min="40000"
                      max="130000"
                      step="5000"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#c59b27]"
                    />
                  </div>

                  {/* Fabrics */}
                  <div>
                    <h5 className="text-xs uppercase tracking-widest text-[#eed36e] mb-2 font-semibold">Fabric</h5>
                    <div className="space-y-1.5">
                      {allFabrics.map((f) => (
                        <label key={f} className="flex items-center gap-2 text-xs text-[#c5b9a8]">
                          <input
                            type="checkbox"
                            checked={selectedFabrics.includes(f)}
                            onChange={() =>
                              setSelectedFabrics(
                                selectedFabrics.includes(f)
                                  ? selectedFabrics.filter((x) => x !== f)
                                  : [...selectedFabrics, f]
                              )
                            }
                            className="accent-[#c59b27]"
                          />
                          <span>{f}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Crafts */}
                  <div>
                    <h5 className="text-xs uppercase tracking-widest text-[#eed36e] mb-2 font-semibold">Craft</h5>
                    <div className="space-y-1.5">
                      {allCrafts.map((c) => (
                        <label key={c} className="flex items-center gap-2 text-xs text-[#c5b9a8]">
                          <input
                            type="checkbox"
                            checked={selectedCrafts.includes(c)}
                            onChange={() =>
                              setSelectedCrafts(
                                selectedCrafts.includes(c)
                                  ? selectedCrafts.filter((x) => x !== c)
                                  : [...selectedCrafts, c]
                              )
                            }
                            className="accent-[#c59b27]"
                          />
                          <span>{c}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#d4af37]/20 flex gap-3">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-2.5 border border-[#d4af37]/40 text-xs text-[#eed36e] uppercase tracking-wider"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-2.5 bg-[#c59b27] text-[#081611] text-xs uppercase tracking-wider font-bold"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
