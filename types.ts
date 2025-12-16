export type Language = 'en' | 'km';

export interface Business {
  id: string;
  name_en: string;
  name_km: string;
  category_en: string;
  category_km: string;
  province_en: string;
  province_km: string;
  address_en: string;
  address_km: string;
  tagline_en: string;
  tagline_km: string;
  description_en: string;
  description_km: string;
  phone?: string;
  telegram?: string;
  facebook?: string;
  website?: string;
  map_url?: string;
  is_verified: boolean;
  is_top: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string; // ISO date string
}

export interface UIStrings {
  searchPlaceholder: string;
  filterCategory: string;
  filterProvince: string;
  filterSort: string;
  sortPopular: string;
  sortNewest: string;
  sortAZ: string;
  openNow: string;
  noResults: string;
  viewDetails: string;
  contact: string;
  location: string;
  about: string;
  hours: string;
  footerMade: string;
  submitBusiness: string;
  reportListing: string;
  verified: string;
  top: string;
  new: string;
  allCategories: string;
  allProvinces: string;
}

export type SortOption = 'popular' | 'newest' | 'az';