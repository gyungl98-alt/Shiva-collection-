export type Language = 'en' | 'hi';

export const AUTHORIZED_ADMIN_EMAIL = 'govindprabhakar0@gmail.com';

export type ProductCategory = 'All' | 'Traditional' | 'Party Wear' | 'Casual' | 'Festive' | 'Streetwear' | 'Formal' | 'Deals & Sale';

export interface StoreProduct {
  id: string;
  name: string;
  nameHi?: string;
  description: string;
  descriptionHi?: string;
  imageUrl: string;
  originalPrice: number;
  salePrice: number; // If on sale/offer, salePrice < originalPrice
  isOfferDeal?: boolean; // Placed in the Offer / Clearance Deals section
  isBannerFeatured?: boolean; // Featured in the top hero banner
  category: ProductCategory;
  sizes: string[];
  colors: string[];
  createdAt: string;
}

export interface CommunityStylePost {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  userName: string;
  category: string;
  likesCount: number;
  userLiked?: boolean;
  sharesCount: number;
  createdAt: string; // ISO date string
  expiresAt: string; // ISO date string (30 days from creation)
  isExpired?: boolean;
  status?: 'active' | 'expired';
  archivedAt?: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  taglineHi: string;
  phone: string;
  whatsappNumber: string; // e.g. "919876543210"
  displayWhatsapp: string;
  email: string;
  address: string;
  addressHi: string;
  city: string;
  landmark?: string;
  landmarkHi?: string;
  mapLink: string;
  openingHours: string;
  openingHoursHi: string;
}
