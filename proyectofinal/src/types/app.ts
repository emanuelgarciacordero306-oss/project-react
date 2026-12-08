export type Language = 'es' | 'en';
export type ColorTheme = 'ocean' | 'forest' | 'sunset';
export type FontSizeOption = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande';
export type FontFamilyOption = 'sans' | 'serif' | 'mono';
export type PageId = 'home' | 'gallery' | 'registry' | 'api' | 'location';

export interface TransportItem {
  id: string;
  routeName: string;
  vehicleType: string;
  schedule: string;
  price: string;
  description: string;
  imageUrl: string;
}

export interface GalleryPhoto {
  id: string;
  titleEs: string;
  titleEn: string;
  specsEs: string;
  specsEn: string;
  imageUrl: string;
}