# Structure

npm workspaces for TypeScript. The Swift package and iOS app sit outside the npm workspaces.

| Path | Role |
| --- | --- |
| `packages/api-contract` | zod schemas and types shared by the API and web. Source of truth for the HTTP contract. |
| `apps/api` | Fastify API. `migrations/` holds ordered SQL files. `src/repo.ts` holds all SQL. `src/app.ts` holds routes only. |
| `apps/web` | Vite + React admin. Talks to the API through `src/api.ts`, which parses responses with the contract. |
| `packages/design-system-ios` | Swift package: `Theme` models, `ThemeClient`, `ThemeStore`, `DS*` components (Button, Card, Badge, TextField, Toggle, Avatar). |
| `apps/ios-showcase` | XcodeGen spec and app source. The `.xcodeproj` is generated, not committed. |
| `apps/ionic-chat` | Ionic React 9 + React Router 7 messaging UI. Routes: `/tabs/*` (Updates, Calls, Communities, Chats, Settings) and `/chat/:id` outside the tabs so the tab bar hides. State in `src/store.tsx` (actions must stay referentially stable), helpers in `src/lib.ts`, mock data in `src/data.ts`. |
| `apps/ionic-showcase` | Ionic React 9 + Vite gallery of the same components. `src/tokens.ts` maps theme tokens to Ionic CSS variables and `--ds-*` variables. iOS mode on every platform. Record SwiftUI vs Ionic differences in `docs/parity.md`. |
| `openspec/` | Specs (current behavior) and changes (proposed work). |

Rules:
- Change the HTTP contract in `packages/api-contract` first, then the API, web, and Swift `Theme` model together.
- Schema changes are new numbered files in `apps/api/migrations/`. Never edit an applied migration.
- Swift components read values only through `Theme` accessors. No hard-coded colors or sizes.
