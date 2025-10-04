import { PrismaClient } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { GraphQLContext } from '../types';

const prisma = new PrismaClient();

export const reviewResolvers = {
  Query: {
    reviews: async (_: any, { propertyId, pagination }: { propertyId: string; pagination?: any }) => {
      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const reviews = await prisma.review.findMany({
        where: { propertyId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: true,
          property: true,
        },
      });

      return reviews;
    },

    myReviews: async (_: any, { pagination }: { pagination?: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const reviews = await prisma.review.findMany({
        where: { userId: context.user.id },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: true,
          property: true,
        },
      });

      return reviews;
    },
  },

  Mutation: {
    createReview: async (_: any, { input }: { input: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const { rating, comment, propertyId } = input;

      // Validate rating
      if (rating < 1 || rating > 5) {
        throw createError('Rating must be between 1 and 5', 400);
      }

      // Check if property exists
      const property = await prisma.property.findUnique({
        where: { id: propertyId },
      });

      if (!property) {
        throw createError('Property not found', 404);
      }

      // Check if user already reviewed this property
      const existingReview = await prisma.review.findUnique({
        where: {
          userId_propertyId: {
            userId: context.user.id,
            propertyId,
          },
        },
      });

      if (existingReview) {
        throw createError('You have already reviewed this property', 400);
      }

      const review = await prisma.review.create({
        data: {
          rating,
          comment,
          userId: context.user.id,
          propertyId,
        },
        include: {
          user: true,
          property: true,
        },
      });

      return review;
    },

    updateReview: async (_: any, { id, input }: { id: string; input: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const { rating, comment } = input;

      // Validate rating
      if (rating && (rating < 1 || rating > 5)) {
        throw createError('Rating must be between 1 and 5', 400);
      }

      // Check if review exists and belongs to user
      const existingReview = await prisma.review.findUnique({
        where: { id },
      });

      if (!existingReview) {
        throw createError('Review not found', 404);
      }

      if (existingReview.userId !== context.user.id) {
        throw createError('Insufficient permissions', 403);
      }

      const updateData: any = {};
      if (rating !== undefined) updateData.rating = rating;
      if (comment !== undefined) updateData.comment = comment;

      const review = await prisma.review.update({
        where: { id },
        data: updateData,
        include: {
          user: true,
          property: true,
        },
      });

      return review;
    },

    deleteReview: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if review exists and belongs to user
      const existingReview = await prisma.review.findUnique({
        where: { id },
      });

      if (!existingReview) {
        throw createError('Review not found', 404);
      }

      if (existingReview.userId !== context.user.id) {
        throw createError('Insufficient permissions', 403);
      }

      await prisma.review.delete({
        where: { id },
      });

      return true;
    },
  },
};