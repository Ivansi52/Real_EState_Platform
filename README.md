# 🏠 Real Estate Platform - Fullstack Solution

![TypeScript](https://img.shields.io/badge/typescript-%23007acc.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![GraphQL](https://img.shields.io/badge/-GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3fb950?style=for-the-badge&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

A comprehensive real estate marketplace featuring advanced filtering, interactive map integration, and a robust role-based management system.

---

## 🏗️ Architecture & Tech Stack

### **Backend**
- **Runtime:** Node.js with **Express** framework
- **API:** GraphQL with Apollo Server
- **Database:** MySQL with **Prisma ORM**
- **Security:** JWT authentication & **Google OAuth2** integration
- **Access Control:** Role-Based Access Control (Admin, Agent, User)
- **Storage:** File upload support for property imagery

### **Frontend**
- **Framework:** **Next.js** with TypeScript
- **Styling:** Tailwind CSS (Mobile-first approach)
- **State Management:** Context API & Apollo Client
- **Features:** Interactive maps via **Leaflet**, dynamic forms with React Hook Form

### **DevOps & QA**
- **Containerization:** Docker & Docker Compose
- **CI/CD:** GitHub Actions for automated testing/deployment
- **Testing:** Jest framework for unit and integration tests

---

## 🚀 Key Features

### **Core Functionality**
- **Property Management:** Full CRUD operations for listings.
- **Advanced Search:** Multi-parameter filtering (Location, Price, Type, Rooms).
- **Interactive Maps:** Real-time property visualization using Leaflet maps.
- **Secure Auth:** Combined JWT and Google Social Login.

### **User-Specific Features**
- **Favorites:** Personal wishlist for tracking interesting properties.
- **Reviews & Ratings:** Community-driven feedback system.
- **Messaging:** Direct communication channel between clients and agents.

### **Agent & Admin Tools**
- **Agent Dashboard:** Listing analytics and client lead management.
- **Admin Panel:** User role management, property moderation, and system-wide analytics.

---

## 📁 Project Structure

```text
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request logic
│   │   ├── middleware/      # Auth & Error handlers
│   │   ├── resolvers/       # GraphQL Logic
│   │   └── server.ts        # Entry point
│   └── prisma/              # Schema & Migrations
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI library
│   │   ├── pages/           # Next.js routing
│   │   └── hooks/           # Custom React logic
└── docker-compose.yml       # Orchestration
```
## 🛠️ Installation & Setup
Prerequisites
Node.js 18+ | MySQL 8.0+ | Docker (Optional)
1. Clone & Install
```Bash
git clone https://github.com/Ivansi52/Real_EState_Platform.git
cd Real_EState_Platform
npm install
```
2. Environment Setup
Create .env files in backend/ and frontend/ (refer to the documentation for variable lists).
3. Database Initialization
```Bash
cd backend
npm run prisma:generate
npm run prisma:migrate
npm run db:seed
```
4. Start Development
```Bash
# From root directory
npm run dev
```
## 📊 GraphQL API Example
Fetch Properties with Filters
```Graphql
query GetProperties($filters: PropertyFilters) {
  properties(filters: $filters) {
    edges {
      id
      title
      price
      agent { firstName lastName }
      stats { averageRating }
    }
  }
}
```
## 🧪 Testing Coverage
Unit Tests: Utilities and UI components.
Integration Tests: API endpoints and GraphQL resolvers.
E2E: Critical user flows (Auth, Booking, Search).
## 📄 License
This project is licensed under the MIT License.
