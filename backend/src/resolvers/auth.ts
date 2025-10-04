import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt';
import { createError } from '../middleware/errorHandler';
import { AuthPayload, GraphQLContext } from '../types';

const prisma = new PrismaClient();

export const authResolvers = {
  Query: {
    me: async (_: any, __: any, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }
      
      const user = await prisma.user.findUnique({
        where: { id: context.user.id },
        include: {
          properties: true,
          favorites: {
            include: {
              property: true,
            },
          },
          reviews: true,
        },
      });

      return user;
    },
  },

  Mutation: {
    login: async (_: any, { input }: { input: { email: string; password: string } }) => {
      const { email, password } = input;

      // Ищем пользователя по email (без учета регистра)
      const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (!user || !user.password) {
        throw createError('Неверные учетные данные', 401);
      }

      // Проверяем хеш пароля
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        throw createError('Неверные учетные данные', 401);
      }

      // Генерируем токен
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Удаляем пароль из ответа
      const { password: _, ...userWithoutPassword } = user;

      return {
        token,
        user: userWithoutPassword,
      } as AuthPayload;
    },

    register: async (_: any, { input }: { input: any }) => {
      const { email, password, firstName, lastName, phone } = input;

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw createError('User with this email already exists', 400);
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName,
          lastName,
          phone,
        },
      });

      // Generate token
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return {
        token,
        user: userWithoutPassword,
      } as AuthPayload;
    },

    googleAuth: async (_: any, { input }: { input: any }) => {
      const { googleId, email, firstName, lastName, avatar } = input;

      // Check if user exists with Google ID
      let user = await prisma.user.findUnique({
        where: { googleId },
      });

      if (!user) {
        // Check if user exists with email
        user = await prisma.user.findUnique({
          where: { email },
        });

        if (user) {
          // Update existing user with Google ID
          user = await prisma.user.update({
            where: { id: user.id },
            data: { googleId },
          });
        } else {
          // Create new user
          user = await prisma.user.create({
            data: {
              googleId,
              email,
              firstName,
              lastName,
              avatar,
              isVerified: true,
            },
          });
        }
      }

      // Generate token
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return {
        token,
        user: userWithoutPassword,
      } as AuthPayload;
    },

    logout: async (_: any, __: any, context: GraphQLContext) => {
      // In a stateless JWT system, logout is handled on the client side
      // by removing the token. Here we could implement token blacklisting
      // or other server-side logout logic if needed.
      return true;
    },

    updateProfile: async (_: any, { firstName, lastName, phone, avatar }: any, context: GraphQLContext) => {
      if (!context.user) {
        throw createError('Authentication required', 401);
      }

      const updateData: any = {};
      if (firstName !== undefined) updateData.firstName = firstName;
      if (lastName !== undefined) updateData.lastName = lastName;
      if (phone !== undefined) updateData.phone = phone;
      if (avatar !== undefined) updateData.avatar = avatar;

      const user = await prisma.user.update({
        where: { id: context.user.id },
        data: updateData,
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    },
  },

  User: {
    stats: async (user: any) => {
      const [propertiesCount, reviewsCount] = await Promise.all([
        prisma.property.count({ where: { agentId: user.id } }),
        prisma.review.count({ where: { userId: user.id } }),
      ]);

      return {
        propertiesCount,
        reviewsCount,
      };
    },
  },
};