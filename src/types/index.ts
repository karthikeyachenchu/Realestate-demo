// Property Types
export interface Property {
  id: number;
  title: string;
  type: PropertyType;
  price: number;
  location: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parking: number;
  image: string;
  images?: string[];
  featured?: boolean;
  description?: string;
  features?: string[];
  amenities?: Amenity[];
  yearBuilt?: number;
  agent?: Agent;
  status?: PropertyStatus;
  createdAt?: string;
  updatedAt?: string;
}

export type PropertyType = 'House' | 'Apartment' | 'Villa' | 'Condo' | 'Penthouse' | 'Townhouse' | 'Studio';
export type PropertyStatus = 'For Sale' | 'For Rent' | 'Sold' | 'Pending';

// Agent Types
export interface Agent {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
  bio?: string;
  experience?: string;
  propertiesSold?: number;
  rating?: number;
}

// Amenity Types
export interface Amenity {
  icon: string;
  name: string;
}

// Filter Types
export interface PropertyFilters {
  type: string;
  priceRange: string;
  bedrooms: string;
  bathrooms: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  status?: PropertyStatus;
}

// Sort Types
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'size-desc';

// Pagination Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ScheduleTourData {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  propertyId: number;
}

// Testimonial Types
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

// Team Member Types
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  experience: string;
  bio?: string;
}

// Office Types
export interface Office {
  id: number;
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Milestone Types
export interface Milestone {
  year: string;
  title: string;
  description: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Toast Types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

// Theme Types
export type ThemeMode = 'dark' | 'light';

// Compare Types
export interface CompareProperty {
  id: number;
  title: string;
  type: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  location: string;
  image: string;
}
