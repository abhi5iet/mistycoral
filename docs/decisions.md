# Architecture Decisions

Locked in Week 1. Do not re-debate these without a compelling reason.

## Primary Key Type

**Decision:** UUID via `@default(uuid())` in Prisma.

All `id` fields are globally unique UUIDs. No composite primary keys. `business_id` is always a foreign key + index, never part of a PK.

## Pagination

**Decision:** Cursor-based pagination on all list endpoints.

Default sort: `created_at DESC`. Default page size: 25. Min: 10, Max: 100.
A shared cursor helper lives in `lib/pagination.ts` (to be added in Week 1 Day 4–5).

## Reporting Timezone

**Decision:** UTC when `reportingTimezone` is not set.

The `Business.reportingTimezone` field stores an optional IANA timezone string (e.g. `America/New_York`). Reporting bucket boundaries use this field; all stored timestamps are UTC.

## Clerk ↔ Owner Mapping

**Decision:** `Owner.clerkUserId` is unique and is the link between a Clerk session and the database `Owner` row.

- Email is stored normalized to lowercase.
- On first authenticated request, upsert an `Owner` row keyed by `clerkUserId`.
- `Owner.email` is globally unique (login identity, not per-business).

## API Style

**Decision:** Server Actions (Server Functions with `"use server"`) for all mutations. Route Handlers only where needed (e.g. Clerk webhooks, future payment callbacks).

## Money / Amounts

**Decision:** All monetary values stored as `Int` minor units (e.g. cents for USD, paise for INR). No floating-point money anywhere in the schema.

## Tenancy

**Decision:** `business_id` is **never** accepted from the client. It is always derived from the authenticated session via `requireBusiness()` (defined in `lib/tenant.ts`). Every server mutation must call this helper.

## Soft Delete

**Decision:** Nullable `deletedAt` timestamp on `Customer` and any catalog entity (Product, Service). Hard-delete is not allowed for rows referenced by historical records.

## Optimistic Concurrency

**Decision:** `version` integer column (starting at 1, incremented on every update) on all entities subject to concurrent writes: `Customer`, `Product`, `Service`, `Order`, `Subscription`.

## Business Model

**Decision:** `businessModel` is set once at onboarding and is **immutable** in MVP. No switching between `PRODUCT` and `SERVICE`. Hybrid is deferred.
