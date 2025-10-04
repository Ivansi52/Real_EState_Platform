import { PrismaClient } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { GraphQLContext } from '../types';

const prisma = new PrismaClient();

export const messageResolvers = {
  Query: {
    messages: async (_: any, { pagination }: { pagination?: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const messages = await prisma.message.findMany({
        where: {
          OR: [
            { senderId: context.user.id },
            { receiverId: context.user.id },
          ],
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          sender: true,
          receiver: true,
          property: true,
        },
      });

      return messages;
    },

    unreadMessagesCount: async (_: any, __: any, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const count = await prisma.message.count({
        where: {
          receiverId: context.user.id,
          isRead: false,
        },
      });

      return count;
    },
  },

  Mutation: {
    sendMessage: async (_: any, { input }: { input: any }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const { subject, content, receiverId, propertyId } = input;

      // Check if receiver exists
      const receiver = await prisma.user.findUnique({
        where: { id: receiverId },
      });

      if (!receiver) {
        throw createError('Receiver not found', 404);
      }

      // Check if property exists (if provided)
      if (propertyId) {
        const property = await prisma.property.findUnique({
          where: { id: propertyId },
        });

        if (!property) {
          throw createError('Property not found', 404);
        }
      }

      // Don't allow sending message to yourself
      if (receiverId === context.user.id) {
        throw createError('Cannot send message to yourself', 400);
      }

      const message = await prisma.message.create({
        data: {
          subject,
          content,
          senderId: context.user.id,
          receiverId,
          propertyId,
        },
        include: {
          sender: true,
          receiver: true,
          property: true,
        },
      });

      return message;
    },

    markMessageAsRead: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if message exists and belongs to user
      const existingMessage = await prisma.message.findUnique({
        where: { id },
      });

      if (!existingMessage) {
        throw createError('Message not found', 404);
      }

      if (existingMessage.receiverId !== context.user.id) {
        throw createError('Insufficient permissions', 403);
      }

      const message = await prisma.message.update({
        where: { id },
        data: { isRead: true },
        include: {
          sender: true,
          receiver: true,
          property: true,
        },
      });

      return message;
    },

    deleteMessage: async (_: any, { id }: { id: string }, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      // Check if message exists and belongs to user
      const existingMessage = await prisma.message.findUnique({
        where: { id },
      });

      if (!existingMessage) {
        throw createError('Message not found', 404);
      }

      if (existingMessage.senderId !== context.user.id && existingMessage.receiverId !== context.user.id) {
        throw createError('Insufficient permissions', 403);
      }

      await prisma.message.delete({
        where: { id },
      });

      return true;
    },
  },
};