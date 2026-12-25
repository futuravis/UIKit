# Motion tokens

Motion values live in one file, `apps/ionic-chat/src/motion.ts`, and reach the stylesheets as CSS variables. The numbers are chosen to be portable: the same values drive the SwiftUI app, so the Ionic and native versions can be compared fairly. See [plan.md](plan.md).

## Tokens

| Token | Value | Used by |
| --- | --- | --- |
| `tabSpring` | response 0.42 s, damping fraction 0.8 (settles in 521 ms, overshoots about 1.5% of the distance) | Sliding indicator under the filter tabs |
| `rowDurationMs` | 260 | Each list row fading and sliding in after a tab change |
| `rowStaggerMs` | 28 | Extra delay per row |
| `rowStaggerCap` | 8 | Rows after the eighth start together |

## How a spring becomes CSS

A spring is described like SwiftUI's `.spring(response:dampingFraction:)`: `response` is the period of the undamped oscillation, `dampingFraction` 1 means no overshoot and lower values bounce. `springCss()` samples that model 48 times and emits a CSS `linear()` easing plus the settle time, published as `--spring-tab` and `--spring-tab-duration`. `linear()` can overshoot past 1, which draws the bounce.

Browsers without `linear()` easing use a cubic-bezier approximation (`@supports` fallback in `theme.css`).

## Behavior rules

- The indicator never animates on first paint. It appears under the selected tab and transitions only after that.
- The list entrance plays when the tab changes, not on first load and not while typing in search. It slides from the side of travel: from the right when moving to a later tab, from the left to an earlier one.
- With `prefers-reduced-motion: reduce`, nothing animates and state changes are instant.
- New animations take their durations and springs from `motion.ts`. Do not hard-code them in CSS, apart from the fallback curve.

## SwiftUI equivalents

These map one to one. They are written down for the native chat screens that do not exist yet, and have not been compiled.

```swift
// Sliding indicator: same spring
.animation(.spring(response: 0.42, dampingFraction: 0.8), value: selectedFilter)

// Row entrance: 260 ms ease-out, 28 ms stagger per row (capped at 8), slide from the direction of travel
.transition(.move(edge: movingForward ? .trailing : .leading).combined(with: .opacity))
```

## Measured on the Ionic app

Sampled every animation frame in Chromium: the indicator passes through 14 intermediate frames moving between the first and last tab, overshoots by about 3.4 px on a 232 px move, and settles in 525 ms against the 521 ms the token predicts.
