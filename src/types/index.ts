export type CurrencyCode = 'INR' | 'USD' | 'GBP' | 'EUR' | 'AED' | 'SGD' | 'AUD' | 'CAD';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier relative to INR
  name: string;
}

export type SareeFabric =
  | 'Organza'
  | 'Georgette'
  | 'Tissue'
  | 'Pure Chiffon'
  | 'Raw Silk'
  | 'Kanchipuram Silk Blend'
  | 'Chanderi';

export type CraftType =
  | 'Aari Hand Embroidery'
  | 'Zardozi Work'
  | 'Pitta Work'
  | 'Cutwork Borders'
  | 'Crystal & Sequin Detailing'
  | 'Handpainted Kalamkari'
  | 'Scalloped Resham Work';

export type OccasionType =
  | 'Bridal Couture'
  | 'Reception Wear'
  | 'Sangeet & Cocktail'
  | 'Festive & Puja'
  | 'Celebrity Red Carpet'
  | 'Pre-Wedding Shoot'
  | 'Destination Wedding';

export interface ProductImage {
  url: string;
  alt: string;
  isHero?: boolean;
}

export interface CustomBlouseOption {
  neckline: string[];
  sleeveStyle: string[];
  backDesign: string[];
  padding: boolean;
  tassels: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  priceINR: number;
  originalPriceINR?: number;
  category: 'bridal-couture' | 'designer-sarees' | 'reception-wear' | 'festive-collection' | 'celebrity-styles' | 'custom-blouses';
  categoryLabel: string;
  fabric: SareeFabric;
  crafts: CraftType[];
  occasions: OccasionType[];
  colorName: string;
  colorHex: string;
  colorFamily: 'Gold/Champagne' | 'Blush/Pink' | 'Sage/Green' | 'Emerald' | 'Ruby/Red' | 'Navy/Blue' | 'Ivory/Pastel' | 'Lavender/Purple';
  images: ProductImage[];
  featured: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isCelebrityFavorite?: boolean;
  celebrityWornBy?: string;
  description: string;
  story: string;
  craftDetails: {
    artisanHours: number;
    embroideryStyle: string;
    borderStyle: string;
    blouseFabric: string;
    fallAndPico: string;
  };
  customizationAvailable: boolean;
  readyToShip: boolean;
  dispatchTime: string;
  sku: string;
}

export interface CollectionCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  coverImage: string;
  itemCount: number;
  highlights: string[];
}

export interface CelebrityLook {
  id: string;
  celebrityName: string;
  role: string; // e.g. "Actress & Model"
  event: string; // e.g. "Award Night / Movie Audio Launch"
  outfitName: string;
  outfitFabric: string;
  productId?: string;
  quote?: string;
  image: string;
  photographerCredit?: string;
  styledBy: string;
  tag: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  occasion: string;
  weddingLocation?: string;
  outfitWorn: string;
  rating: number;
  review: string;
  image: string;
  date: string;
  verifiedBride: boolean;
}

export interface CraftStory {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  heritageRegion: string;
  iconName: string;
  heroImage: string;
  artisanDetail: string;
  hoursRequired: string;
  signatureFeature: string;
}

export interface BridalConsultationForm {
  fullName: string;
  phone: string;
  email: string;
  weddingDate: string;
  cityCountry: string;
  occasion: string;
  preferredFabric: string;
  preferredColor: string;
  budgetRange: string;
  consultationType: 'Virtual Zoom/WhatsApp' | 'In-Studio Chennai';
  customNotes: string;
}
