export enum UserRole {
  USER = 'USER',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN',
}

export enum PropertyType {
  APARTMENT = 'APARTMENT',
  HOUSE = 'HOUSE',
  COMMERCIAL = 'COMMERCIAL',
  LAND = 'LAND',
}

export enum PropertyStatus {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  SOLD = 'SOLD',
  RENTED = 'RENTED',
  INACTIVE = 'INACTIVE',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  properties?: Property[];
  favorites?: Favorite[];
  reviews?: Review[];
  stats?: UserStats;
}

export interface UserStats {
  propertiesCount: number;
  reviewsCount: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  images: string[];
  features: string[];
  yearBuilt?: number;
  parking?: number;
  heating?: string;
  cooling?: string;
  petsAllowed: boolean;
  furnished: boolean;
  createdAt: string;
  updatedAt: string;
  agent: User;
  favorites?: Favorite[];
  reviews?: Review[];
  stats?: PropertyStats;
}

export interface PropertyStats {
  favoritesCount: number;
  reviewsCount: number;
  averageRating?: number;
}

export interface Favorite {
  id: string;
  user: User;
  property: Property;
  createdAt: string;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  user: User;
  property: Property;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  subject: string;
  content: string;
  sender: User;
  receiver: User;
  property?: Property;
  isRead: boolean;
  createdAt: string;
}

export interface AuthPayload {
  token: string;
  user: User;
}

export interface PropertyConnection {
  edges: Property[];
  totalCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  type?: PropertyType;
  bedrooms?: number;
  bathrooms?: number;
  city?: string;
  state?: string;
  features?: string[];
  search?: string;
}

export interface PaginationInput {
  page?: number;
  limit?: number;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface PropertyInput {
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  images?: string[];
  features?: string[];
  yearBuilt?: number;
  parking?: number;
  heating?: string;
  cooling?: string;
  petsAllowed?: boolean;
  furnished?: boolean;
}

export interface MessageInput {
  subject: string;
  content: string;
  receiverId: string;
  propertyId?: string;
}

export interface ReviewInput {
  rating: number;
  comment?: string;
  propertyId: string;
}

export interface AuthContextType {
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}