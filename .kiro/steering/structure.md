# Structure

npm workspaces for TypeScript. The Swift package and iOS app sit outside the npm workspaces.

| Path | Role |
| --- | --- |
| `packages/api-contract` | zod schemas and types shared by the API and web. Source of truth for the HTTP contract. |
| `apps/api` | Fastify API. `migrations/` holds ordered SQL files. `src/repo.ts` holds all SQL. `src/app.ts` holds routes only. |
| `apps/web` | Vite + React admin. Talks to the API through `src/api.ts`, which parses responses with the contract. |
| `static-native/ios/design-system` | Swift package: `Theme` models, `ThemeClient`, `ThemeStore`, `DS*` components (Button, Card, Badge, TextField, Toggle, Avatar). |
| `static-native/ios/showcase` | XcodeGen spec and app source. The `.xcodeproj` is generated, not committed. |
| `apps/ionic-chat` | Ionic React 9 + React Router 7 messaging UI, one product in three layouts chosen by width (`src/layout.ts`: phone under 768, tablet 768 to 1199, desktop 1200+). Phone: `IonRouterOutlet` + `IonTabs` in `App.tsx`; `/chat/:id` sits outside the tabs so the tab bar hides. Tablet and desktop: `WideShell.tsx` renders the tab page in a left column (tab bar under it, or a rail on desktop, `components/NavBars.tsx`) and the conversation in the right column, using plain `Routes` with no `IonRouterOutlet`. Destinations live in `src/nav.ts`; change them there for all three layouts. `ChatPage` keys its conversation by chat id so drafts and timers never leak between chats. The list filter and search text live in the store (not in `ChatsPage`), because crossing a layout breakpoint rebuilds the screen. Motion values (springs, durations) live in `src/motion.ts` and are documented in `docs/motion.md`; new animations use those tokens. The filter tabs are `components/AnimatedTabs.tsx`: chip background layer, sliding pill, then label, so glass styling goes on `.chip-bg`. State in `src/store.tsx` (actions must stay referentially stable), helpers in `src/lib.ts`, mock data in `src/data.ts`. Liquid Glass (iOS 26/27 look): `src/glass.css` holds the material tokens and surfaces (floating capsule tab bar on phone only, minimize on scroll, grouped toolbar buttons, faded top edge, floating composer); `src/glass.ts` holds the transparency slider value (0 to 1, midpoint default, localStorage) and the minimize-on-scroll hook. Glass surfaces read `--glass-fill`, `--glass-blur`, `--glass-edge`, `--glass-highlight`; Reduce Transparency forces them solid. Browsers blur and saturate but cannot refract, so the glass is an approximation. |
| `apps/ionic-showcase` | Ionic React 9 + Vite gallery of the same components. `src/tokens.ts` maps theme tokens to Ionic CSS variables and `--ds-*` variables. iOS mode on every platform. Record SwiftUI vs Ionic differences in `docs/parity.md`. |
| `openspec/` | Specs (current behavior) and changes (proposed work). |

Rules:
- Native projects live under `static-native/<platform>/` (today `static-native/ios/design-system` and `static-native/ios/showcase`; Android would be `static-native/android/`). They are not npm workspaces. Their paths appear in `package.json` (`test:ios`), `.github/workflows/ci.yml`, `.github/dependabot.yml` and `project.yml`; update all of them if a native project moves.
- Change the HTTP contract in `packages/api-contract` first, then the API, web, and Swift `Theme` model together.
- Schema changes are new numbered files in `apps/api/migrations/`. Never edit an applied migration.
- Swift components read values only through `Theme` accessors. No hard-coded colors or sizes.
