# Nursery Storefront & Medusa 2 Backend

Full-stack D2C nursery platform consisting of an editorial Next.js storefront (`apps/storefront`) backed by Medusa 2 + PostgreSQL (`apps/backend`).

## Prerequisites

- **Node.js** `22.x` & **npm** `10.x`
- **PostgreSQL** `15+` running locally (`nursery_medusa` database)
- **Redis** optional in local dev (Medusa falls back to in-memory event bus/locking when `REDIS_URL` is unset)

## Quick Start (Local Development)

### 1. Start PostgreSQL & create database

```bash
brew services start postgresql@15
createdb nursery_medusa
```

### 2. Configure & run Medusa 2 backend (`apps/backend`)

```bash
cd apps/backend
cp .env.example .env
# Edit DATABASE_URL, JWT_SECRET, COOKIE_SECRET, STORE_CORS, ADMIN_CORS, AUTH_CORS as needed
npm install
npx medusa db:migrate
npx medusa user -e admin@nursery.local -p nursery-dev-2026
npm run seed
npm run dev
```

- Store API: `http://127.0.0.1:9000`
- Health check: `http://127.0.0.1:9000/health`
- Medusa Admin UI: `http://localhost:9000/app`

Copy the `Publishable API key` printed by `npm run seed` for the storefront `.env.local` in Step 3.

### 3. Configure & run Next.js storefront (`apps/storefront`)

```bash
cd apps/storefront
cp .env.example .env.local
# Set MEDUSA_BACKEND_URL=http://127.0.0.1:9000 and MEDUSA_PUBLISHABLE_KEY=pk_...
npm install
npm run dev
```

- Storefront URL: `http://localhost:3000` (and `http://192.168.0.105:3000/` on LAN)

## Verification Commands

### Backend (`apps/backend`)
```bash
npm --prefix apps/backend run typecheck
npm --prefix apps/backend run lint
npm --prefix apps/backend run build
```

### Storefront (`apps/storefront`)
```bash
npm --prefix apps/storefront run typecheck
npm --prefix apps/storefront run lint
npm --prefix apps/storefront test
npm --prefix apps/storefront run build
```

## Key Documentation

- [PRODUCT.md](PRODUCT.md) — brand, catalogue categories, and launch scope
- [DESIGN.md](DESIGN.md) — botanical editorial palette, typography, spacing, and UI standards
- [ARCHITECTURE.md](ARCHITECTURE.md) — monorepo boundaries, custom `PlantCareModule`, `defineLink`, and migrations
- [API_INTEGRATIONS.md](API_INTEGRATIONS.md) — Medusa Store/Admin API contracts, env vars, error handling, and Phase 2B+ boundaries
- [OWNER_INPUTS.md](OWNER_INPUTS.md) — owner data, photography, tax, and policy inputs required before go-live
- [PLAN.md](PLAN.md), [PROGRESS.md](PROGRESS.md), [REVIEW.md](REVIEW.md) — roadmap, delivery log, and QA audit trail
