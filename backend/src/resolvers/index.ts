import { gql } from 'apollo-server-express';
import { authResolvers } from './auth';
import { propertyResolvers } from './property';
import { favoriteResolvers } from './favorite';
import { reviewResolvers } from './review';
import { messageResolvers } from './message';
import { adminResolvers } from './admin';

export const typeDefs = gql`
  enum UserRole {
    USER
    AGENT
    ADMIN
  }

  enum PropertyType {
    APARTMENT
    HOUSE
    COMMERCIAL
    LAND
  }

  enum PropertyStatus {
    ACTIVE
    PENDING
    SOLD
    RENTED
    INACTIVE
  }

  type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    phone: String
    avatar: String
    role: UserRole!
    isVerified: Boolean!
    createdAt: String!
    updatedAt: String!
    properties: [Property!]!
    favorites: [Favorite!]!
    reviews: [Review!]!
    stats: UserStats
  }

  type UserStats {
    propertiesCount: Int!
    reviewsCount: Int!
  }

  type Property {
    id: ID!
    title: String!
    description: String!
    price: Float!
    type: PropertyType!
    status: PropertyStatus!
    bedrooms: Int
    bathrooms: Int
    area: Float
    address: String!
    city: String!
    state: String!
    zipCode: String!
    country: String!
    latitude: Float
    longitude: Float
    images: [String!]!
    features: [String!]!
    yearBuilt: Int
    parking: Int
    heating: String
    cooling: String
    petsAllowed: Boolean!
    furnished: Boolean!
    createdAt: String!
    updatedAt: String!
    agent: User!
    favorites: [Favorite!]!
    reviews: [Review!]!
    stats: PropertyStats
  }

  type PropertyStats {
    favoritesCount: Int!
    reviewsCount: Int!
    averageRating: Float
  }

  type Favorite {
    id: ID!
    user: User!
    property: Property!
    createdAt: String!
  }

  type Review {
    id: ID!
    rating: Int!
    comment: String
    user: User!
    property: Property!
    createdAt: String!
    updatedAt: String!
  }

  type Message {
    id: ID!
    subject: String!
    content: String!
    sender: User!
    receiver: User!
    property: Property
    isRead: Boolean!
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type PropertyConnection {
    edges: [Property!]!
    totalCount: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input RegisterInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
    phone: String
  }

  input GoogleAuthInput {
    googleId: String!
    email: String!
    firstName: String!
    lastName: String!
    avatar: String
  }

  input PropertyInput {
    title: String!
    description: String!
    price: Float!
    type: PropertyType!
    bedrooms: Int
    bathrooms: Int
    area: Float
    address: String!
    city: String!
    state: String!
    zipCode: String!
    country: String
    latitude: Float
    longitude: Float
    images: [String!]
    features: [String!]
    yearBuilt: Int
    parking: Int
    heating: String
    cooling: String
    petsAllowed: Boolean
    furnished: Boolean
  }

  input PropertyFilters {
    minPrice: Float
    maxPrice: Float
    type: PropertyType
    bedrooms: Int
    bathrooms: Int
    city: String
    state: String
    features: [String!]
    search: String
  }

  input PaginationInput {
    page: Int
    limit: Int
  }

  input MessageInput {
    subject: String!
    content: String!
    receiverId: String!
    propertyId: String
  }

  input ReviewInput {
    rating: Int!
    comment: String
    propertyId: String!
  }

  type Query {
    me: User
    user(id: ID!): User
    users(pagination: PaginationInput): [User!]!
    
    property(id: ID!): Property
    properties(
      filters: PropertyFilters
      pagination: PaginationInput
    ): PropertyConnection!
    myProperties(pagination: PaginationInput): [Property!]!
    favoriteProperties(pagination: PaginationInput): [Property!]!
    
    reviews(propertyId: ID!, pagination: PaginationInput): [Review!]!
    myReviews(pagination: PaginationInput): [Review!]!
    
    messages(pagination: PaginationInput): [Message!]!
    unreadMessagesCount: Int!
  }

  type Mutation {
    login(input: LoginInput!): AuthPayload!
    register(input: RegisterInput!): AuthPayload!
    googleAuth(input: GoogleAuthInput!): AuthPayload!
    logout: Boolean!
    
    updateProfile(
      firstName: String
      lastName: String
      phone: String
      avatar: String
    ): User!
    
    createProperty(input: PropertyInput!): Property!
    updateProperty(id: ID!, input: PropertyInput!): Property!
    deleteProperty(id: ID!): Boolean!
    
    toggleFavorite(propertyId: ID!): Favorite
    removeFavorite(id: ID!): Boolean!
    
    createReview(input: ReviewInput!): Review!
    updateReview(id: ID!, input: ReviewInput!): Review!
    deleteReview(id: ID!): Boolean!
    
    sendMessage(input: MessageInput!): Message!
    markMessageAsRead(id: ID!): Message!
    deleteMessage(id: ID!): Boolean!
    
    # Admin mutations
    updateUserRole(userId: ID!, role: UserRole!): User!
    updatePropertyStatus(propertyId: ID!, status: PropertyStatus!): Property!
    deleteUser(userId: ID!): Boolean!
  }
`;

export const resolvers = {
  Query: {
    ...authResolvers.Query,
    ...propertyResolvers.Query,
    ...favoriteResolvers.Query,
    ...reviewResolvers.Query,
    ...messageResolvers.Query,
    ...adminResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...propertyResolvers.Mutation,
    ...favoriteResolvers.Mutation,
    ...reviewResolvers.Mutation,
    ...messageResolvers.Mutation,
    ...adminResolvers.Mutation,
  },
  User: {
    ...authResolvers.User,
  },
  Property: {
    ...propertyResolvers.Property,
  },
};