import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { verifyToken, extractTokenFromHeader } from './utils/jwt';
import { typeDefs, resolvers } from './resolvers';
import { GraphQLContext } from './types';
import { errorHandler, notFound } from './middleware/errorHandler';

// Загружаем переменные окружения
dotenv.config();

// Инициализируем Prisma клиент для работы с базой данных
const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware безопасности
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// Middleware для парсинга тела запроса
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Создание GraphQL контекста
const createContext = async ({ req }: { req: express.Request }): Promise<GraphQLContext> => {
  let user: any;
  
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (token) {
      const payload = verifyToken(token);
      user = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isVerified: true,
        },
      }) as User;
    }
  } catch (error) {
    // Токен недействителен, пользователь остается undefined
  }

  return {
    user,
    isAuthenticated: !!user,
    req,
    res: {} as express.Response, // This will be set by Apollo Server
  };
};

// Создаем Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: createContext,
  introspection: process.env.NODE_ENV !== 'production',
  playground: process.env.NODE_ENV !== 'production',
  formatError: (error) => {
    console.error('Ошибка GraphQL:', error);
    return {
      message: error.message,
      code: error.extensions?.code,
      path: error.path,
    };
  },
});

// Endpoint для проверки состояния сервера
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Запуск сервера
async function startServer() {
  try {
    await server.start();
    server.applyMiddleware({ app, path: '/graphql' });

    app.use(notFound);
    app.use(errorHandler);

    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен: http://localhost:${PORT}${server.graphqlPath}`);
      console.log(`📊 Проверка состояния: http://localhost:${PORT}/health`);
      console.log(`🔧 Окружение: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Ошибка запуска сервера:', error);
    process.exit(1);
  }
}

// Корректное завершение работы
process.on('SIGINT', async () => {
  console.log('\n🛑 Завершение работы сервера...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Завершение работы сервера...');
  await prisma.$disconnect();
  process.exit(0);
});

startServer();