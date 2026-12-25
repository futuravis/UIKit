# Proposal

## Why
The plan (docs/plan.md) builds each component in SwiftUI as the reference and rebuilds it in Ionic for side-by-side comparison. There is no Ionic app in the repo yet.

## What Changes
- New workspace `apps/ionic-showcase`: Ionic React 9 + Vite + TypeScript, run in the browser.
- One gallery screen with the six existing components built from Ionic parts: Button, Card, Badge, TextField, Toggle, Avatar.
- Theme tokens come from `GET /api/themes/:name` and are mapped to Ionic CSS variables, so a token edited in the admin restyles the Ionic gallery after a reload or theme switch.
- Light and dark theme switch, like the iOS showcase.
- When the API is unreachable, the gallery uses a bundled copy of the light theme and shows an offline badge.

## Capabilities

### New Capabilities
- `ionic-components`: Ionic versions of the design system components, styled only through theme tokens.

### Modified Capabilities
None.

## Impact
- Layers: web (new Ionic app). No API, DB, contract or iOS changes.
- Out of scope: Capacitor (iOS and Android builds), custom animations, the existing Ionic app import, the shared `packages/tokens` generator.
