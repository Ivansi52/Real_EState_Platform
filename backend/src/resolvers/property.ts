import { PrismaClient } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { validatePropertyInput } from '../utils/validation';
import { GraphQLContext, UserRole } from '../types';

const prisma = new PrismaClient();

export const propertyResolvers = {
  Query: {
    property: async (_: any, { id }: { id: string }) => {
      const property = await prisma.property.findUnique({
        where: { id },
        include: {
          agent: true,
          favorites: {
            include: {
              user: true,
            },
          },
          reviews: {
            include: {
              user: true,
            },
          },
        },
      });

      if (!property) {
        throw createError('Property not found', 404);
      }

      return property;
    },

    properties: async (
      _: any,
      { filters, pagination }: { filters?: any; pagination?: any },
      context: GraphQLContext
    ) => {
      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      // Build where clause
      const where: any = {
        status: 'ACTIVE',
      };

      if (filters) {
        if (filters.minPrice) {
          where.price = { ...where.price, gte: filters.minPrice };
        }
        if (filters.maxPrice) {
          where.price = { ...where.price, lte: filters.maxPrice };
        }
        if (filters.type) {
          where.type = filters.type;
        }
        if (filters.bedrooms) {
          where.bedrooms = filters.bedrooms;
        }
        if (filters.bathrooms) {
          where.bathrooms = filters.bathrooms;
        }
        if (filters.city) {
          where.city = { contains: filters.city, mode: 'insensitive' };
        }
        if (filters.state) {
          where.state = { contains: filters.state, mode: 'insensitive' };
        }
        if (filters.features && filters.features.length > 0) {
          where.features = { hasSome: filters.features };
        }
        if (filters.search) {
          where.OR = [
            { title: { contains: filters.search, mode: 'insensitive' } },
            { description: { contains: filters.search, mode: 'insensitive' } },
            { address: { contains: filters.search, mode: 'insensitive' } },
            { city: { contains: filters.search, mode: 'insensitive' } },
          ];
        }
      }

      const [properties, totalCount] = await Promise.all([
        prisma.property.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
          include: {
            agent: true,
            favorites: context.user
              ? {
                  where: { userId: context.user.id },
                }
              : false,
            reviews: true,
          },
        }),
        prisma.property.count({ where }),
      ]);

      const hasNextPage = skip + limit < totalCount;
      const hasPreviousPage = page > 1;

      return {
        edges: properties,
        totalCount,
        hasNextPage,
        hasPreviousPage,
      };
    },

    myProperties: async (_: any, { pagination }: { pagination?: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (![UserRole.AGENT, UserRole.ADMIN].includes(context.user.role)) {
        throw createError('Insufficient permissions', 403);
      }

      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const properties = await prisma.property.findMany({
        where: { agentId: context.user.id },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          agent: true,
          favorites: true,
          reviews: true,
        },
      });

      return properties;
    },

    favoriteProperties: async (_: any, { pagination }: { pagination?: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const favorites = await prisma.favorite.findMany({
        where: { userId: context.user.id },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          property: {
            include: {
              agent: true,
              reviews: true,
            },
          },
        },
      });

      return favorites.map((favorite) => favorite.property);
    },
  },

  Mutation: {
    createProperty: async (_: any, { input }: { input: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (![UserRole.AGENT, UserRole.ADMIN].includes(context.user.role)) {
        throw createError('Only agents and admins can create properties', 403);
      }

      // Validate input
      const validationErrors = validatePropertyInput(input);
      if (validationErrors.length > 0) {
        throw createError(`Validation errors: ${validationErrors.join(', ')}`, 400);
      }

      const property = await prisma.property.create({
        data: {
          ...input,
          agentId: context.user.id,
        },
        include: {
          agent: true,
        },
      });

      return property;
    },

    updateProperty: async (_: any, { id, input }: { id: string; input: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if property exists and user has permission to update
      const existingProperty = await prisma.property.findUnique({
        where: { id },
      });

      if (!existingProperty) {
        throw createError('Property not found', 404);
      }

      if (existingProperty.agentId !== context.user.id && context.user.role !== UserRole.ADMIN) {
        throw createError('Insufficient permissions', 403);
      }

      // Validate input
      const validationErrors = validatePropertyInput(input);
      if (validationErrors.length > 0) {
        throw createError(`Validation errors: ${validationErrors.join(', ')}`, 400);
      }

      const property = await prisma.property.update({
        where: { id },
        data: input,
        include: {
          agent: true,
        },
      });

      return property;
    },

    deleteProperty: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if property exists and user has permission to delete
      const existingProperty = await prisma.property.findUnique({
        where: { id },
      });

      if (!existingProperty) {
        throw createError('Property not found', 404);
      }

      if (existingProperty.agentId !== context.user.id && context.user.role !== UserRole.ADMIN) {
        throw createError('Insufficient permissions', 403);
      }

      await prisma.property.delete({
        where: { id },
      });

      return true;
    },
  },

  Property: {
    stats: async (property: any) => {
      const [favoritesCount, reviews, averageRating] = await Promise.all([
        prisma.favorite.count({ where: { propertyId: property.id } }),
        prisma.review.findMany({ where: { propertyId: property.id } }),
        prisma.review.aggregate({
          where: { propertyId: property.id },
          _avg: { rating: true },
        }),
      ]);

      return {
        favoritesCount,
        reviewsCount: reviews.length,
        averageRating: averageRating._avg.rating || 0,
      };
    },
  },
};