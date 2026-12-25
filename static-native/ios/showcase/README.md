# iOS Showcase

Thin app that renders `DesignSystemGallery` from `static-native/ios/design-system` with themes loaded from the API.

```sh
brew install xcodegen
cd static-native/ios/showcase && xcodegen generate && open Showcase.xcodeproj
npm run db:seed && npm run dev:api   # from the repo root, in another terminal
```

Set the `API_URL` environment variable in the Xcode scheme to point at a different server.
The generated `Showcase.xcodeproj` is not committed.
