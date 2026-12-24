# Tasks

## 1. API
- [x] 1.1 Add `apiToken` option to `buildApp` and an `onRequest` hook enforcing bearer auth on write methods under `/api`
- [x] 1.2 Read `API_TOKEN` in `server.ts`; default to `dev-token` only in the `dev` npm script
- [x] 1.3 Add tests for 401 missing, 401 wrong, success, public reads, and 503 when unconfigured; update existing tests to send the token
- [x] 1.4 Verify: `npm run typecheck -w @uikit/api` and `npm test -w @uikit/api`

## 2. Web
- [x] 2.1 Add a token field to the admin header, persisted in `sessionStorage`
- [x] 2.2 Send `Authorization` on write requests in `src/api.ts`
- [x] 2.3 Verify: `npm run build -w @uikit/web`

## 3. Docs
- [x] 3.1 Document `API_TOKEN` in `.env.example`, README, and `.kiro/steering/tech.md`
