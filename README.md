# Invoice management

Receivables autopilot for Indian B2B service micro-businesses: GST invoicing, WhatsApp and email delivery with UPI links, automatic bank reconciliation (TDS-aware), payment reminders and CA exports.

## Repository layout

```text
invoice-management/
├── backend/        Spring Boot 4 modular monolith (Java 21, Gradle Kotlin DSL)
├── web/            React + TypeScript + Vite web app
├── mobile/         React Native app (phase 3)
├── infra/          Terraform for AWS Mumbai
├── docs/           Architecture notes and decision records (ADRs)
├── docker/         Config for local services (Postgres init, Keycloak realm, WireMock stubs, .env)
├── docker-compose.yml
└── .github/workflows/   CI/CD (GitHub Actions)
```

## Backend modules

All code lives under `backend/src/main/java/com/invoicemanagement/`. Each module is a package; other modules may only use its `api` subpackage. `ModularityTests` fails the build if a boundary is broken.

| Module | Responsibility |
| --- | --- |
| `shared` | Open shared kernel: Money, Gstin, TenantId, Pan, errors |
| `platform` | Audit log, idempotency, outbox helpers, storage, notifications, feature flags |
| `identity` | Users, tenants, roles, login, CA access |
| `customers` | Clients, GSTIN, payment terms, TDS rate, payer aliases |
| `catalog` | Services, SAC codes, GST rates |
| `invoicing` | Invoices, GST calculation, numbering, recurring schedules, credit notes, PDFs |
| `payments` | Payment links, gateway webhooks, payments, allocations, TDS receivables |
| `banking` | Bank accounts, Account Aggregator, statement imports, transactions |
| `reconciliation` | Matching strategies, confidence, suggestions, learned aliases |
| `collections` | Reminders, WhatsApp and email messages, statements of account |
| `reporting` | Dashboard, ageing, GSTR-1 / Tally exports, CA view |

Inside each module: `api` (public), `domain` (entities, rules; no Spring or JPA imports where possible), `application` (use cases, transactions), `infrastructure` (repositories, provider adapters), `web` (REST controllers).

## Prerequisites

- JDK 21
- Node.js 20+ and npm
- Docker (for local Postgres, Redis and Keycloak)

## Database (Supabase)

The backend uses Supabase Postgres (project `kzvpvextcpbhnfnbcnkr`) through the `supabase` Spring profile.

1. `cp backend/.env.example backend/.env` and set `DB_PASSWORD` (Supabase > Project Settings > Database). `backend/.env` is git-ignored.
2. If the direct host is unreachable (IPv6 only), set `DB_URL` and `DB_USERNAME` in `backend/.env` to the Session pooler (see `.env.example`). Flyway creates the `app` schema and tables on startup.
3. Run the backend with `--spring.profiles.active=local,supabase`.

All tables live in the `app` schema, not `public`, so Supabase's auto-generated Data API does not expose them.

## Local services

Infrastructure runs in Docker; the backend and web app run on your machine.

```bash
cp docker/.env.example docker/.env   # first time only
docker compose up -d                 # start
docker compose ps                    # redis should be "healthy"
docker compose down                  # stop, keep data
docker compose down -v               # stop and delete all local data
```

| Service | URL / port | Login |
| --- | --- | --- |
| PostgreSQL (optional, offline only: `docker compose --profile local-db up -d`) | `localhost:5432`, database `invoice_management` | `invoice` / `invoice` |
| Redis | `localhost:6379` | none |
| Keycloak | http://localhost:8180 | `admin` / `admin` |
| Mailpit (fake inbox) | http://localhost:8025, SMTP `localhost:1025` | none |
| WireMock (fake APIs) | http://localhost:8089, admin at `/__admin/mappings` | none |

## Running

```bash
# backend (start the local services first)
cd backend
./gradlew test          # includes the module boundary check
./gradlew bootRun --args='--spring.profiles.active=local,supabase'

# web
cd web
npm install
npm run dev             # http://localhost:5173, sign in with any email and code 123456 (dev only)
```

## Still to set up

- [x] `docker-compose.yml` with Postgres, Redis, Keycloak, Mailpit, WireMock
- [x] Flyway (`backend/src/main/resources/db/migration`)
- [ ] Enable `spring-modulith-starter-jpa` with a migration for its `event_publication` table
- [x] GitHub Actions in `.github/workflows/`
- [ ] Deploy step (ECS) in `backend.yml`, once `infra/terraform` defines the service

## CI/CD

| Workflow | Runs on | Does |
| --- | --- | --- |
| `backend.yml` | push / PR touching `backend/` | `./gradlew build` (all tests, Testcontainers Postgres); on `main` also pushes `ghcr.io/<owner>/<repo>-backend:<sha>` and `:latest` |
| `web.yml` | push / PR touching `web/` | `npm ci`, lint, type-check, build; on `main` keeps `web/dist` as an artifact |
| `dependabot.yml` | weekly | dependency update PRs, each checked by the workflows above |
