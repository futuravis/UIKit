# Spec Delta

## ADDED Requirements

### Requirement: Floating glass tab bar
The tab bar SHALL float above the content as a glass capsule inset from the screen edges, with content scrolling underneath, and SHALL minimize while the user scrolls down a tab's content.

#### Scenario: Content under the bar
- **WHEN** a tab's list is longer than the screen
- **THEN** the last row can be scrolled fully above the floating tab bar

#### Scenario: Minimize on scroll
- **WHEN** the user scrolls down a tab's content
- **THEN** the tab bar minimizes, and it restores when the user scrolls up or returns to the top

### Requirement: Transparency setting
The app SHALL offer a Liquid Glass transparency control from ultraclear to fully tinted, default to the midpoint, apply changes immediately, and keep the choice after reload.

#### Scenario: Change and reload
- **WHEN** the user moves the control to fully tinted and reloads the app
- **THEN** glass surfaces are rendered fully tinted

### Requirement: Accessible glass
Glass surfaces SHALL become solid when the system requests reduced transparency.

#### Scenario: Reduce Transparency
- **WHEN** the system reports prefers-reduced-transparency
- **THEN** glass surfaces use an opaque background without blur
