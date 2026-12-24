# Proposal

## Why
The repo is public and the API accepts unauthenticated `POST`, `PUT` and `DELETE` requests. Anyone who can reach a running server can change or delete themes.

## What Changes
- Write endpoints require `Authorization: Bearer <token>`. Read endpoints stay open so iOS and web clients can fetch themes without credentials.
- The token comes from the `API_TOKEN` environment variable. When it is not set, write endpoints respond 503 instead of silently allowing writes.
- The web admin gets a token field, kept in `sessionStorage` and sent with write requests.
- `npm run dev:api` uses `dev-token` when `API_TOKEN` is unset, so local development works without setup.

## Capabilities

### New Capabilities
- `api-auth`: bearer token protection for write endpoints.

### Modified Capabilities
None.

## Impact
- Layers: api, web. No DB, contract, or iOS changes (iOS only reads).
- Out of scope: user accounts, roles, token rotation, rate limiting, OAuth.
