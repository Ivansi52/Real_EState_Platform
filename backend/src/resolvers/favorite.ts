import { PrismaClient } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { GraphQLContext } from '../types';

const prisma = new PrismaClient();

export const favoriteResolvers = {
  Query: {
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
    toggleFavorite: async (_: any, { propertyId }: { propertyId: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if property exists
      const property = await prisma.property.findUnique({
        where: { id: propertyId },
      });

      if (!property) {
        throw createError('Property not found', 404);
      }

      // Check if favorite already exists
      const existingFavorite = await prisma.favorite.findUnique({
        where: {
          userId_propertyId: {
            userId: context.user.id,
            propertyId,
          },
        },
      });

      if (existingFavorite) {
        // Remove favorite
        await prisma.favorite.delete({
          where: { id: existingFavorite.id },
        });
        return null;
      } else {
        // Add favorite
        const favorite = await prisma.favorite.create({
          data: {
            userId: context.user.id,
            propertyId,
          },
          include: {
            user: true,
            property: {
              include: {
                agent: true,
              },
            },
          },
        });

        return favorite;
      }
    },

    removeFavorite: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if favorite exists and belongs to user
      const favorite = await prisma.favorite.findUnique({
        where: { id },
      });

      if (!favorite) {
        throw createError('Favorite not found', 404);
      }

      if (favorite.userId !== context.user.id) {
        throw createError('Insufficient permissions', 403);
      }

      await prisma.favorite.delete({
        where: { id },
      });

      return true;
    },
  },
};