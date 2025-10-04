# Платформа недвижимости

## 🏗️ Архитектура

### Backend
- **Node.js** with **Express** framework
- **GraphQL** API with Apollo Server
- **MySQL** database with **Prisma** ORM
- **JWT** authentication with **Google OAuth2**
- Role-based access control (Admin, Agent, User)
- File upload support for property images
- Comprehensive error handling and validation

### Frontend
- **Next.js** with **TypeScript**
- **TailwindCSS** for styling
- **Apollo Client** for GraphQL integration
- **React Hook Form** for form handling
- **Leaflet** for interactive maps
- Responsive design with mobile-first approach
- Context API for state management

### DevOps
- **Docker** containerization
- **GitHub Actions** CI/CD pipeline
- **Jest** testing framework
- **ESLint** and **Prettier** for code quality
- Automated testing and deployment

## 🚀 Возможности

### Основной функционал
- **Управление недвижимостью**: Создание, чтение, обновление, удаление объявлений
- **Расширенный поиск**: Фильтрация по местоположению, цене, типу, количеству комнат
- **Интерактивные карты**: Просмотр объектов на картах Leaflet
- **Аутентификация пользователей**: JWT + Google OAuth2 интеграция
- **Управление ролями**: Роли Администратора, Агента и Пользователя с разными правами

### Функции пользователя
- **Избранное**: Сохранение и управление избранными объектами недвижимости
- **Отзывы и рейтинги**: Оценка и отзыв об объектах недвижимости
- **Система обмена сообщениями**: Связь с агентами и владельцами недвижимости
- **Личная панель управления**: Управление профилем и настройками

### Функции агента
- **CRUD объекта**: Полный набор функций управления объектом недвижимости
- **Общение с клиентами**: Получение сообщений и ответ на них
- **Аналитика эффективности**: Просмотр статистики и показателей объекта недвижимости

### Функции администратора
- **Управление пользователями**: Управление ролями и правами пользователей
- **Модерация объекта**: Утверждение/отклонение объявлений об объектах недвижимости
- **Системная аналитика**: Обзор использования платформы и статистики

## 📁 Файловая структура

```
Real_EState_Platform/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request controllers
│   │   ├── middleware/      # Authentication & error handling
│   │   ├── models/          # Data models
│   │   ├── resolvers/       # GraphQL resolvers
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   └── server.ts        # Main server file
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.ts          # Database seeding
│   ├── tests/               # Test files
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Next.js pages
│   │   ├── styles/          # CSS styles
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   └── Dockerfile
├── .github/workflows/       # CI/CD pipeline
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- MySQL 8.0+
- Docker (optional)
- Git

### Environment Variables

Create `.env` files in both `backend/` and `frontend/` directories:

#### Backend (.env)
```env
# Database
DATABASE_URL="mysql://real_estate_user:real_estate_password@localhost:3306/real_estate_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Server
PORT=4000
NODE_ENV=development

# Frontend URL
FRONTEND_URL="http://localhost:3000"
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:4000/graphql"
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your-google-client-id"
```

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Real_EState_Platform
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend && npm install
   
   # Install frontend dependencies
   cd ../frontend && npm install
   ```

3. **Setup Database**
   ```bash
   # Navigate to backend directory
   cd backend
   
   # Generate Prisma client
   npm run prisma:generate
   
   # Run database migrations
   npm run prisma:migrate
   
   # Seed the database
   npm run db:seed
   ```

4. **Start Development Servers**
   ```bash
   # From root directory - starts both backend and frontend
   npm run dev
   
   # Or start individually:
   # Backend (port 4000)
   npm run dev:backend
   
   # Frontend (port 3000)
   npm run dev:frontend
   ```

### Docker Deployment

1. **Build and start all services**
   ```bash
   docker-compose up -d
   ```

2. **Run database migrations**
   ```bash
   docker-compose exec backend npm run prisma:deploy
   ```

