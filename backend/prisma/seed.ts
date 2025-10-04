import { PrismaClient, UserRole, PropertyType, PropertyStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Начинаем заполнение базы данных...');

  // Создаем администратора
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@realestate.com' },
    update: {},
    create: {
      email: 'admin@realestate.com',
      password: adminPassword,
      firstName: 'Администратор',
      lastName: 'Системы',
      phone: '+1234567890',
      role: UserRole.ADMIN,
      isVerified: true,
    },
  });

  // Создаем агента
  const agentPassword = await bcrypt.hash('agent123', 12);
  const agent = await prisma.user.upsert({
    where: { email: 'agent@realestate.com' },
    update: {},
    create: {
      email: 'agent@realestate.com',
      password: agentPassword,
      firstName: 'Иван',
      lastName: 'Агентов',
      phone: '+1234567891',
      role: UserRole.AGENT,
      isVerified: true,
    },
  });

  // Создаем обычного пользователя
  const userPassword = await bcrypt.hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@realestate.com' },
    update: {},
    create: {
      email: 'user@realestate.com',
      password: userPassword,
      firstName: 'Анна',
      lastName: 'Пользователь',
      phone: '+1234567892',
      role: UserRole.USER,
      isVerified: true,
    },
  });

  // Создаем примеры объектов недвижимости
  const properties = await Promise.all([
    prisma.property.create({
      data: {
        title: 'Beautiful 3-Bedroom Apartment in Downtown',
        description: 'Modern apartment with stunning city views. Features include hardwood floors, granite countertops, and in-unit laundry.',
        price: 450000,
        type: PropertyType.APARTMENT,
        status: PropertyStatus.ACTIVE,
        bedrooms: 3,
        bathrooms: 2,
        area: 1200,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        latitude: 40.7589,
        longitude: -73.9851,
        images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
        features: ['Hardwood Floors', 'Granite Countertops', 'In-Unit Laundry', 'City View'],
        yearBuilt: 2020,
        parking: 1,
        heating: 'Central',
        cooling: 'Central AC',
        petsAllowed: true,
        furnished: false,
        agentId: agent.id,
      },
    }),
    prisma.property.create({
      data: {
        title: 'Luxury House with Pool',
        description: 'Spacious family home with a private pool and large backyard. Perfect for entertaining.',
        price: 850000,
        type: PropertyType.HOUSE,
        status: PropertyStatus.ACTIVE,
        bedrooms: 4,
        bathrooms: 3,
        area: 2500,
        address: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        latitude: 34.0522,
        longitude: -118.2437,
        images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800'],
        features: ['Private Pool', 'Large Backyard', 'Garage', 'Fireplace'],
        yearBuilt: 2018,
        parking: 2,
        heating: 'Central',
        cooling: 'Central AC',
        petsAllowed: true,
        furnished: false,
        agentId: agent.id,
      },
    }),
    prisma.property.create({
      data: {
        title: 'Modern Commercial Office Space',
        description: 'Prime location office space in business district. Ideal for startups and established companies.',
        price: 1200000,
        type: PropertyType.COMMERCIAL,
        status: PropertyStatus.ACTIVE,
        area: 5000,
        address: '789 Business Blvd',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        latitude: 37.7749,
        longitude: -122.4194,
        images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'],
        features: ['Open Floor Plan', 'Conference Rooms', 'Parking Garage', 'Security System'],
        yearBuilt: 2019,
        parking: 20,
        heating: 'Central',
        cooling: 'Central AC',
        petsAllowed: false,
        furnished: false,
        agentId: agent.id,
      },
    }),
  ]);

  console.log('Заполнение базы данных завершено успешно!');
  console.log('Созданы пользователи:', { admin: admin.email, agent: agent.email, user: user.email });
  console.log('Создано объектов недвижимости:', properties.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });