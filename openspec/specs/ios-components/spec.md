# ios-components Specification

## Purpose

SwiftUI components for the iOS design system that take all colors, spacing, radii and font sizes from the active theme.

## Requirements

### Requirement: Form and identity components
The iOS package SHALL provide `DSTextField`, `DSToggle` and `DSAvatar`, each styled only through `Theme` accessors.

#### Scenario: Theme change restyles components
- **WHEN** the active theme changes from light to dark
- **THEN** all three components render with the new theme's tokens without code changes

#### Scenario: Text field error state
- **WHEN** `DSTextField` is given an error message
- **THEN** the border and message use the theme's danger color

### Requirement: Avatar initials
`DSAvatar` SHALL show up to two uppercase initials taken from the first letters of the first two words of the name.

#### Scenario: Two-word name
- **WHEN** the name is "Siva Ram"
- **THEN** the initials are "SR"

#### Scenario: Empty name
- **WHEN** the name is empty or whitespace
- **THEN** the initials are "?"
