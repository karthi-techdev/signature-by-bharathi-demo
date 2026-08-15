import { CurrencyRate } from '@/types';

export const BRAND = {
  name: 'Signature by Bharathi',
  legalName: 'Signature by Bharathi Haute Couture',
  founders: 'Sangeetha Bharathi & Divya Bharathi',
  tagline: 'Where Tradition Meets Contemporary Luxury',
  subTagline: 'Handcrafted Designer Sarees & Bespoke Bridal Couture',
  description:
    'A luxury boutique ethnic couture house in Chennai, creating heirloom hand-embroidered sarees, bespoke bridal trousseaus, and red-carpet ensembles loved by celebrities and brides across the globe.',
  phoneDisplay: '+91 63793 92017',
  whatsappNumber: '916379392017',
  email: 'concierge@signaturebybharathi.com',
  instagram: 'https://www.instagram.com/signature_by_bharathi',
  instagramHandle: '@signature_by_bharathi',
  location: {
    street: 'Atelier Signature, 4th Cross Avenue, Boat Club Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600028',
    country: 'India',
    mapUrl: 'https://maps.google.com/?q=Chennai+Tamil+Nadu+India',
  },
  openingHours: 'Mon - Sat: 10:30 AM – 7:30 PM IST (By Prior Appointment)',
  worldwideShipping: {
    domestic: 'Express delivery in 3-5 business days across India',
    international: 'Insured worldwide DHL / FedEx shipping in 7-10 business days',
    freeShippingThresholdINR: 25000,
    countries: ['USA', 'UK', 'Canada', 'Singapore', 'Malaysia', 'UAE', 'Australia', 'Europe', 'Sri Lanka'],
  },
};

export const CURRENCY_RATES: Record<string, CurrencyRate> = {
  INR: { code: 'INR', symbol: '₹', rate: 1, name: 'Indian Rupee' },
  USD: { code: 'USD', symbol: '$', rate: 0.012, name: 'US Dollar' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095, name: 'British Pound' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011, name: 'Euro' },
  AED: { code: 'AED', symbol: 'AED ', rate: 0.044, name: 'UAE Dirham' },
  SGD: { code: 'SGD', symbol: 'S$', rate: 0.016, name: 'Singapore Dollar' },
  AUD: { code: 'AUD', symbol: 'A$', rate: 0.018, name: 'Australian Dollar' },
  CAD: { code: 'CAD', symbol: 'C$', rate: 0.0165, name: 'Canadian Dollar' },
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Collections',
    href: '/collections',
    submenu: [
      { label: 'All Saree Collections', href: '/collections', desc: 'Curated luxury catalog' },
      { label: 'Bridal Couture', href: '/collections/bridal-couture', desc: 'Heirloom hand-embroidered wedding drapes' },
      { label: 'Organza Sarees', href: '/collections/organza-sarees', desc: 'Ethereal translucent drapes with Aari work' },
      { label: 'Georgette & Chiffon', href: '/collections/georgette-chiffon', desc: 'Fluid silhouettes with crystal accents' },
      { label: 'Tissue & Silk Blends', href: '/collections/tissue-sarees', desc: 'Gilded metallic luster for receptions' },
      { label: 'Custom Blouses', href: '/collections/custom-blouses', desc: 'Handcrafted bridal backlines and sleeves' },
    ],
  },
  { label: 'Celebrity Closet', href: '/celebrity-closet' },
  { label: 'Bespoke Bridal', href: '/bridal-consultation' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'Our Story', href: '/about' },
  { label: 'Atelier & Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  collections: [
    { label: 'Bridal Couture', href: '/collections/bridal-couture' },
    { label: 'Organza Dreamscape', href: '/collections/organza-sarees' },
    { label: 'Reception & Cocktail', href: '/collections/reception-wear' },
    { label: 'Festive & Occasion', href: '/collections/festive-collection' },
    { label: 'Celebrity Red Carpet', href: '/celebrity-closet' },
    { label: 'Custom Blouse Atelier', href: '/collections/custom-blouses' },
  ],
  services: [
    { label: 'Virtual Bridal Consultation', href: '/bridal-consultation' },
    { label: 'Custom Color & Embroidery', href: '/bridal-consultation' },
    { label: 'Made-to-Measure Blouses', href: '/collections/custom-blouses' },
    { label: 'Worldwide Insured Shipping', href: '/contact#shipping' },
    { label: 'Saree Draping & Styling', href: '/lookbook' },
    { label: 'Private Atelier Appointments', href: '/contact#appointment' },
  ],
  about: [
    { label: 'Founders Sangeetha & Divya', href: '/about' },
    { label: 'Artisan Revival Heritage', href: '/about#artisans' },
    { label: 'Slow Fashion Manifesto', href: '/about#slow-fashion' },
    { label: 'Client Reviews', href: '/#testimonials' },
    { label: 'Press & Media Features', href: '/celebrity-closet' },
    { label: 'Atelier Boat Club Road, Chennai', href: '/contact' },
  ],
};
