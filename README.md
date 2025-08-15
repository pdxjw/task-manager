# Task Manager

A full-stack task management application built with modern web technologies and CI/CD practices.

## Tech Stack

### Backend
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT
- **Validation:** Zod

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** React Query + Context
- **Testing:** React Testing Library

### DevOps & CI/CD
- **Version Control:** Git + GitHub
- **CI/CD:** GitHub Actions
- **Testing:** Jest + Supertest + Playwright
- **Deployment:** Docker + Railway
- **Monitoring:** Winston + Health Checks

## Features

- ✅ User authentication and authorization
- ✅ Create, read, update, delete tasks
- ✅ Task categories and priorities
- ✅ Team collaboration
- ✅ Real-time updates
- ✅ Responsive design
- ✅ Comprehensive testing
- ✅ Automated deployment

## Project Structure

```
task-manager/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Prisma schema
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   └── utils/           # Utilities
│   ├── tests/               # Backend tests
│   └── prisma/              # Database schema
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Route components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API calls
│   │   └── utils/           # Utilities
│   └── tests/               # Frontend tests
├── .github/
│   └── workflows/           # CI/CD pipelines
└── docker/                  # Docker configurations
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Git

### Development Setup

1. Clone the repository
```bash
git clone <repository-url>
cd task-manager
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd frontend
npm install
```

4. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run database migrations
```bash
cd backend
npx prisma migrate dev
```

6. Start development servers
```bash
# Backend (terminal 1)
cd backend && npm run dev

# Frontend (terminal 2)
cd frontend && npm run dev
```

## Available Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Lint code
- `npm run db:migrate` - Run database migrations

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Lint code

## API Documentation

The API documentation is available at `/api/docs` when running the development server.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License