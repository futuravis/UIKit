# Tasks

## 1. Database
- [x] 1.1 Rewrite `migrations/001_init.sql` and `002_more_components.sql` for Postgres
- [x] 1.2 Rewrite `db.ts`: `pg` Pool from a URL, async migration runner with advisory lock and per-file transactions
- [x] 1.3 Make `seed.ts` async with `ON CONFLICT DO NOTHING`

## 2. API
- [x] 2.1 Make `repo.ts` async with `$n` parameters, transactional theme copy, 23505 → 409
- [x] 2.2 Await repo calls in `app.ts`; end the pool on close
- [x] 2.3 `server.ts` and `cli.ts` read `DATABASE_URL` and exit non-zero when the database is unreachable
- [x] 2.4 Replace better-sqlite3 with `pg` and `@types/pg`

## 3. Tests and CI
- [x] 3.1 Per-test schema isolation in `TEST_DATABASE_URL`
- [x] 3.2 Add tests: migrations idempotent, failed migration rolled back, concurrent migrate, seed keeps edits
- [x] 3.3 Add a Postgres 18 service to the CI `node` job
- [x] 3.4 Verify: `npm run typecheck && npm test && npm run build`, live server smoke test, browser check of the admin

## 4. Docs
- [x] 4.1 Update README, `.env.example`, CONTRIBUTING and `.kiro/steering/*`
