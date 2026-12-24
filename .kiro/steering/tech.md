# Tech and commands

- Node 22+ (`.nvmrc`), TypeScript 7 strict, ESM. Keep `@types/node` on major 22. Swift 5.9 tools, SwiftUI, iOS 16+.
- API: Fastify 5, zod 4, better-sqlite3 13 (SQLite). Tests: vitest with `app.inject` and an in-memory database.
- Web: React 19, Vite 8.

Commands from the repo root:
- `npm install`
- `npm run db:seed` creates `data/uikit.db`, applies migrations, and seeds themes.
- `npm run dev:api` serves on :3000. `npm run dev:web` serves on :5173 and proxies `/api`.
- `npm run typecheck`, `npm test`, `npm run build`
- `npm run test:ios` needs Xcode (XCTest). It does not run with Command Line Tools alone.

Conventions:
- Write endpoints (`POST`/`PUT`/`DELETE` under `/api`) require `Authorization: Bearer $API_TOKEN`; reads are public. `buildApp(db, { apiToken })` takes the token as an option.
- Validate all request input with the contract schemas. Use parameterized SQL only.
- Run typecheck and tests before declaring a change done.
- Use the OpenSpec workflow for new features: propose, apply, archive. See `workflow.md`.
