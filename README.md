# UIKit

Sample monorepo for an iOS UI toolkit design system, with a database, API, web admin, and iOS package.

```
PostgreSQL ── Fastify API ──┬── React admin (edit tokens, live preview)
                            └── iOS design system (SwiftUI components) ── iOS showcase app
```

## Layout

| Path | Purpose |
| --- | --- |
| `apps/api` | Fastify API and PostgreSQL schema (`migrations/`, seed) |
| `apps/web` | React admin for editing themes and tokens |
| `static-native/ios/showcase` | iOS app that renders the design system with themes from the API |
| `apps/ionic-showcase` | Ionic React version of the same gallery, for comparison ([parity](docs/parity.md)) |
| `apps/ionic-chat` | Messaging-app UI in Ionic (v0.0.1): chat list, conversation, updates, calls, communities, settings. One app that adapts to phone (footer tabs), iPad (split view) and web (rail + list + conversation). iOS 27 Liquid Glass look: floating glass tab bar on phone, glass toolbars and composer, transparency slider in Settings. Mock data only. |
| `packages/api-contract` | zod schemas shared by API and web |
| `static-native/ios/design-system` | Swift package: tokens, theme loading, SwiftUI components |
| `openspec/` | Specs and change proposals (spec-driven workflow) |
| `.kiro/steering/` | Project context for Kiro |
| `docs/` | [Architecture, workflow and roadmap diagrams](docs/overview.md), [SwiftUI to Ionic plan](docs/plan.md), [Motion tokens](docs/motion.md) |

## Quick start

Requires Node 22+ and PostgreSQL (16 or newer; 18 is used in development and CI).

```sh
brew install postgresql@18 && brew services start postgresql@18   # macOS, once
createdb uikit && createdb uikit_test

npm install
npm run db:seed     # applies migrations and seeds light and dark themes into DATABASE_URL
npm run dev:api     # http://localhost:3000
npm run dev:web     # http://localhost:5173 (separate terminal)
npm run dev:ionic   # http://localhost:5175 Ionic gallery (separate terminal)
npm run dev:chat    # http://localhost:5176 Ionic messaging UI, no API needed
```

`DATABASE_URL` defaults to `postgres://localhost:5432/uikit`. Tests use `TEST_DATABASE_URL` (default `postgres://localhost:5432/uikit_test`) and create a temporary schema per test. See `.env.example`.

Checks: `npm run typecheck`, `npm test`, `npm run build`. iOS: `npm run test:ios` (needs Xcode), then see `static-native/ios/showcase/README.md`.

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

## Authentication

`GET` endpoints are public. `POST`, `PUT` and `DELETE` need `Authorization: Bearer <API_TOKEN>`.
`npm run dev:api` uses `dev-token` when `API_TOKEN` is unset; paste it into the admin's token field to edit.
With no token configured (any other way of starting the server), writes return 503. Serve over HTTPS in production.

```sh
curl -X PUT -H "Authorization: Bearer dev-token" -H "content-type: application/json" \
  -d '{"value":"#112233"}' localhost:3000/api/themes/light/tokens/color/primary
```

## License

[MIT](LICENSE). See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute.
