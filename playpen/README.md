# Playpen

Local development infrastructure for testing. Contains Docker services needed for development.

## Services

- **PostgreSQL**: Main database (port 5432)

## Usage

### Start all services
```bash
npm run playpen:up
# or
cd playpen && docker-compose up -d
```

### Stop all services
```bash
npm run playpen:down
```

### View logs
```bash
npm run playpen:logs
```

### Reset database (delete all data)
```bash
npm run playpen:reset
```

## Services Details

### PostgreSQL
- **Port**: 5432
- **Database**: mini_store
- **User**: postgres
- **Password**: postgres
- **Connection String**: `postgresql://postgres:postgres@localhost:5432/mini_store`

Data is persisted in Docker volume `postgres_data`.
