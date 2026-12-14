-- Runs once, when the postgres-data volume is first created.
-- To run it again: docker compose down -v && docker compose up -d

-- Trigram similarity for fuzzy payer-name matching in reconciliation
CREATE EXTENSION IF NOT EXISTS pg_trgm;
