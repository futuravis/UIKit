# Proposal

## Why
The filter tabs under Chats (All, Unread, Favourites, Groups) switch with no motion, so the change in content is abrupt. Motion is the focus of the SwiftUI-vs-Ionic comparison in docs/plan.md, and this is the first animated component.

## What Changes
- A highlight pill slides between the tabs on a spring instead of jumping.
- The list under the tabs re-enters with a short staggered fade and a slide from the side the user moved toward.
- The tabs become real tabs: `role="tab"` buttons in a `tablist`, arrow keys, Home and End, and a roving tab stop.
- Motion values live in one place (`src/motion.ts`) as named tokens. The spring is expressed as `response` and `dampingFraction`, the same two numbers SwiftUI's `.spring(response:dampingFraction:)` takes, and is converted to a CSS `linear()` easing.
- Users who prefer reduced motion get no animation.

## Capabilities

### New Capabilities
- `animated-tabs`: animated, keyboard-accessible tab row with a sliding indicator.

### Modified Capabilities
None.

## Impact
- Layers: `apps/ionic-chat` only. No API, DB, contract or iOS changes.
- Out of scope: animating the footer tab bar and rail, exit animations for removed rows, the SwiftUI implementation, gesture-driven (swipe between tabs) transitions.
