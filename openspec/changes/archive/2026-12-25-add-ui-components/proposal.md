# Proposal

## Why
The design system ships only Button, Card and Badge. The catalog already lists TextField as beta with no implementation, and common form and identity components are missing.

## What Changes
- iOS package: add `DSTextField`, `DSToggle` and `DSAvatar`, all styled only through `Theme` tokens, and show them in `DesignSystemGallery`.
- Web admin: preview the same three components and list the component catalog from `GET /api/components`.
- DB: migration `002` adds Toggle and Avatar to the catalog and marks TextField stable.

## Capabilities

### New Capabilities
- `component-catalog`: the API lists design system components with a status.
- `ios-components`: SwiftUI components that read every visual value from the active theme.

### Modified Capabilities
None.

## Impact
- Layers: db, web, ios. No HTTP contract change: `ComponentInfo` and `GET /api/components` already exist.
- Out of scope: new tokens, UIKit wrappers, accessibility audit, snapshot tests.
