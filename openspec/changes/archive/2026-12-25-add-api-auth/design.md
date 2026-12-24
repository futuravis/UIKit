# Design

## Context
Fastify routes are defined in `apps/api/src/app.ts`. The web admin calls the API through `apps/web/src/api.ts`.

## Goals / Non-Goals
**Goals:** simple protection suitable for a single-admin public sample, with no new dependencies.
**Non-Goals:** multi-user auth, sessions, token storage in the database.

## Decisions
- **Shared static token from env.** Alternative: JWT or sessions. Rejected because there is one admin and no user table.
- **Fastify `onRequest` hook** scoped by method (not `GET`/`HEAD`/`OPTIONS`) and path prefix `/api`. One place to enforce, so new write routes are protected by default.
- **Constant-time comparison** by hashing both values with SHA-256 and using `crypto.timingSafeEqual`, so length differences do not leak.
- **503 when unconfigured** (fail closed) instead of allowing writes.
- **`buildApp(db, { apiToken })`** takes the token as an option so tests do not touch `process.env`.
- **Web stores the token in `sessionStorage`**, not `localStorage` or the bundle, so it clears when the tab closes.

## Risks / Trade-offs
- A shared token has no per-user audit trail. Acceptable for this scope.
- Over plain HTTP the token is readable on the wire. Deployment must use HTTPS.
