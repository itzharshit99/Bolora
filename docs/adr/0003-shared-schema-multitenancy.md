# 0003. Shared-schema multi-tenancy with Postgres row-level security

- Status: accepted
- Date: 2026-12-14

## Context

Thousands of small businesses share one deployment. One leaked query must never show one business's data to another.

## Decision

Every table carries `tenant_id`. The tenant comes from the authenticated token, is set per transaction with `SET LOCAL app.tenant_id`, and Postgres RLS policies restrict every query to that tenant. Every module has tenant-isolation tests.

## Consequences

- Defence in depth: a missing filter in code is still blocked by the database.
- Background jobs must set the tenant explicitly for each tenant they process.
