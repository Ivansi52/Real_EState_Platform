import { PrismaClient } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { GraphQLContext, UserRole } from '../types';

const prisma = new PrismaClient();

export const adminResolvers = {
  Query: {
    user: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (context.user.role !== UserRole.ADMIN) {
        throw createError('Admin access required', 403);
      }

      const user = await prisma.user.findUnique({
        where: { id },
        include: {
          properties: true,
          favorites: true,
          reviews: true,
        },
      });

      if (!user) {
        throw createError('User not found', 404);
      }

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    },

    users: async (_: any, { pagination }: { pagination?: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (context.user.role !== UserRole.ADMIN) {
        throw createError('Admin access required', 403);
      }

      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const users = await prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          avatar: true,
          role: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: {
              properties: true,
              reviews: true,
            },
          },
        },
      });

      return users;
    },
  },

  Mutation: {
    updateUserRole: async (_: any, { userId, role }: { userId: string; role: UserRole }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (context.user.role !== UserRole.ADMIN) {
        throw createError('Admin access required', 403);
      }

      // Don't allow changing your own role
      if (userId === context.user.id) {
        throw createError('Cannot change your own role', 400);
      }

      const user = await prisma.user.update({
        where: { id: userId },
        data: { role },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          avatar: true,
          role: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      return user;
    },

    updatePropertyStatus: async (_: any, { propertyId, status }: { propertyId: string; status: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (context.user.role !== UserRole.ADMIN) {
        throw createError('Admin access required', 403);
      }

      const property = await prisma.property.update({
        where: { id: propertyId },
        data: { status },
        include: {
          agent: true,
        },
      });

      return property;
    },

    deleteUser: async (_: any, { userId }: { userId: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      if (context.user.role !== UserRole.ADMIN) {
        throw createError('Admin access required', 403);
      }

      // Don't allow deleting yourself
      if (userId === context.user.id) {
        throw createError('Cannot delete your own account', 400);
      }

      // Check if user exists
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw createError('User not found', 404);
      }

      await prisma.user.delete({
        where: { id: userId },
      });

      return true;
    },
  },
};