-- V1: tenants, the root of multi-tenancy (ADR 0003).
-- Every business using the product is one row here. Every other table will carry
-- tenant_id referencing tenants(id), and RLS policies will filter on it.
--
-- Rules for migrations:
--   * Never edit a migration once it has run anywhere shared (Supabase). Add a new V<n>__ file.
--   * Flyway runs these inside the "app" schema (see spring.flyway in application.yml),
--     so table names are written unqualified.

CREATE TABLE tenants (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    legal_name  VARCHAR(200) NOT NULL,
    trade_name  VARCHAR(200),
    -- GSTIN: 15 chars, e.g. 27AAPFU0939F1ZV. Optional: small businesses may not be registered.
    gstin       VARCHAR(15)  UNIQUE,
    pan         VARCHAR(10),
    -- Two-digit GST state code (e.g. '27' Maharashtra); decides CGST+SGST vs IGST.
    state_code  CHAR(2),
    status      VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),

    CONSTRAINT tenants_status_chk     CHECK (status IN ('ACTIVE', 'SUSPENDED', 'CLOSED')),
    CONSTRAINT tenants_gstin_format   CHECK (gstin IS NULL OR gstin ~ '^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]Z[0-9A-Z]$'),
    CONSTRAINT tenants_pan_format     CHECK (pan IS NULL OR pan ~ '^[A-Z]{5}[0-9]{4}[A-Z]$'),
    CONSTRAINT tenants_state_code_fmt CHECK (state_code IS NULL OR state_code ~ '^[0-9]{2}$')
);

COMMENT ON TABLE tenants IS 'One row per business (tenant). Owned by the identity module.';
