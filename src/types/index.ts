// Core product and sustainability types
export interface EcoTag {
  id: string;
  name: string;
  color: string;
}

export interface EnvironmentalImpact {
  co2Emissions: number; // kg CO2 equivalent
  recyclablePercentage: number; // 0-100
  organicPercentage: number; // 0-100
  waterUsage?: number; // liters
  packaging?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  images?: string[];
  sustainabilityScore: number; // 0-100
  ecoTags: EcoTag[];
  category: string;
  brand: string;
  price: number;
  ingredients?: string[];
  environmentalImpact: EnvironmentalImpact;
  similarProducts?: string[];
}

// Filter and search types
export interface FilterState {
  categories: string[];
  minRating: number;
  maxRating: number;
  brands: string[];
  ecoTags: string[];
}

export interface SortOption {
  value: string;
  label: string;
  direction: 'asc' | 'desc';
}

export interface SearchQuery {
  query: string;
  filters?: FilterState;
  sort?: SortOption;
}

// Form data types
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Recommendation types
export interface RecommendationProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  ecoTags: string[];
  sustainabilityScore: number;
}

export interface RecommendationQuery {
  query: string;
  category?: 'Food' | 'Household' | 'Clothing' | 'Electronics';
  preference?: 'Vegan' | 'Recyclable' | 'Biodegradable' | 'Low Carbon';
}

export interface RecommendationState {
  query: string;
  category: string;
  preference: string;
  showResults: boolean;
  recommendations: RecommendationProduct[];
}