# 0002. Money as BigDecimal in a Money value object

- Status: accepted
- Date: 2026-12-14

## Context

Invoices, GST and TDS must be exact to the paisa. Floating-point types cause rounding errors.

## Decision

Store amounts as `NUMERIC(18,2)` in Postgres and `BigDecimal` in Java, wrapped in an immutable `Money` value object in the shared kernel, rounding `HALF_UP` at defined points. `double` and `float` are banned for money. JSON carries amounts as strings.

## Consequences

- Exact arithmetic everywhere.
- Rounding rules (per line vs per invoice) must be decided once and documented in a follow-up ADR.
