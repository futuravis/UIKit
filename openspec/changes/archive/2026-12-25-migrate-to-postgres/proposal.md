# Proposal

## Why
SQLite keeps the data in a local file, which does not suit hosted deployment (roadmap item 5). PostgreSQL 18 now runs locally, and every common host offers managed Postgres.

## What Changes
- The API stores data in PostgreSQL through `pg`, configured with `DATABASE_URL`. better-sqlite3 is removed.
- SQL migrations are rewritten for Postgres as a fresh history (`001_init`, `002_more_components`). A runner applies them in order under an advisory lock.
- The repository layer becomes async. HTTP behavior and the contract do not change.
- Tests run against a real Postgres database, each test in its own temporary schema. CI starts a Postgres 18 service.

## Capabilities

### New Capabilities
- `data-storage`: how the API connects to, migrates, and seeds its database.

### Modified Capabilities
None. Themes, tokens, components and auth behave the same over HTTP.

## Impact
- Layers: db, api, CI, docs. No contract, web or iOS changes.
- Out of scope: copying data from existing SQLite files (they hold only seed data), connection pooling services such as PgBouncer, hosted database setup.
