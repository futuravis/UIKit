# Structure

npm workspaces for TypeScript. The Swift package and iOS app sit outside the npm workspaces.

| Path | Role |
| --- | --- |
| `packages/api-contract` | zod schemas and types shared by the API and web. Source of truth for the HTTP contract. |
| `apps/api` | Fastify API. `migrations/` holds ordered SQL files. `src/repo.ts` holds all SQL. `src/app.ts` holds routes only. |
| `apps/web` | Vite + React admin. Talks to the API through `src/api.ts`, which parses responses with the contract. |
| `packages/design-system-ios` | Swift package: `Theme` models, `ThemeClient`, `ThemeStore`, `DS*` components (Button, Card, Badge, TextField, Toggle, Avatar). |
| `apps/ios-showcase` | XcodeGen spec and app source. The `.xcodeproj` is generated, not committed. |
| `openspec/` | Specs (current behavior) and changes (proposed work). |

Rules:
- Change the HTTP contract in `packages/api-contract` first, then the API, web, and Swift `Theme` model together.
- Schema changes are new numbered files in `apps/api/migrations/`. Never edit an applied migration.
- Swift components read values only through `Theme` accessors. No hard-coded colors or sizes.
