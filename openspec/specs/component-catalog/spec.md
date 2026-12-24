# component-catalog Specification

## Purpose

Expose which design system components exist and how stable each one is, so clients can show or gate them.

## Requirements

### Requirement: Component catalog listing
The system SHALL return every catalog component with its name, description and status (`stable`, `beta` or `deprecated`), ordered by name.

#### Scenario: Catalog contents
- **WHEN** a client requests `GET /api/components` on a migrated database
- **THEN** the list contains Avatar, Badge, Button, Card, TextField and Toggle

#### Scenario: Existing databases receive new components
- **WHEN** migrations run against a database created before this change
- **THEN** Toggle and Avatar are added and existing rows are kept
