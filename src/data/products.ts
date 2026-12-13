import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'rg-001',
    name: 'Noor-e-Khaas Champagne Tissue Saree',
    subtitle: 'Hand-beaten Antique Zardozi on Molten Gold Tissue',
    category: 'sarees',
    secondaryCategories: ['kalakaari', 'best-sellers', 'women'],
    price: 98500,
    originalPrice: 112000,
    description: 'A masterpiece from the Royal Awadh archives, this Noor-e-Khaas saree is handwoven in ethereal molten gold and champagne tissue silk. Bordered with centuries-old Nakshi and Dabka needlework by master artisans, its translucent shimmer mimics starlight on palace waters.',
    artisanStory: 'Crafted over 180 uninterrupted hours in our private Varanasi atelier by 3rd-generation master ustad Mohammed Akhtar and his apprentice.',
    craft: 'Zardozi & Dabka',
    fabric: 'Tissue Organza',
    occasion: 'Bridal',
    color: 'Champagne Gold & Muted Antique Amber',
    colorFamily: 'Gold',
    images: [
      '/assets/women-clean.jpg',
      '/assets/s3-sarees.jpg',
      '/assets/s7-story.jpg'
    ],
    isNewArrival: true,
    isBestSeller: true,
    isKalakaariEdition: true,
    weaveHours: 180,
    origin: 'Varanasi Royal Looms, Uttar Pradesh',
    details: [
      'Pure woven metallic silk tissue warp with mulberry silk weft',
      'Delicate hand-cut scalloped borders with real silver electroplated zari',
      'Accompanied by silk mark and handloom authenticity seal',
      'Includes 1 meter matching embroidered silk blouse fabric'
    ],
    blouseDetails: 'Includes 1m pure golden silk blouse fabric with matching border embroidery. Custom tailoring options available.',
    careGuide: 'Dry clean only by heritage textile specialists. Store wrapped in pure unbleached muslin fabric.'
  },
  {
    id: 'rg-002',
    name: 'Zamarud Emerald Kadhwa Banarasi',
    subtitle: 'Deep Forest Green Pure Katan Silk with Real Zari Jaal',
    category: 'sarees',
    secondaryCategories: ['women', 'best-sellers'],
    price: 84000,
    originalPrice: 95000,
    description: 'Echoing the gem-like richness of Colombian emeralds set in royal Rajput crowns, this deep green pure Katan silk saree features dense Kadhwa interlocking bootas and an opulent Shikargah pallu.',
    artisanStory: 'The Kadhwa technique requires the weaver to engrave each floral motif independently without loose floats on the reverse side.',
    craft: 'Kadhwa Weave',
    fabric: 'Banarasi Katan Silk',
    occasion: 'Royal Wedding',
    color: 'Deep Jewel Emerald & Antique Gold',
    colorFamily: 'Emerald',
    images: [
      '/assets/s5-p1.jpg',
      '/assets/s4-p1.jpg',
      '/assets/women-clean.jpg'
    ],
    isNewArrival: false,
    isBestSeller: true,
    isKalakaariEdition: false,
    weaveHours: 140,
    origin: 'Chowk, Varanasi',
    details: [
      '100% Certified Mulberry Katan Silk',
      'Antique gold zari with subtle matte burnish',
      'Contrasting ruby-red selvedge accent',
      'Weighted drape that cascades with architectural poise'
    ],
    blouseDetails: 'Unstitched jewel-toned emerald silk blouse piece with intricate gold boota sleeve detailing.',
    careGuide: 'Professional dry clean only. Air out in indirect morning sunlight once every season.'
  },
  {
    id: 'rg-003',
    name: 'Gulabi Mahal Vintage Velvet Saree',
    subtitle: 'Deep Crimson Burgundy with Gota Patti & Mukaish Glow',
    category: 'women',
    secondaryCategories: ['new-arrivals', 'kalakaari'],
    price: 125000,
    description: 'Imbued with the drama of private palace opera salons, this couture burgundy micro-velvet saree is edged with hand-crimped 24k gold gota patti and sprinkled with hand-twisted silver mukaish droplets.',
    artisanStory: 'Our gota patti artisans in Jaipur meticulously shape pure copper-core gold ribbons by hand, stitching each leaf with single-needle precision.',
    craft: 'Gota Patti',
    fabric: 'Heritage Velvet',
    occasion: 'Royal Wedding',
    color: 'Rich Wine Burgundy & Burnished Gold',
    colorFamily: 'Burgundy',
    images: [
      '/assets/s3-kurta.jpg',
      '/assets/s7-story.jpg',
      '/assets/s4-p3.jpg'
    ],
    isNewArrival: true,
    isBestSeller: false,
    isKalakaariEdition: true,
    weaveHours: 210,
    origin: 'Jaipur Heritage Guild, Rajasthan',
    details: [
      'Sumptuous silk-viscose micro-velvet with featherlight inner lining',
      'Hand-embellished marodi and gota patti borders',
      'Weighted pallu ensuring a sculptural silhouette',
      'Custom luxury wooden preservation chest included'
    ],
    blouseDetails: 'Heavily embellished corset-style blouse fabric with sweetheart neckline markings.',
    careGuide: 'Spot clean only by textile conservators. Steam gently from reverse side.'
  },
  {
    id: 'rg-004',
    name: 'Sheesh Mahal Ivory Organza Drape',
    subtitle: 'Chikankari Shadow Work on Fine Silk Organza with Pearls',
    category: 'kalakaari',
    secondaryCategories: ['sarees', 'new-arrivals'],
    price: 76000,
    originalPrice: 88000,
    description: 'Inspired by the mirrored ceilings of Amer Fort, this diaphanous warm ivory organza saree combines 32 authentic Lucknowi Chikankari stitches with natural freshwater seed pearls and micro-sequins.',
    artisanStory: 'Hand-embroidered by women master craftswomen in Kakori, sustaining an unbroken matriarchal artistic tradition.',
    craft: 'Chikankari Handwork',
    fabric: 'Tissue Organza',
    occasion: 'Cocktail Soiree',
    color: 'Warm Pearl Ivory & Champagne',
    colorFamily: 'Ivory',
    images: [
      '/assets/s3-sarees.jpg',
      '/assets/women-clean.jpg',
      '/assets/s4-p1.jpg'
    ],
    isNewArrival: true,
    isBestSeller: false,
    isKalakaariEdition: true,
    weaveHours: 195,
    origin: 'Kakori Atelier, Uttar Pradesh',
    details: [
      'Ultra-fine pure mulberry silk organza base',
      'Tepchi, Bakhiya, and Phanda stitches rendered in ivory floss silk',
      'Delicate micro-pearl piping on all edges',
      'Ultra-lightweight drape weighing under 420 grams'
    ],
    blouseDetails: 'Pure organza and raw silk unstitched blouse set with matching Chikankari front and sleeves.',
    careGuide: 'Dry clean only. Roll rather than fold to prevent permanent organza creases.'
  },
  {
    id: 'rg-005',
    name: 'Kalakaari Artisan Kalamkari Saree',
    subtitle: 'Hand-painted Natural Mineral Pigments on Katan Silk',
    category: 'kalakaari',
    secondaryCategories: ['sarees', 'best-sellers'],
    price: 89000,
    description: 'Every motif on this Kalakaari edition saree is hand-drawn using bamboo kalam pens and natural vegetable pigments, depicting celestial nymphs and blossoming lotus buds from ancient temple friezes.',
    artisanStory: 'Woven and painted across 23 meticulous natural bath washes by Srikalahasti guild masters.',
    craft: 'Kadhwa Weave',
    fabric: 'Raw Silk',
    occasion: 'Heirloom Trousseau',
    color: 'Antique Ochre & Indigo Mineral',
    colorFamily: 'Gold',
    images: [
      '/assets/s4-p1.jpg',
      '/assets/s4-p2.jpg',
      '/assets/s4-p3.jpg'
    ],
    isNewArrival: false,
    isBestSeller: true,
    isKalakaariEdition: true,
    weaveHours: 165,
    origin: 'Srikalahasti & Varanasi Synergy',
    details: [
      'Pure organic mulberry raw silk base',
      '100% natural madder root, indigo, and pomegranate dyes',
      'Antique gold electroplated zari pallu border',
      'Handloom authenticity certificate'
    ],
    blouseDetails: 'Contrasting indigo-toned unstitched silk blouse with matching border motifs.',
    careGuide: 'Dry clean only by heritage conservators. Avoid damp storage.'
  },
  {
    id: 'rg-006',
    name: 'Rani Bagh Champagne Brocade Saree',
    subtitle: 'Vintage Champagne & Rose Gold Katan with Meenakari Florals',
    category: 'sarees',
    secondaryCategories: ['new-arrivals', 'best-sellers', 'women'],
    price: 68500,
    originalPrice: 79000,
    description: 'A romantic sonnet rendered in silk and metallic threads, depicting the Mughal pleasure gardens of Kashmir with soft rose gold and muted sage silk highlights woven into the golden katan base.',
    artisanStory: 'Features delicate Meenakari technique where colored resham threads are inlaid amidst the gold zari lattice.',
    craft: 'Meenakari',
    fabric: 'Banarasi Katan Silk',
    occasion: 'Bridal',
    color: 'Champagne Gold with Subtle Sage & Rose',
    colorFamily: 'Gold',
    images: [
      '/assets/s5-p2.jpg',
      '/assets/s3-sarees.jpg',
      '/assets/women-clean.jpg'
    ],
    isNewArrival: true,
    isBestSeller: true,
    isKalakaariEdition: false,
    weaveHours: 120,
    origin: 'Varanasi Heritage Cluster',
    details: [
      'Certified pure silk woven with gold and rose gold zari',
      'Intricate floral jaal pattern across the 5.5m body',
      'Comfortable, pliable hand-feel without stiffness',
      'Handcrafted silk tassels on pallu border'
    ],
    blouseDetails: 'Contrasting rose-gold brocade silk unstitched blouse material.',
    careGuide: 'Professional dry clean. Wrap in clean white cotton sheets.'
  }
];
