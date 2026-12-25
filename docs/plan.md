# Plan: native SwiftUI reference, rebuilt in Ionic

## Summary

The current Ionic UI does not look or move well. The plan is to build each component natively in SwiftUI first, as the quality reference for look and motion, then rebuild the same component in Ionic using the same tokens and motion values, and compare the two side by side.

| Decision | Answer |
| --- | --- |
| Goal | Ship a real app soon |
| Team | One developer, with help from a designer |
| First platform | iPhone |
| Reference stack | Native SwiftUI, chosen for animation quality |
| Rebuilt stack | Ionic, matched against the SwiftUI reference |
| Deferred | Flutter, Android-native, tablet and web layouts |
| Repo | Monorepo: API, token admin, SwiftUI package, Ionic app and specs together |

## Phases

```mermaid
flowchart TD
    P0[Phase 0: Audit the current Ionic app<br/>screens, components, videos of what feels bad] --> P1[Phase 1: Tokens<br/>designer defines colors, type, spacing,<br/>radius and motion tokens]
    P1 --> T1[Phase 2, Tier 1: Components the app screens use]
    T1 --> P3[Phase 3: Rebuild the real screens<br/>in SwiftUI and Ionic]
    P3 --> SHIP[Ship]
    SHIP --> T2[Tier 2: Animation showcase<br/>sheet, swipe rows, shared element,<br/>pull to refresh, skeleton, toast, transitions]
    T2 --> T3[Tier 3: Explore all other UI<br/>time-boxed]
    T3 --> P4[Phase 4: Parity matrix<br/>per-component results and videos]
    T1 -.feeds.-> P4
    T2 -.feeds.-> P4
```

| Phase | Output | Who |
| --- | --- | --- |
| 0. Audit | Screen and component inventory; each problem classified as visual, motion, layout or performance | Developer and designer |
| 1. Tokens | Token set in the database, including motion tokens | Designer |
| 2. Components | Tier 1 first; Tiers 2 and 3 after shipping | Developer |
| 3. Screens | Real app screens built from Tier 1 components | Developer |
| 4. Parity matrix | `docs/parity.md`: match or gap per component, workaround, videos | Developer |

## Per-component loop

Every component goes through the same steps in both stacks.

```mermaid
flowchart TD
    S[Spec<br/>states, layout,<br/>motion tokens] --> N[SwiftUI reference<br/>on iPhone]
    N --> V1[Record video<br/>and measure]
    V1 --> I[Ionic version<br/>same tokens,<br/>same motion values]
    I --> V2[Record the same<br/>interaction]
    V2 --> C{Does Ionic match?}
    C -->|gap| W[Note workaround<br/>or accept the gap]
    C -->|match| D[Done, add to<br/>parity matrix]
    W --> D
```

## Shared tokens

One token source drives both stacks, so a change made by the designer reaches both apps.

```mermaid
flowchart LR
    F[Designer<br/>Figma variables] --> DB[(Token database<br/>colors, type, spacing,<br/>radius, motion)]
    DB --> API[Token API]
    API --> SW[SwiftUI package<br/>springs and durations<br/>used directly]
    API --> IO[Ionic package<br/>CSS variables, JS springs<br/>or CSS easing curves]
    SW --> NA[Native iPhone app]
    IO --> IA[Ionic app]
```

## Component tiers

| Tier | Components | Why |
| --- | --- | --- |
| 1. Ship | Components the existing app screens use | Needed to rebuild the app |
| 2. Animation showcase | Bottom sheet with drag, swipe actions on rows, shared-element transition, pull to refresh, skeleton loading, toast, tab and page transitions | Where native and web differ most |
| 3. Explore | Everything else | Time-boxed, after shipping |

## Expected Ionic gaps (to confirm in Tier 2)

| Area | Expectation |
| --- | --- |
| Fades, slides, scale, staggered lists | Can match closely |
| Gestures that interrupt a running animation | Hard |
| Spring physics under the finger | Close with a JS animation library; plain CSS cannot |
| Haptics | Possible through a Capacitor plugin, wired per interaction |
| Shared-element page transitions | Possible with View Transitions, more work than SwiftUI |

## Monorepo target

```mermaid
flowchart TB
    subgraph native["static-native/ios (native SwiftUI)"]
        DSI[design-system<br/>Swift package]
        IOSS[showcase<br/>component gallery]
        IOSA[chat app<br/>native iPhone, planned]
    end
    subgraph apps
        API[api<br/>tokens and themes]
        WEB[web<br/>token admin]
        ISH[ionic-showcase<br/>component gallery]
        ICH[ionic-chat<br/>messaging UI]
        ION[ionic-app<br/>existing app, planned import]
    end
    subgraph packages
        TOK[tokens<br/>Swift, CSS, motion values, planned]
        DSN[design-system-ionic, planned]
        CON[api-contract]
    end
    SPEC[openspec/specs/components<br/>one spec per component]
    SPEC --> DSI
    SPEC --> DSN
    TOK --> DSI
    TOK --> DSN
    DSI --> IOSS
    DSI --> IOSA
    DSN --> ION
    CON --> API
    CON --> WEB
```

Native iOS projects live under `static-native/ios`. Already built: `static-native/ios/design-system`, `static-native/ios/showcase`, `apps/api`, `apps/web`, `apps/ionic-showcase`, `apps/ionic-chat` and `packages/api-contract`. The rest are planned.

## Open questions

1. Which ships to users first: the native iPhone app or the rebuilt Ionic app?
2. Which repository holds the current Ionic app, so Phase 0 can audit it?
