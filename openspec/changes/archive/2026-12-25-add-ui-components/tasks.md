# Tasks

## 1. DB and API
- [x] 1.1 Add `apps/api/migrations/002_more_components.sql` (insert Toggle and Avatar, set TextField stable)
- [x] 1.2 Update `seed.ts` component list to match
- [x] 1.3 Update API test to expect six components
- [x] 1.4 Verify: `npm run typecheck && npm test`

## 2. iOS package
- [x] 2.1 Add `DSTextField`, `DSToggle`, `DSAvatar`
- [x] 2.2 Show them in `DesignSystemGallery`
- [x] 2.3 Add avatar initials tests
- [x] 2.4 Verify: `swift build --package-path packages/design-system-ios` and a compiled assertion check of initials

## 3. Web
- [x] 3.1 Preview TextField, Toggle and Avatar in the admin
- [x] 3.2 List the component catalog from the API
- [x] 3.3 Verify: `npm run build -w @uikit/web`
