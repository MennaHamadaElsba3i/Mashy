export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ApartmentClassification = 'studio' | 'one-bedroom' | 'two-bedroom';
export type AvailabilityStatus = 'available' | 'occupied';

export interface Property {
  id: string;
  slug: string;
  buildingSlug: string;
  buildingName: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  neighborhood: string;
  neighborhoodLabel: LocalizedText;
  classification: ApartmentClassification;
  classificationLabel: LocalizedText;
  availability: AvailabilityStatus;
  statusLabel: LocalizedText;
  verifiedEjar: boolean;
  rooms: number;
  lounges: number;
  bathrooms: number;
  areaSqm: number;
  monthlyPriceSar: number;
  semiAnnualPriceSar?: number;
  annualPriceSar?: number;
  featured: boolean;
  image: string;
  gallery: string[];
  description: LocalizedText;
  highlights: LocalizedText[];
  amenities: LocalizedText[];
  floorInfo: LocalizedText;
}

export interface Building {
  id: string;
  slug: string;
  name: LocalizedText;
  neighborhood: string;
  neighborhoodLabel: LocalizedText;
  location: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  image: string;
  gallery: string[];
  totalUnits: number;
  unitMix: LocalizedText;
  landmarks: LocalizedText[];
  services: LocalizedText[];
  specifications: {
    label: LocalizedText;
    value: LocalizedText;
  }[];
}

export interface NeighborhoodItem {
  slug: string;
  name: LocalizedText;
  zone: LocalizedText;
  reportedCount: number;
  description: LocalizedText;
  image: string;
}

export type ArticleCategory = 'rentals' | 'market' | 'apartments' | 'guides';

export interface ArticleComparisonRow {
  label: LocalizedText;
  colA: LocalizedText;
  colB: LocalizedText;
}

export interface Article {
  id: string;
  slug: string;
  category: ArticleCategory;
  categoryLabel: LocalizedText;
  trending?: boolean;
  date: LocalizedText;
  isoDate: string;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  image: string;
  author: string;
  paragraphs: LocalizedText[];
  comparison?: {
    headers: [LocalizedText, LocalizedText, LocalizedText];
    rows: ArticleComparisonRow[];
  };
  keyTakeaways: LocalizedText[];
}

export interface TestimonialItem {
  id: string;
  initial: string;
  name: LocalizedText;
  city?: LocalizedText;
  quote: LocalizedText;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}
