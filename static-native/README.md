# static-native

Native projects, built first as the static UI reference: screens and components with no custom animation yet. The Ionic apps in `apps/` are rebuilt to match these. See [docs/plan.md](../docs/plan.md).

```
static-native/
  ios/
    design-system/   Swift package: Theme models, ThemeClient, ThemeStore, SwiftUI components
    showcase/        SwiftUI app that renders the component gallery with themes from the API
```

Native Android would go in `static-native/android/`. It does not exist yet.

## Build and test

Requires Xcode. From the repo root:

```sh
# Swift package: build and unit tests
swift build --package-path static-native/ios/design-system
npm run test:ios

# Showcase app (generates the Xcode project from project.yml)
brew install xcodegen
cd static-native/ios/showcase
xcodegen generate
xcodebuild -project Showcase.xcodeproj -scheme Showcase \
  -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

The API must be running (`npm run db:seed && npm run dev:api`) for the app to load themes. Without it the app shows the bundled light theme.
