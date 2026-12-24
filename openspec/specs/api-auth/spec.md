# api-auth Specification

## Purpose

Protect theme and token write operations with a shared bearer token while keeping reads public.

## Requirements

### Requirement: Write endpoints require a bearer token
The system SHALL require a valid `Authorization: Bearer <token>` header on every `POST`, `PUT` and `DELETE` under `/api`.

#### Scenario: Missing token
- **WHEN** a client sends a write request without an Authorization header
- **THEN** the response status is 401 and no data changes

#### Scenario: Wrong token
- **WHEN** a client sends a write request with an incorrect token
- **THEN** the response status is 401 and no data changes

#### Scenario: Correct token
- **WHEN** a client sends a write request with the configured token
- **THEN** the request is processed normally

### Requirement: Read endpoints stay public
The system SHALL serve `GET` requests without authentication.

#### Scenario: Anonymous read
- **WHEN** a client requests `GET /api/themes` without a token
- **THEN** the response status is 200

### Requirement: Token must be configured
The system SHALL reject all write requests with status 503 when no token is configured.

#### Scenario: No token configured
- **WHEN** the server runs without `API_TOKEN` and a client sends a write request
- **THEN** the response status is 503
