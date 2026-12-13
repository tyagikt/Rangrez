import { Product, Craft, Fabric, Occasion } from '../types';

export interface WomenSubCategory {
  slug: string;
  label: string;
  group: 'Ethnic' | 'Western';
  img: string;
  band: string;
  focal: string;
  description: string;
}

export interface WomenGroup {
  title: 'Ethnic' | 'Western';
  subs: WomenSubCategory[];
}

export interface WomenColor {
  name: string;
  hex: string;
}

export interface WomenProductItem {
  id: string;
  cat: 'women';
  sub: string;
  title: string;
  price: number;
  mrp: number;
  fabric: string;
  rating: number;
  reviews: number;
  desc: string;
  details: string;
  colors: WomenColor[];
  images: string[];
  sizes?: string[];
  isNew?: boolean;
}

export const WOMEN_COLORS: Record<string, WomenColor> = {
  olive: { name: 'Olive Green', hex: '#4A5A3A' },
  forest: { name: 'Deep Forest', hex: '#1F3323' },
  ivory: { name: 'Warm Ivory', hex: '#EFE3CC' },
  champagne: { name: 'Champagne', hex: '#D9C39B' },
  maroon: { name: 'Maroon', hex: '#6E2532' },
  rust: { name: 'Rust', hex: '#A8552F' },
  indigo: { name: 'Indigo', hex: '#2E3A5C' },
  gold: { name: 'Antique Gold', hex: '#B89A62' },
  walnut: { name: 'Rich Walnut', hex: '#3B3025' },
  rose: { name: 'Dusty Rose', hex: '#C08B84' },
};

export const WOMEN_GROUPS: WomenGroup[] = [
  {
    title: 'Ethnic',
    subs: [
      {
        slug: 'sarees',
        label: 'Sarees',
        group: 'Ethnic',
        img: '/assets/s3-sarees.jpg',
        band: '/assets/s2-card-women.jpg',
        focal: '50% 32%',
        description: 'A graceful drape woven on featherlight bodies with intricate motifs and fine zari borders.'
      },
      {
        slug: 'kurta-sets',
        label: 'Kurta Sets',
        group: 'Ethnic',
        img: '/assets/s3-kurta.jpg',
        band: '/assets/s5-kurta.jpg',
        focal: '50% 38%',
        description: 'Handcrafted ensembles featuring delicate needlework, matching bottoms, and featherweight dupattas.'
      },
      {
        slug: 'anarkali',
        label: 'Anarkali',
        group: 'Ethnic',
        img: '/assets/s5-p1.jpg',
        band: '/assets/s3-bg.jpg',
        focal: '52% 34%',
        description: 'Floor-length silhouettes with architectural flares and royal heritage embroidery.'
      },
      {
        slug: 'lehengas',
        label: 'Lehengas',
        group: 'Ethnic',
        img: '/assets/s4-p2.jpg',
        band: '/assets/s5-room.jpg',
        focal: '48% 40%',
        description: 'Opulent occasion silhouettes embellished with real zardozi, gota patti, and antique metal work.'
      },
      {
        slug: 'co-ord-sets',
        label: 'Co-ord Sets',
        group: 'Ethnic',
        img: '/assets/s4-p3.jpg',
        band: '/assets/s5-p3.jpg',
        focal: '50% 40%',
        description: 'Contemporary two-piece sets blending breathable natural textiles with artisanal block prints.'
      },
      {
        slug: 'dresses',
        label: 'Dresses',
        group: 'Ethnic',
        img: '/assets/s3-dresses.jpg',
        band: '/assets/s2-room.jpg',
        focal: '54% 42%',
        description: 'Handwoven dresses tailored with ease, deep pockets, and artisanal drape.'
      }
    ]
  },
  {
    title: 'Western',
    subs: [
      {
        slug: 'tops',
        label: 'Tops',
        group: 'Western',
        img: '/assets/s5-p4.jpg',
        band: '/assets/s5-printed.jpg',
        focal: '50% 40%',
        description: 'Understated cotton shirts and blousons featuring hand-embroidered yokes and subtle tailoring.'
      },
      {
        slug: 'trousers',
        label: 'Trousers',
        group: 'Western',
        img: '/assets/s4-p1.jpg',
        band: '/assets/s5-p2.jpg',
        focal: '50% 42%',
        description: 'High-waisted pure linen and silk trousers designed with fluid wide legs and crisp pleating.'
      }
    ]
  }
];

