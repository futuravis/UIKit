# ionic-components Specification

## Purpose

Ionic versions of the design system components that take every visual value from the active theme, for comparison with the SwiftUI reference.

## Requirements

### Requirement: Token-driven Ionic gallery
The Ionic showcase SHALL render Button, Card, Badge, TextField, Toggle and Avatar using colors, spacing, radii and font sizes from the theme returned by the API.

#### Scenario: Theme from the API
- **WHEN** the API serves the `dark` theme and the user selects Dark
- **THEN** the gallery background, surfaces, text and primary color use that theme's token values

#### Scenario: API unreachable
- **WHEN** the API cannot be reached
- **THEN** the gallery renders with the bundled light theme and shows an offline notice

### Requirement: Avatar initials match iOS
The Ionic avatar SHALL derive initials with the same rule as the iOS package: up to two uppercase initials from the first two words, or "?" when the name is blank.

#### Scenario: Two-word name
- **WHEN** the name is "Siva Ram"
- **THEN** the avatar shows "SR"

#### Scenario: Blank name
- **WHEN** the name is empty or whitespace
- **THEN** the avatar shows "?"