3. **Seed the database**
   ```bash
   docker-compose exec backend npm run db:seed
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend GraphQL: http://localhost:4000/graphql
   - Health Check: http://localhost:4000/health

## 📊 GraphQL API

### Example Queries

#### Get Properties with Filters
```graphql
query GetProperties($filters: PropertyFilters, $pagination: PaginationInput) {
  properties(filters: $filters, pagination: $pagination) {
    edges {
      id
      title
      description
      price
      type
      bedrooms
      bathrooms
      area
      address
      city
      state
      images
      agent {
        id
        firstName
        lastName
      }
      stats {
        favoritesCount
        reviewsCount
        averageRating
      }
    }
    totalCount
    hasNextPage
    hasPreviousPage
  }
}
```

Variables:
```json
{
  "filters": {
    "minPrice": 200000,
    "maxPrice": 500000,
    "type": "APARTMENT",
    "bedrooms": 2,
    "city": "New York"
  },
  "pagination": {
    "page": 1,
    "limit": 10
  }
}
```

#### User Authentication
```graphql
mutation Login($input: LoginInput!) {
  login(input: $input) {
    token
    user {
      id
      email
      firstName
      lastName
      role
      isVerified
    }
  }
}
```

Variables:
```json
{
  "input": {
    "email": "user@example.com",
    "password": "password123"
  }
}
```

#### Create Property (Agent/Admin only)
```graphql
mutation CreateProperty($input: PropertyInput!) {
  createProperty(input: $input) {
    id
    title
    description
    price
    type
    status
    bedrooms
    bathrooms
    area
    address
    city
    state
    images
    createdAt
  }
}
```

### Available Mutations

- `login` - User authentication
- `register` - User registration
- `googleAuth` - Google OAuth authentication
- `createProperty` - Create new property (Agent/Admin)
- `updateProperty` - Update property (Agent/Admin)
- `deleteProperty` - Delete property (Agent/Admin)
- `toggleFavorite` - Add/remove property from favorites
- `createReview` - Create property review
- `sendMessage` - Send message to agent/user
- `updateProfile` - Update user profile
- `updateUserRole` - Update user role (Admin only)
- `updatePropertyStatus` - Moderate property (Admin only)

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Frontend Tests
```bash
cd frontend
npm test                # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Тестовое покрытие
- Модульные тесты для утилит и компонентов
- Интеграционные тесты для конечных точек API
- Сквозные тесты для критически важных пользовательских потоков
- Тестирование резолвера GraphQL

## 🚀 Deployment

### Production Build
```bash
# Build both applications
npm run build

# Or build individually
npm run build:backend
npm run build:frontend
```

### Настройка среды
1. Настройка рабочей базы данных (MySQL)
2. Настройка переменных среды
3. Настройка обратного прокси-сервера (Nginx)
4. Настройка SSL-сертификатов
5. Настройка мониторинга и ведения журнала

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

## 🔧 Development

### Code Quality
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Husky** for git hooks (optional)

### Available Scripts

#### Root Level
```bash
npm run dev          # Start both backend and frontend
npm run build        # Build both applications
npm run test         # Run all tests
npm run lint         # Lint all code
npm run docker:up    # Start Docker containers
npm run docker:down  # Stop Docker containers
```

#### Backend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start           # Start production server
npm test            # Run tests
npm run lint        # Run ESLint
npm run prisma:studio # Open Prisma Studio
npm run db:seed     # Seed database
```

#### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start           # Start production server
npm run lint        # Run ESLint
npm run type-check  # Run TypeScript check
```

## 📱 Обзор функций

### Поиск и фильтрация недвижимости
- Расширенный поиск с несколькими фильтрами
- Интеграция с интерактивной картой
- Фильтрация по ценовому диапазону
- Выбор типа недвижимости
- Поиск по местоположению
- Фильтрация по характеристикам

### Управление пользователями
- Безопасная система аутентификации
- Права доступа на основе ролей
- Управление профилями
- Функция сброса пароля
- Подтверждение адреса электронной почты

### Панель управления агента
- Интерфейс управления недвижимостью
- Инструменты для общения с клиентами
- Аналитика эффективности
- Загрузка и управление изображениями
- Отслеживание статуса недвижимости

### Панель администратора
- Управление ролями пользователей
- Модерация недвижимости
- Системная аналитика
- Управление контентом
- Настройка платформы

## 🤝 Участие

1. Создайте форк репозитория.
2. Создайте ветку с новой функцией (`git checkout -b feature/amazing-feature`).
3. Закоммитьте изменения (`git commit -m 'Add amazing feature'`).
4. Отправьте изменения в ветку (`git push origin feature/amazing-feature`).
5. Откройте запрос на извлечение (Pulle Request).

### Руководство по разработке
- Следуйте текущему стилю кода
- Пишите тесты для новых функций
- Обновляйте документацию по мере необходимости
- Убедитесь, что все тесты пройдены
- Следуйте семантическим сообщениям о коммитах

## 📄 Лицензия

Этот проект лицензирован по лицензии MIT — подробности см. в файле [LICENSE](LICENSE).

## 🆘 Поддержка

Для поддержки и вопросов:
- Создайте запрос в репозитории
- Ознакомьтесь с документацией
- Ознакомьтесь со схемой GraphQL
- Свяжитесь с командой разработчиков

## 🔮 Будущие улучшения

- Уведомления в режиме реального времени
- Расширенная аналитическая панель
- Мобильные приложения (React Native)
- Интеграция с платежными системами
- Виртуальные туры по объектам недвижимости
- Рекомендации по объектам недвижимости на основе искусственного интеллекта
- Многоязычная поддержка
- Расширенные функции отчетности

