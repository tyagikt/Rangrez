import { Product, Craft, Fabric, Occasion } from '../types';
import { WOMEN_COLORS, WomenColor } from './womenData';

export interface KalakaariSubCategory {
  slug: string;
  label: string;
  img: string;
  band: string;
  focal: string;
  description: string;
}

export interface KalakaariGroup {
  title: string;
  subs: KalakaariSubCategory[];
}

export interface KalakaariProductItem {
  id: string;
  cat: 'kalakaari';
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

export const KALAKAARI_GROUPS: KalakaariGroup[] = [
  {
    title: 'The Collections',
    subs: [
      {
        slug: 'kalamkari-sarees',
        label: 'Kalamkari Sarees',
        img: '/assets/s4-p1.jpg',
        band: '/assets/s2-card-kala.jpg',
        focal: '50% 40%',
        description: 'Hand-drawn kalamkari sarees painted with tamarind pen and dyed in pure madder and indigo.'
      },
      {
        slug: 'kalamkari-dress-sets',
        label: 'Dress Sets',
        img: '/assets/s4-p2.jpg',
        band: '/assets/s4-room.jpg',
        focal: '42% 42%',
        description: 'Kurtas, trousers, and dupattas enriched with intricate mythological and floral hand-painted motifs.'
      },
      {
        slug: 'kalamkari-fabric',
        label: 'Fabric',
        img: '/assets/s4-p3.jpg',
        band: '/assets/s5-printed.jpg',
        focal: '50% 44%',
        description: 'Pure cotton and silk hand-drawn yardage, crafted for bespoke heirloom tailoring.'
      },
      {
        slug: 'kalamkari-dupattas',
        label: 'Dupattas',
        img: '/assets/s5-p4.jpg',
        band: '/assets/s5-p3.jpg',
        focal: '50% 40%',
        description: 'Featherlight cotton mul and silk dupattas featuring drawn borders and hand-rolled hems.'
      }
    ]
  }
];

export const KALAKAARI_PRODUCTS: KalakaariProductItem[] = [
  {
    id: 'mk-101',
    cat: 'kalakaari',
    sub: 'kalamkari-sarees',
    title: 'Kalamkari Silk Saree',
    price: 15800,
    mrp: 19500,
    fabric: 'Silk',
    rating: 4.9,
    reviews: 118,
    desc: 'A hand-drawn kalamkari saree, each panel painted with a pen of bamboo and set with natural dyes over many washes.',
    details: 'Mulberry silk · 5.5m with blouse piece · Hand-drawn Srikalahasti kalamkari · Natural dyes',
    colors: [WOMEN_COLORS.rust, WOMEN_COLORS.ivory, WOMEN_COLORS.indigo],
    images: ['/assets/s4-p1.jpg', '/assets/s4-editorial.jpg', '/assets/s2-card-kala.jpg'],
    sizes: ['Free Size'],
    isNew: true
  },
  {
    id: 'mk-102',
    cat: 'kalakaari',
    sub: 'kalamkari-sarees',
    title: 'Printed Kalamkari Saree',
    price: 9600,
    mrp: 11800,
    fabric: 'Cotton',
    rating: 4.6,
    reviews: 87,
    desc: 'A block-printed kalamkari cotton saree in madder and indigo, light enough for long days and soft from the first wear.',
    details: 'Cotton · 5.5m with blouse piece · Block-printed kalamkari · Natural dyes',
    colors: [WOMEN_COLORS.indigo, WOMEN_COLORS.rust, WOMEN_COLORS.ivory],
    images: ['/assets/s2-card-kala.jpg', '/assets/s4-p1.jpg'],
    sizes: ['Free Size']
  },
  {
    id: 'mk-201',
    cat: 'kalakaari',
    sub: 'kalamkari-dress-sets',
    title: 'Kalamkari Dress Set',
    price: 11400,
    mrp: 14200,
    fabric: 'Cotton',
    rating: 4.7,
    reviews: 66,
    desc: 'A kalamkari kurta with a matching dupatta, the motifs drawn by hand and repeated along the hem.',
    details: 'Cotton · Kurta, trousers and dupatta · Hand-drawn kalamkari',
    colors: [WOMEN_COLORS.rust, WOMEN_COLORS.olive, WOMEN_COLORS.ivory],
    images: ['/assets/s4-p2.jpg', '/assets/s4-p3.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true
  },
  {
    id: 'mk-301',
    cat: 'kalakaari',
    sub: 'kalamkari-fabric',
    title: 'Kalamkari Fabric · 2.5m',
    price: 4800,
    mrp: 5900,
    fabric: 'Cotton',
    rating: 4.5,
    reviews: 24,
    desc: 'Hand-drawn kalamkari yardage, sold by the length, for a piece you will have made to your own measure.',
    details: 'Cotton · 110cm width · Hand-drawn kalamkari · Natural dyes',
    colors: [WOMEN_COLORS.rust, WOMEN_COLORS.indigo],
    images: ['/assets/s4-p3.jpg', '/assets/s5-printed.jpg'],
    sizes: ['2.5m', '5m']
  },
  {
    id: 'mk-401',
    cat: 'kalakaari',
    sub: 'kalamkari-dupattas',
    title: 'Kalamkari Dupatta',
    price: 3600,
    mrp: 4400,
    fabric: 'Cotton',
    rating: 4.6,
    reviews: 45,
    desc: 'A light kalamkari dupatta with a drawn border, finished with a narrow hand-rolled hem.',
    details: 'Cotton mul · 2.4m × 1m · Hand-drawn border',
    colors: [WOMEN_COLORS.ivory, WOMEN_COLORS.rust, WOMEN_COLORS.olive],
    images: ['/assets/s5-p4.jpg', '/assets/s4-p3.jpg'],
    sizes: ['Free Size']
  }
];

export const getKalakaariSubCategoryCount = (slug: string): number => {
  return KALAKAARI_PRODUCTS.filter((p) => p.sub === slug).length;
};

export const toKalakaariFullProduct = (item: KalakaariProductItem): Product => {
  let fabric: Fabric = item.fabric === 'Silk' ? 'Raw Silk' : 'Chanderi';
  let craft: Craft = 'Kadhwa Weave';
  let occasion: Occasion = 'Festive' as any;

  return {
    id: item.id,
    name: item.title,
    subtitle: item.desc,
    category: 'kalakaari',
    secondaryCategories: ['kalakaari', item.sub as any],
    price: item.price,
    originalPrice: item.mrp,
    description: item.desc,
    artisanStory:
      'Rendered entirely by freehand bamboo pen (kalam) with natural fermented dyes extracted from alum, madder root, and indigo.',
    craft,
    fabric,
    occasion,
    color: item.colors[0]?.name || 'Madder Rust & Indigo',
    colorFamily: 'Burgundy',
    images: item.images,
    weaveHours: 160,
    origin: 'Srikalahasti & Machilipatnam Ateliers, Andhra Pradesh',
    details: item.details.split(' · '),
    blouseDetails: item.sizes ? `Sizes: ${item.sizes.join(', ')}` : 'Standard fabric length included',
    careGuide: 'Dry clean only. Air out in indirect shade. Store in unbleached muslin wrap.',
  };
};
