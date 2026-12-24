# UIKit

Sample monorepo for an iOS UI toolkit design system, with a database, API, web admin, and iOS package.

```
SQLite ── Fastify API ──┬── React admin (edit tokens, live preview)
                        └── iOS design system (SwiftUI components) ── iOS showcase app
```

## Layout

| Path | Purpose |
| --- | --- |
| `apps/api` | Fastify API and SQLite database (`migrations/`, seed) |
| `apps/web` | React admin for editing themes and tokens |
| `apps/ios-showcase` | iOS app that renders the design system with themes from the API |
| `packages/api-contract` | zod schemas shared by API and web |
| `packages/design-system-ios` | Swift package: tokens, theme loading, SwiftUI components |
| `openspec/` | Specs and change proposals (spec-driven workflow) |
| `.kiro/steering/` | Project context for Kiro |

## Quick start

Requires Node 22+.

```sh
npm install
npm run db:seed     # creates data/uikit.db with light and dark themes
npm run dev:api     # http://localhost:3000
npm run dev:web     # http://localhost:5173 (separate terminal)
```

Checks: `npm run typecheck`, `npm test`, `npm run build`. iOS: `npm run test:ios` (needs Xcode), then see `apps/ios-showcase/README.md`.

## API

| Method and path | Description |
| --- | --- |
| `GET /health` | Liveness |
| `GET /api/themes` | List themes |
| `GET /api/themes/:name` | Theme with all tokens |
| `POST /api/themes` | Create `{ name, copyFrom? }` |
| `DELETE /api/themes/:name` | Delete a non-default theme |
| `PUT /api/themes/:name/tokens/:category/:token` | Set `{ value }` |
| `DELETE /api/themes/:name/tokens/:category/:token` | Remove a token |
| `GET /api/components` | Component catalog |

The API has no authentication. Run it on localhost or behind your own auth before exposing it.
