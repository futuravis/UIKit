# Tasks

## 1. Motion tokens
- [x] 1.1 `motion.ts`: spring model (response, dampingFraction) to CSS `linear()` easing and duration; named tokens; apply as CSS variables at startup
- [x] 1.2 Unit tests for the spring conversion

## 2. Component
- [x] 2.1 `AnimatedTabs`: tablist semantics, keyboard, sliding indicator, resize-aware
- [x] 2.2 Use it for the Chats filters; directional staggered list entrance, off on first load and for search
- [x] 2.3 Styles with a cubic-bezier fallback when `linear()` is unsupported, and reduced-motion handling

## 3. Verify
- [x] 3.1 `npm run typecheck`, `npm test`, `npm run build`
- [x] 3.2 Browser: indicator animates and lands on the target, keyboard works, reduced motion jumps, existing phone, tablet and desktop checks still pass

## 4. Docs
- [x] 4.1 `docs/motion.md` with the tokens and the SwiftUI equivalents; steering update; commit on `Version_0.0.1`
