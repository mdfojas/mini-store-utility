# Mini Store Utility - Project Plan

## Project Overview
A store utility application to manage inventory, pricelists, items, and customer debts.

## Tech Stack
- **Backend**: Node.js + TypeScript + Express
- **Frontend**: Vue 3 + TypeScript + Vite
- **Database**: PostgreSQL (Docker for local development → Supabase for production)
  - **Phase 1**: Docker + PostgreSQL locally
  - **Phase 2**: Migrate to Supabase (cloud) when ready to deploy

## Project Structure

### Backend Structure
Based on `components/pms-to-cm-sync-api` pattern:
```
backend/
├── src/
│   └── app/
│       ├── clients/          # External API clients
│       ├── middlewares/      # Express middlewares (errors, custom-request-logger)
│       ├── routes/           # API routes (organized by feature/endpoint)
│       │   └── [feature]/    # Each route in its own folder
│       │       ├── index.ts
│       │       ├── get.ts
│       │       ├── post.ts
│       │       └── ...
│       ├── services/         # Business logic (organized by domain)
│       │   └── [domain]/     # Each service domain in its own folder
│       ├── shared/           # Shared utilities
│       │   ├── config.ts     # App configuration
│       │   ├── errors/       # Custom error classes
│       │   │   ├── api-error.ts
│       │   │   ├── not-found-error.ts
│       │   │   ├── unauthorized-error.ts
│       │   │   ├── conflict-error.ts
│       │   │   └── index.ts
│       │   ├── logger.ts     # Logger setup
│       │   ├── metrics.ts    # Metrics/monitoring
│       │   ├── types.ts      # Shared TypeScript types
│       │   └── index.ts
│       ├── typings/          # Global type definitions
│       │   └── index.d.ts
│       ├── main.ts           # Application entry point
│       └── server.ts         # Server setup
├── test/                     # Tests
├── libs/                     # Shared libraries (if any)
├── .env.playpen              # Environment config
├── .eslintrc.json
├── .eslintignore
├── jest.config.js
├── tsconfig.json
├── tsconfig.build.json
├── package.json
├── Dockerfile
└── docker-compose.yaml
```

### Frontend Structure
Based on `frontends/admin` pattern:
```
frontends/
└── admin/                    # Main admin frontend
    ├── src/
    │   ├── assets/           # Static assets
    │   │   ├── icons/
    │   │   └── styles/
    │   ├── components/       # Reusable Vue components
    │   │   └── [Component]/  # Each component in its own folder
    │   ├── pages/            # Page components
    │   │   └── [Page]/       # Each page in its own folder
    │   ├── router/           # Vue Router config
    │   │   └── routes/
    │   ├── store/            # Vuex/Pinia store
    │   │   └── modules/
    │   ├── services/         # API service calls
    │   ├── types/            # TypeScript types
    │   ├── gql/              # GraphQL queries (if using GraphQL)
    │   ├── setup/            # App setup/initialization
    │   ├── lang/             # i18n/localization
    │   ├── filters/          # Vue filters
    │   ├── data/             # Static data/constants
    │   ├── App.vue           # Root component
    │   └── main.ts           # Entry point
    ├── static/               # Static files
    ├── test/                 # Tests
    ├── index.html
    ├── .env.playpen
    ├── .eslintrc.json
    ├── .eslintignore
    ├── tsconfig.json
    ├── tsconfig.build.json
    ├── package.json
    ├── webpack.config.js     # or vite.config.ts
    ├── babel.config.js
    └── docker-compose.yaml
```

## Core Features

### 1. Pricelist Management
- [ ] Add pricelist
- [ ] Update pricelist
- [ ] Delete pricelist
- [ ] View pricelists

### 2. Items Management
- [ ] Add items
- [ ] View item (single item)
- [ ] Remove items
- [ ] Update item prices
- [ ] View items by pricelist

### 3. Debt Tracking
- [ ] Record customer debts
- [ ] Update debts
- [ ] Remove debts
- [ ] View total debts
- [ ] View debts by customer
- [ ] Mark debts as paid

### 4. Customer Management
- [ ] Add customers
- [ ] Update customer info
- [ ] View customer details

## API Endpoints
(To be documented in swagger.yaml)

## Database Schema
(To be defined)

## Deployment Plan
- **Backend**: Render / Railway / Fly.io
- **Frontend**: Vercel / Netlify / Cloudflare Pages
- **Database**: Supabase (migrate from Docker PostgreSQL)

## Database Migration Plan
### Phase 1: Development (Now)
- Use Docker + PostgreSQL locally
- Connection: `postgresql://postgres:postgres@localhost:5432/mini_store`
- Data stored locally on development machine

### Phase 2: Production (Later)
- [ ] Create Supabase account
- [ ] Export data from Docker: `pg_dump > backup.sql`
- [ ] Import to Supabase: `psql $SUPABASE_URL < backup.sql`
- [ ] Update `.env.production` with Supabase connection string
- [ ] Deploy and test

## Notes
- Start with Docker PostgreSQL for local development (no cloud dependency)
- Same Sequelize code works for both local and production
- Migration is simple: just change DATABASE_URL environment variable
- Keep docker-compose.yaml for local development even after deploying
