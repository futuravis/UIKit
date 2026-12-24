# Design

## Context
Components live in `packages/design-system-ios/Sources/DesignSystem/Components` and read tokens through `@Environment(\.dsTheme)`. The web preview in `apps/web/src/App.tsx` mirrors them with inline styles from the same tokens.

## Goals / Non-Goals
**Goals:** three more components consistent with the existing ones; catalog data stays accurate for existing databases.
**Non-Goals:** new tokens, platform-specific polish, UIKit wrappers.

## Decisions
- **Reuse existing tokens.** Colors: primary, surface, border, danger, textPrimary, textSecondary. No new token names, so the contract and seeded themes stay unchanged.
- **Migration `002` instead of editing the seed only.** `seed` uses `INSERT OR IGNORE`, so existing databases would never receive new rows. A numbered migration updates them and fresh databases too.
- **Initials logic is a static function** (`DSAvatar.initials(from:)`) so it is testable without rendering.
- **System `Toggle` with `.tint(primary)`** instead of a custom switch, to keep native behavior and accessibility.

## Risks / Trade-offs
- The SwiftUI views are compile-checked on macOS only. Rendering on iOS is unverified without Xcode.