export const WOMEN_PRODUCTS: WomenProductItem[] = [
  // Sarees
  {
    id: 'ms-101',
    cat: 'women',
    sub: 'sarees',
    title: 'Chanderi Silk Saree',
    price: 12500,
    mrp: 15600,
    fabric: 'Chanderi',
    rating: 4.6,
    reviews: 84,
    desc: 'A graceful Chanderi silk saree with intricate traditional motifs, woven on a feather-light body that drapes without weight. Finished with a fine zari border.',
    details: 'Chanderi silk · 5.5m with an unstitched 0.8m blouse piece · Handloom woven in Madhya Pradesh · Zari border',
    colors: [WOMEN_COLORS.olive, WOMEN_COLORS.champagne, WOMEN_COLORS.maroon],
    images: ['/assets/s3-sarees.jpg', '/assets/s4-p1.jpg', '/assets/s5-p1.jpg'],
    sizes: ['Free Size'],
    isNew: true
  },
  {
    id: 'ms-102',
    cat: 'women',
    sub: 'sarees',
    title: 'Kanchi Border Saree',
    price: 14800,
    mrp: 18500,
    fabric: 'Silk',
    rating: 4.8,
    reviews: 132,
    desc: 'A Kanchipuram-inspired silk saree with a contrast temple border, the pallu carrying a broad band of antique zari.',
    details: 'Pure mulberry silk · 6.3m with blouse piece · Contrast temple border · Handwoven',
    colors: [WOMEN_COLORS.maroon, WOMEN_COLORS.forest, WOMEN_COLORS.gold],
    images: ['/assets/s4-p1.jpg', '/assets/s3-sarees.jpg', '/assets/s4-editorial.jpg'],
    sizes: ['Free Size']
  },
  {
    id: 'ms-103',
    cat: 'women',
    sub: 'sarees',
    title: 'Handloom Cotton Saree',
    price: 9800,
    mrp: 11500,
    fabric: 'Cotton',
    rating: 4.5,
    reviews: 61,
    desc: 'An everyday handloom cotton saree with a soft, breathable fall and a quiet striped border — made for long days worn easily.',
    details: 'Handloom cotton · 5.5m with blouse piece · Natural dyes · Woven in Andhra Pradesh',
    colors: [WOMEN_COLORS.ivory, WOMEN_COLORS.rust, WOMEN_COLORS.indigo],
    images: ['/assets/s5-p1.jpg', '/assets/s3-sarees.jpg'],
    sizes: ['Free Size']
  },
  {
    id: 'ms-104',
    cat: 'women',
    sub: 'sarees',
    title: 'Silk Blend Saree',
    price: 16200,
    mrp: 19900,
    fabric: 'Silk',
    rating: 4.7,
    reviews: 98,
    desc: 'A silk-blend saree with a subtle sheen and a deep woven border, cut for occasion wear that still moves easily.',
    details: 'Silk blend · 5.5m with blouse piece · Woven border · Dry clean only',
    colors: [WOMEN_COLORS.forest, WOMEN_COLORS.walnut, WOMEN_COLORS.rose],
    images: ['/assets/s4-editorial.jpg', '/assets/s4-p2.jpg'],
    sizes: ['Free Size']
  },

  // Kurta Sets
  {
    id: 'ms-201',
    cat: 'women',
    sub: 'kurta-sets',
    title: 'Chikankari Kurta Set',
    price: 8900,
    mrp: 11200,
    fabric: 'Cotton',
    rating: 4.7,
    reviews: 145,
    desc: 'Hand-embroidered chikankari on soft cotton, cut as a straight kurta with matching palazzo and a fine mul dupatta.',
    details: 'Cotton mul · Kurta, palazzo and dupatta · Hand chikankari from Lucknow',
    colors: [WOMEN_COLORS.ivory, WOMEN_COLORS.rose, WOMEN_COLORS.olive],
    images: ['/assets/s3-kurta.jpg', '/assets/s5-p4.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true
  },
  {
    id: 'ms-202',
    cat: 'women',
    sub: 'kurta-sets',
    title: 'Printed Cotton Kurta Set',
    price: 6400,
    mrp: 7800,
    fabric: 'Cotton',
    rating: 4.4,
    reviews: 52,
    desc: 'A block-printed cotton set for the working week — an easy A-line kurta, straight trousers and a light cotton dupatta.',
    details: 'Block-printed cotton · Kurta, trousers and dupatta · Machine wash cold',
    colors: [WOMEN_COLORS.indigo, WOMEN_COLORS.rust, WOMEN_COLORS.ivory],
    images: ['/assets/s5-p4.jpg', '/assets/s3-kurta.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  },

  // Anarkali
  {
    id: 'ms-301',
    cat: 'women',
    sub: 'anarkali',
    title: 'Silk Anarkali Set',
    price: 18400,
    mrp: 22800,
    fabric: 'Silk',
    rating: 4.8,
    reviews: 76,
    desc: 'A floor-length silk anarkali with a fitted bodice and a full, unbroken flare, paired with churidar and an embroidered dupatta.',
    details: 'Silk · Anarkali, churidar and dupatta · Hand-finished embroidery',
    colors: [WOMEN_COLORS.forest, WOMEN_COLORS.maroon, WOMEN_COLORS.gold],
    images: ['/assets/s5-p1.jpg', '/assets/s4-editorial.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true
  },

  // Lehengas
  {
    id: 'ms-401',
    cat: 'women',
    sub: 'lehengas',
    title: 'Occasion Lehenga Set',
    price: 32500,
    mrp: 41000,
    fabric: 'Silk',
    rating: 4.9,
    reviews: 41,
    desc: 'A celebration lehenga with a hand-worked border, a structured blouse and a sheer dupatta finished with a scalloped edge.',
    details: 'Raw silk · Lehenga, blouse and dupatta · Hand embroidery · Made to order in 3 weeks',
    colors: [WOMEN_COLORS.maroon, WOMEN_COLORS.forest, WOMEN_COLORS.champagne],
    images: ['/assets/s4-p2.jpg', '/assets/s5-p1.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },

  // Co-ord Sets
  {
    id: 'ms-501',
    cat: 'women',
    sub: 'co-ord-sets',
    title: 'Printed Co-ord Set',
    price: 7600,
    mrp: 9200,
    fabric: 'Cotton',
    rating: 4.5,
    reviews: 63,
    desc: 'A relaxed co-ord in printed cotton — a boxy shirt and wide trousers that read as one piece or two.',
    details: 'Printed cotton · Shirt and trousers · Machine wash cold',
    colors: [WOMEN_COLORS.ivory, WOMEN_COLORS.olive, WOMEN_COLORS.rose],
    images: ['/assets/s4-p3.jpg', '/assets/s5-p4.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },

  // Dresses
  {
    id: 'ms-601',
    cat: 'women',
    sub: 'dresses',
    title: 'Handwoven Dress',
    price: 8200,
    mrp: 9900,
    fabric: 'Cotton',
    rating: 4.4,
    reviews: 38,
    desc: 'A handwoven cotton dress with a gathered waist and deep pockets, cut long enough to wear alone or layered.',
    details: 'Handwoven cotton · Side pockets · Concealed zip',
    colors: [WOMEN_COLORS.indigo, WOMEN_COLORS.ivory, WOMEN_COLORS.rust],
    images: ['/assets/s3-dresses.jpg', '/assets/s4-p3.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },

  // Tops
  {
    id: 'ms-701',
    cat: 'women',
    sub: 'tops',
    title: 'Embroidered Cotton Top',
    price: 3800,
    mrp: 4600,
    fabric: 'Cotton',
    rating: 4.3,
    reviews: 29,
    desc: 'A quiet cotton top with a hand-embroidered yoke and a straight, easy body.',
    details: 'Cotton · Hand-embroidered yoke · Machine wash cold',
    colors: [WOMEN_COLORS.ivory, WOMEN_COLORS.olive],
    images: ['/assets/s5-p4.jpg', '/assets/s5-printed.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },

  // Trousers
  {
    id: 'ms-702',
    cat: 'women',
    sub: 'trousers',
    title: 'Wide Leg Trousers',
    price: 4200,
    mrp: 5100,
    fabric: 'Linen',
    rating: 4.5,
    reviews: 34,
    desc: 'High-waisted linen trousers with a wide, fluid leg and a clean tailored finish.',
    details: 'Linen · High waist · Side pockets',
    colors: [WOMEN_COLORS.walnut, WOMEN_COLORS.ivory, WOMEN_COLORS.forest],
    images: ['/assets/s4-p1.jpg', '/assets/s5-p2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  }
];

export const getSubCategoryCount = (slug: string): number => {
  return WOMEN_PRODUCTS.filter((p) => p.sub === slug).length;
};

export const toFullProduct = (item: WomenProductItem): Product => {
  let craft: Craft = 'Chikankari Handwork';
  if (item.sub === 'sarees') craft = 'Kadhwa Weave';
  else if (item.sub === 'lehengas') craft = 'Zardozi & Dabka';
  else if (item.sub === 'co-ord-sets') craft = 'Aari Embroidery';

  let fabric: Fabric = 'Chanderi';
  if (item.fabric.toLowerCase().includes('silk')) fabric = 'Raw Silk';
  else if (item.fabric.toLowerCase().includes('velvet')) fabric = 'Heritage Velvet';
  else if (item.fabric.toLowerCase().includes('organza')) fabric = 'Tissue Organza';

  let occasion: Occasion = 'Festive' as any;
  if (item.sub === 'lehengas') occasion = 'Royal Wedding';
  else if (item.sub === 'sarees') occasion = 'Heirloom Trousseau';
  else occasion = 'Cocktail Soiree';

  return {
    id: item.id,
    name: item.title,
    subtitle: item.desc,
    category: 'women',
    secondaryCategories: [item.sub as any, 'women'],
    price: item.price,
    originalPrice: item.mrp,
    description: item.desc,
    artisanStory: `Hand-finished by our master artisans with authentic ${item.fabric} weaving and heritage needlework.`,
    craft,
    fabric,
    occasion,
    color: item.colors[0]?.name || 'Natural',
    colorFamily: 'Gold',
    images: item.images,
    weaveHours: item.sub === 'lehengas' ? 220 : item.sub === 'sarees' ? 140 : 80,
    origin: 'Madhya Pradesh & Varanasi ateliers',
    details: item.details.split(' · '),
    blouseDetails: item.sizes ? `Sizes: ${item.sizes.join(', ')}` : 'Standard drape with unstitched matching blouse piece',
    careGuide: 'Dry clean only. Store folded in a muslin wrap, away from direct sunlight. Press on reverse with warm iron.',
  };
};
