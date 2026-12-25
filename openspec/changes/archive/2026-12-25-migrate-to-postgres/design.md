# Design

## Context
`apps/api/src/db.ts` opens better-sqlite3 and runs migrations synchronously. `repo.ts` holds all SQL and is synchronous. Tests use an in-memory SQLite database per test.

## Goals / Non-Goals
**Goals:** one database engine everywhere (dev, test, CI, production); unchanged HTTP behavior; tests against the real engine.
**Non-Goals:** supporting SQLite and Postgres side by side; an ORM or query builder.

## Decisions
- **Replace, don't abstract.** Keeping both engines would double the SQL and test matrix for no user benefit.
- **`pg` Pool with plain parameterized SQL** (`$1`, `$2`). Matches the existing hand-written SQL style; no ORM.
- **Fresh migration history.** SQLite DDL does not run on Postgres, so `001` and `002` are rewritten in Postgres syntax. The "never edit an applied migration" rule applies from here on.
- **Types:** `integer GENERATED ALWAYS AS IDENTITY` ids (pg returns `int4` as numbers), `boolean` for `is_default`, `timestamptz` for timestamps. Token values stay `text`, parsed by category as before.
- **Migration safety:** `pg_advisory_lock` around the runner so concurrent starts are safe; one transaction per file.
- **Repository:** async functions; theme creation and copy run in one transaction on a dedicated client. A unique-violation (`23505`) on create maps to 409 to cover races.
- **Test isolation:** each test creates schema `t_<random>` in `TEST_DATABASE_URL` (default `postgres://localhost:5432/uikit_test`), sets `search_path` through the pool's `options`, and drops the schema afterwards.
- **Shutdown:** Fastify `onClose` ends the pool.

## Risks / Trade-offs
- Tests now need a running Postgres. Documented in README and steering; CI provides a service container.
- Local `data/uikit.db` files are abandoned. They contain only seed data.
