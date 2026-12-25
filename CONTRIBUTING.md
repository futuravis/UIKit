# Contributing

## Setup
Node 22+ (`.nvmrc`) and a running PostgreSQL with databases `uikit` and `uikit_test` are required (see the README). Then:

```sh
npm install
npm run db:seed
npm run dev:api    # terminal 1, uses API_TOKEN=dev-token by default
npm run dev:web    # terminal 2
```

## Before opening a pull request
```sh
npm run typecheck && npm test && npm run build
swift build --package-path static-native/ios/design-system   # and `npm run test:ios` with Xcode
```

## Workflow
New features go through OpenSpec (`openspec/`): propose a change, implement its tasks, then archive it so the specs stay current. Details are in `.kiro/steering/workflow.md`.

## Rules of thumb
- Change the HTTP contract in `packages/api-contract` first, then the API, web, and Swift model together.
- Add schema changes as new numbered files in `apps/api/migrations/`. Do not edit applied migrations.
- Swift components read values through `Theme` accessors only. No hard-coded colors or sizes.
- Do not commit secrets, `.env` files, or databases.
