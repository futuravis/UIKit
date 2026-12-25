# Proposal

## Why
The mobile UI should follow the current iOS design language. iOS 26 introduced Liquid Glass and iOS 27 retuned it; the chat app still uses the older flat bars.

## What Changes
- Floating glass tab bar: a capsule above the content, with a glass pill behind the selected tab. It minimizes when the user scrolls down and restores on scroll up.
- Toolbar buttons grouped on shared glass capsules; back button on its own glass circle.
- iOS 27 material: stronger background diffusion, darker edge, brighter top and bottom highlights.
- iOS 27 transparency slider in Settings (ultraclear to fully tinted, midpoint default), saved on the device.
- Uniform, softly faded top toolbar over scrolling content.
- Floating glass composer in conversations; glass filter chips and search fields.
- Reduce Transparency switches glass to solid surfaces; Increase Contrast strengthens edges.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `chat-ui`: adds the Liquid Glass appearance requirements.

## Impact
- Layers: web (apps/ionic-chat styles and a small helper module). No API, DB or iOS changes.
- Out of scope: true lens refraction (browsers only blur and saturate), glass toggles while dragging, app icons.
