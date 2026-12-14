# 0001. Modular monolith with Spring Modulith

- Status: accepted
- Date: 2026-12-14

## Context

One or two developers are building a multi-tenant invoicing, collections and reconciliation product. Microservices would add deployment, networking and data-consistency cost before there is any product traction.

## Decision

Build one Spring Boot application split into modules (identity, customers, catalog, invoicing, payments, banking, reconciliation, collections, reporting, platform, plus an open shared kernel). Modules talk only through their `api` package and domain events. `ModularityTests` enforces the boundaries in every build. The same artifact runs as an `api` service and a `worker` service.

## Consequences

- One deployable, one database, simple transactions.
- Boundaries must be kept by discipline plus the verification test.
- Any module can later be extracted into its own service by switching event publication to a broker.
