# Mistycoral

Seller back-office for product and service businesses. Manage customers, catalog, orders, and subscriptions in one place.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind 4 · Prisma 7 · PostgreSQL · Clerk

---

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `DATABASE_URL` (PostgreSQL connection string) and your Clerk API keys from [dashboard.clerk.com](https://dashboard.clerk.com). See `.env.example` for all required variables and their purpose.

### 3. Apply the database schema

```bash
npx prisma migrate dev
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## First run

1. Click **Create account** and sign up via Clerk.
2. Complete the **onboarding form** (business name, model, currency).
3. You land on the **seller dashboard**.

---

## Project structure

```
app/
  (auth)/sign-in|sign-up/    # Clerk auth pages
  dashboard/                  # Protected seller dashboard
    customers/                # Customer list + create + soft delete
  onboarding/                 # First-run business setup form
lib/
  prisma.ts                   # Prisma client singleton
  owner.ts                    # Upsert Owner from Clerk session
  tenant.ts                   # requireBusiness() — tenancy gate for all routes
  events.ts                   # appendEvent() — immutable event log writer
  customers.ts                # listCustomers() — cursor-paginated query
  currencies.ts               # ISO 4217 currency list
  timezones.ts                # IANA timezone list
components/
  app-sidebar.tsx             # Model-aware nav sidebar
  dashboard-shell.tsx         # Sidebar + main content layout
  customers/                  # Customer table and create dialog
  ui/                         # shadcn/base-ui components
prisma/
  schema.prisma               # Owner, Business, Customer, EventLog
  migrations/                 # Applied migrations
docs/
  decisions.md                # Architecture decisions locked in week 1
proxy.ts                      # Clerk auth middleware (Next.js 16 "proxy")
```

---

## Architecture decisions

See [`docs/decisions.md`](./docs/decisions.md) for locked-in choices (primary keys, pagination, tenancy, money storage, etc.).
