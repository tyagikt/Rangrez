export type Category = 'sarees' | 'women' | 'kalakaari' | 'new-arrivals' | 'best-sellers';

export type Fabric = 
  | 'Banarasi Katan Silk'
  | 'Raw Silk'
  | 'Tissue Organza'
  | 'Chanderi'
  | 'Heritage Velvet'
  | 'Pure Georgette'
  | 'Tussar Silk';

export type Craft = 
  | 'Zardozi & Dabka'
  | 'Gota Patti'
  | 'Parsi Gara'
  | 'Kadhwa Weave'
  | 'Meenakari'
  | 'Chikankari Handwork'
  | 'Aari Embroidery';

export type Occasion = 'Bridal' | 'Royal Wedding' | 'Sangeet & Festive' | 'Cocktail Soiree' | 'Heirloom Trousseau';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Category;
  secondaryCategories?: Category[];
  price: number;
  originalPrice?: number;
  description: string;
  artisanStory: string;
  craft: Craft;
  fabric: Fabric;
  occasion: Occasion;
  color: string;
  colorFamily: 'Gold' | 'Emerald' | 'Burgundy' | 'Ivory' | 'Royal Navy' | 'Plum';
  images: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isKalakaariEdition?: boolean;
  weaveHours: number;
  origin: string;
  details: string[];
  blouseDetails: string;
  careGuide: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedBlouseStyle?: 'Unstitched Fabric' | 'Classic Sleeveless' | 'Royal Elbow Sleeve' | 'Bespoke Custom Stitching';
  blouseSize?: string;
  giftWrap?: boolean;
}

export interface FilterState {
  category: string;
  fabrics: Fabric[];
  crafts: Craft[];
  occasions: Occasion[];
  colorFamilies: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'weave-time';
  searchQuery: string;
}

export interface UserOrder {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'In Weaver Workshop' | 'Quality & Gold Hallmarking' | 'Shipped via Royal Courier' | 'Delivered';
  trackingNumber: string;
}

export const FORMAT_INR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

