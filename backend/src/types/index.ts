import { User, Property, UserRole, PropertyType, PropertyStatus } from '@prisma/client';

export interface AuthContext {
  user?: User;
  isAuthenticated: boolean;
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

export interface GoogleAuthInput {
  googleId: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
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

export interface PropertyWithAgent extends Property {
  agent: User;
}

export interface PropertyWithStats extends PropertyWithAgent {
  _count: {
    favorites: number;
    reviews: number;
  };
  averageRating?: number;
}

export interface UserWithStats extends User {
  _count: {
    properties: number;
    reviews: number;
  };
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

export interface UploadedFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
  buffer: Buffer;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export interface GraphQLContext extends AuthContext {
  req: Express.Request;
  res: Express.Response;
}

export { User, Property, UserRole, PropertyType, PropertyStatus };