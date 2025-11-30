# Store API

Backend API for Mini Store Utility - Inventory and debt management system.

## Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- npm or yarn

## Getting Started

### 1. Install Dependencies

```bash
cd components/store-api
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env
```

### 3. Start PostgreSQL Database

```bash
docker-compose up -d
```

### 4. Run Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run lint` - Lint code
- `npm test` - Run tests

## Docker Commands

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose stop

# View logs
docker-compose logs -f

# Reset database (deletes all data)
docker-compose down -v
```

## Project Structure

```
src/
└── app/
    ├── main.ts           # Application entry point
    ├── server.ts         # Express server setup
    ├── routes/           # API routes
    ├── services/         # Business logic
    ├── middlewares/      # Express middlewares
    └── shared/           # Shared utilities
        ├── config.ts     # Configuration
        └── logger.ts     # Logger
```

## Health Check

```bash
curl http://localhost:3000/health
```

## Migration to Production

When ready to deploy, update `.env` with Supabase connection:

```
DATABASE_URL=postgresql://user:password@supabase-host:5432/database
```
