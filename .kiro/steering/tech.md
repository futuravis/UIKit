# Tech and commands

- Node 22+ (`.nvmrc`), TypeScript 7 strict, ESM. Keep `@types/node` on major 22. Swift 5.9 tools, SwiftUI, iOS 16+.
- API: Fastify 5, zod 4, PostgreSQL 18 through `pg` (Pool, `$n` parameters, no ORM). Repository functions are async.
- Tests: vitest with `app.inject` against real Postgres. `test/helpers.ts` `createTestDb()` makes a random schema in `TEST_DATABASE_URL` and drops it in `cleanup()`. Always await it in `beforeEach`/`afterEach`.
- Local Postgres: Homebrew service `postgresql@18` on `localhost:5432`, databases `uikit` and `uikit_test`.
- Web: React 19, Vite 8.

Commands from the repo root:
- `npm install`
- `npm run db:migrate` applies pending migrations to `DATABASE_URL` (default `postgres://localhost:5432/uikit`). `npm run db:seed` migrates and seeds themes.
- `npm run dev:api` serves on :3000. `npm run dev:web` serves on :5173 and `npm run dev:ionic` on :5175; both proxy `/api`.
- New npm workspace gotcha: the first `npm install <pkgs> -w <new-workspace>` can report success without recording the packages. Check the workspace `package.json` afterwards and rerun if `dependencies` is missing.
- Ionic's footer buttons also have `role="tab"`, so browser tests must scope tab queries: `getByRole("tablist", { name: "Chat filters" }).getByRole("tab", { name, exact: true })`. Ionic lays a page out at zero width before showing it; measure sizes only when `offsetWidth > 0`.
- Ionic tests: Ionic moves `aria-label` from `<ion-button>` to its inner `<button>`, and React sets web-component props as properties, not attributes. Select with `getByRole("button", { name })` or text, not `ion-button[aria-label=…]` or `[value=…]`.
- Ionic: `@ionic/react` 9. Root `package.json` overrides `html-react-parser` to ^6 under `@stencil/react-output-target` (patched `domutils`); that parser is only used by Stencil SSR, which this app does not load.
- `npm run typecheck`, `npm test`, `npm run build`
- `npm run test:ios` needs Xcode (XCTest). It does not run with Command Line Tools alone. Xcode is installed on the owner's machine.
- Build the showcase app: `cd static-native/ios/showcase && xcodegen generate && xcodebuild -project Showcase.xcodeproj -scheme Showcase -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build`

Conventions:
- Write endpoints (`POST`/`PUT`/`DELETE` under `/api`) require `Authorization: Bearer $API_TOKEN`; reads are public. `buildApp(db, { apiToken })` takes the token as an option.
- Validate all request input with the contract schemas. Use parameterized SQL only.
- Run typecheck and tests before declaring a change done.
- Edit files with the file-edit tools, not ad-hoc `python3` scripts: `/usr/bin/python3` is an Xcode shim and fails silently while the Xcode license is unaccepted.
- Use the OpenSpec workflow for new features: propose, apply, archive. See `workflow.md`.
