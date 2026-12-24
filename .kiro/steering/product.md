# Product

This repo is a sample monorepo for an iOS UI toolkit design system.

- Design tokens (color, spacing, radius, fontSize) are grouped into themes and stored in a database.
- The API serves themes. The web admin edits them. The iOS design system package renders SwiftUI components from them.
- Changing a token in the admin must change the look of both the web preview and the iOS gallery with no code change.
