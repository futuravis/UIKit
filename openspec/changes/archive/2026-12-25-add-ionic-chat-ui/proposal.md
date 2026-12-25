# Proposal

## Why
The SwiftUI-to-Ionic plan needs a realistic multi-screen app, not only a component gallery, to judge navigation, tab behavior and transitions in Ionic. A messaging app with WhatsApp-style screens is a well-known reference for that.

## What Changes
- New workspace `apps/ionic-chat` (version 0.0.1): Ionic React 9 + React Router 7 + Vite, iOS mode, run in the browser on :5176.
- Bottom tab bar with five tabs: Updates, Calls, Communities, Chats (default), Settings. The Chats tab shows the total unread count.
- Screens: chat list with search, filters and swipe actions; conversation with message bubbles, read ticks, composer and a simulated reply; status and channels; communities; call history; settings.
- Conversations open as full-screen pages outside the tabs, so the tab bar hides while chatting.
- Light and dark appearance follow the system setting.
- All data is local mock data. No backend, no WhatsApp logos or trademarks.

## Capabilities

### New Capabilities
- `chat-ui`: tabbed messaging UI screens built with Ionic.

### Modified Capabilities
None.

## Impact
- Layers: web (new Ionic app). No API, DB, contract or iOS changes.
- Out of scope: real messaging, accounts, Capacitor builds, design-system token wiring for this app.
