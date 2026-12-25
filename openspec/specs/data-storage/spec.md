# data-storage Specification

## Purpose

Define how the API connects to PostgreSQL, applies schema migrations, and seeds initial data.

## Requirements

### Requirement: PostgreSQL connection from configuration
The API SHALL connect to the PostgreSQL database given by `DATABASE_URL`, defaulting to `postgres://localhost:5432/uikit` for local development.

#### Scenario: Server start
- **WHEN** the server starts with a reachable `DATABASE_URL`
- **THEN** it applies pending migrations and begins serving requests

#### Scenario: Unreachable database
- **WHEN** the server starts and the database cannot be reached
- **THEN** it exits with a non-zero status and an error message instead of serving requests

### Requirement: Ordered, idempotent migrations
The system SHALL apply each SQL file in `apps/api/migrations` exactly once, in filename order, each in its own transaction.

#### Scenario: Re-running migrations
- **WHEN** migrations run against an up-to-date database
- **THEN** no file is applied again and the command reports the database is up to date

#### Scenario: Concurrent starts
- **WHEN** two processes run migrations at the same time
- **THEN** each migration is still applied once

#### Scenario: Failing migration
- **WHEN** a migration file fails partway
- **THEN** none of its statements are kept and it is not recorded as applied

### Requirement: Idempotent seed
The seed command SHALL insert the default themes and component catalog without duplicating or overwriting existing rows.

#### Scenario: Seeding twice
- **WHEN** the seed command runs on an already seeded database
- **THEN** row counts are unchanged and edited token values are kept
