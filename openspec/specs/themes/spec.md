# Themes Specification

## Purpose
Named sets of design tokens that clients fetch and administrators edit through the API.

## Requirements

### Requirement: List and read themes
The system SHALL expose all themes and the full token set of each theme.

#### Scenario: List themes
- **WHEN** a client requests `GET /api/themes`
- **THEN** the response contains each theme's name and whether it is the default

#### Scenario: Unknown theme
- **WHEN** a client requests a theme that does not exist
- **THEN** the response status is 404

### Requirement: Create and delete themes
The system SHALL allow creating a theme, optionally copying another theme's tokens, and deleting a non-default theme.

#### Scenario: Copy an existing theme
- **WHEN** a client posts a new theme name with `copyFrom` set to an existing theme
- **THEN** the new theme contains the same tokens as the source

#### Scenario: Duplicate name
- **WHEN** a client creates a theme whose name already exists
- **THEN** the response status is 409

#### Scenario: Default theme protected
- **WHEN** a client deletes the default theme
- **THEN** the response status is 409 and the theme remains
