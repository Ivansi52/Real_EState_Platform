import request from 'supertest';
import { app } from '../src/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Аутентификация', () => {
  beforeEach(async () => {
    // Очищаем тестовые данные
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /graphql - register', () => {
    const registerMutation = `
      mutation Register($input: RegisterInput!) {
        register(input: $input) {
          token
          user {
            id
            email
            firstName
            lastName
            role
          }
        }
      }
    `;

    it('should register a new user successfully', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        phone: '+1234567890',
      };

      const response = await request(app)
        .post('/graphql')
        .send({
          query: registerMutation,
          variables: { input: userData },
        });

      expect(response.status).toBe(200);
      expect(response.body.data.register.token).toBeDefined();
      expect(response.body.data.register.user.email).toBe(userData.email);
      expect(response.body.data.register.user.role).toBe('USER');
    });

    it('should not register user with existing email', async () => {
      // First registration
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
      };

      await request(app)
        .post('/graphql')
        .send({
          query: registerMutation,
          variables: { input: userData },
        });

      // Second registration with same email
      const response = await request(app)
        .post('/graphql')
        .send({
          query: registerMutation,
          variables: { input: userData },
        });

      expect(response.status).toBe(200);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toContain('already exists');
    });
  });

  describe('POST /graphql - login', () => {
    const loginMutation = `
      mutation Login($input: LoginInput!) {
        login(input: $input) {
          token
          user {
            id
            email
            firstName
            lastName
            role
          }
        }
      }
    `;

    beforeEach(async () => {
      // Create a test user
      await prisma.user.create({
        data: {
          email: 'test@example.com',
          password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBdC4t7L5H8K2W', // 'password123'
          firstName: 'John',
          lastName: 'Doe',
        },
      });
    });

    it('should login with valid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const response = await request(app)
        .post('/graphql')
        .send({
          query: loginMutation,
          variables: { input: loginData },
        });

      expect(response.status).toBe(200);
      expect(response.body.data.login.token).toBeDefined();
      expect(response.body.data.login.user.email).toBe(loginData.email);
    });

    it('should not login with invalid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      const response = await request(app)
        .post('/graphql')
        .send({
          query: loginMutation,
          variables: { input: loginData },
        });

      expect(response.status).toBe(200);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toContain('Invalid credentials');
    });
  });
});