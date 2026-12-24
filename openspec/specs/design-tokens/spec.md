# Design Tokens Specification

## Purpose
Typed token values (color, spacing, radius, fontSize) validated at the API boundary.

## Requirements

### Requirement: Token value validation
The system SHALL accept hex strings (`#RRGGBB` or `#RRGGBBAA`) for color tokens and non-negative numbers for spacing, radius, and fontSize tokens.

#### Scenario: Valid color update
- **WHEN** a client sets `color.primary` to `#112233`
- **THEN** the response status is 204 and later reads return `#112233`

#### Scenario: Wrong value type
- **WHEN** a client sets a color token to a number, or a numeric token to a hex string
- **THEN** the response status is 400 and the stored value is unchanged

### Requirement: Client fallbacks
Clients SHALL fall back to a bundled default value when a token is missing from a theme.

#### Scenario: Partial theme on iOS
- **WHEN** the iOS package reads a token that the loaded theme lacks
- **THEN** it returns the bundled light-theme value instead of failing
