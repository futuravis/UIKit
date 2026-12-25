# Project overview

Diagrams of how this repo is built, how work flows through it, and how it was set up. GitHub renders the Mermaid blocks below as diagrams.

## Architecture

How the parts connect at runtime.

```mermaid
flowchart LR
    DB[(PostgreSQL 18<br/>themes, tokens,<br/>components)] <--> API[Fastify API<br/>apps/api<br/>reads public,<br/>writes need token]
    Contract[api-contract<br/>zod schemas] -.shared types.-> API
    Contract -.shared types.-> Web
    API <-->|GET and PUT| Web[React admin<br/>apps/web<br/>edit tokens, preview]
    API -->|GET theme| iOS[Swift package<br/>DesignSystem<br/>DS components]
    iOS --> App[iOS showcase app]
```

| Part | Path | Role |
| --- | --- | --- |
| Database | `apps/api/migrations` | PostgreSQL schema, applied in filename order |
| API | `apps/api` | Fastify routes; `GET` is public, `POST`/`PUT`/`DELETE` need `Authorization: Bearer <API_TOKEN>` |
| Contract | `packages/api-contract` | zod schemas shared by the API and web admin |
| Web admin | `apps/web` | Edit themes and tokens with a live preview |
| iOS package | `static-native/ios/design-system` | SwiftUI components styled only through theme tokens |
| Showcase app | `static-native/ios/showcase` | Renders the component gallery with themes from the API |

## Feature workflow

Every feature goes through this loop. The rules live in [`.kiro/steering/workflow.md`](../.kiro/steering/workflow.md).

```mermaid
flowchart TD
    P[Propose<br/>openspec new change<br/>proposal, specs, design, tasks] --> A[Apply<br/>contract, DB, API,<br/>web, iOS]
    A --> V[Verify<br/>typecheck, tests, build,<br/>live smoke, browser]
    V -->|fails| A
    V -->|passes| R[Archive<br/>delta specs merge<br/>into openspec/specs]
    R --> C[Commit and push<br/>one commit on main]
    C --> CI{CI green?}
    CI -->|no| A
    CI -->|yes| N[Report, then<br/>next roadmap item]
```

Commands for each step:

| Step | Command |
| --- | --- |
| Propose | `openspec new change <name>` |
| Verify | `npm run typecheck && npm test && npm run build` and `swift build --package-path static-native/ios/design-system` |
| Archive | `openspec archive <name> --yes` |

## Setup history

The steps that produced the current repo, in order.

```mermaid
flowchart TD
    A[git init on main] --> B[Monorepo folders]
    B --> C[Node 22 via Homebrew]
    C --> D[Install OpenSpec, init for Kiro]
    D --> E[Build DB, API, web admin, Swift package]
    E --> F[Kiro steering: product, structure, tech]
    F --> G[GitHub repo, made public]
    G --> H[Rename GitHub account to siva-app-studio]
    H --> J[workflow.md: autonomous loop and roadmap]
    J --> K[Feature: bearer token auth]
    K --> L[LICENSE, Dependabot, CONTRIBUTING]
    L --> M[Feature: TextField, Toggle, Avatar]
    M --> O[Dependency upgrades: TypeScript 7, React 19]
    O --> P[Browser test, fix double save]
    P --> R[Feature: SQLite to PostgreSQL 18]
    R --> S{Next}
    S --> T[Roadmap 4: showcase app on simulator]
    S --> U[Roadmap 5: deployment]
```

## Roadmap

The product plan (SwiftUI reference, rebuilt in Ionic) is in [plan.md](plan.md).

| # | Item | Status |
| --- | --- | --- |
| 1 | API authentication for write endpoints | Done |
| 2 | LICENSE, Dependabot, contributing guide | Done (branch protection still to set in GitHub settings) |
| 3 | TextField, Toggle, Avatar components | Done |
| 4 | Showcase app on an iOS simulator | Waiting for the Xcode license to be accepted |
| 5 | Deployment | Waiting for a hosting choice |
