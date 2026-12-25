# Proposal

## Why
The chat UI (v0.0.1) is phone-only. The goal is one product that also works on iPad and as a web app, with the same screens, data and look, not three separate designs.

## What Changes
- A layout is chosen from the window width: phone under 768 px, tablet 768 to 1199 px, desktop 1200 px and up. It follows live resizing and rotation.
- Tablet: split view. The tab pages show in a left column with the tab bar under it. The conversation fills the right column. Selecting a chat does not leave the list.
- Desktop: a vertical icon rail replaces the tab bar, then the list column, then the conversation.
- Right column shows an empty "Select a chat" state until a chat is opened.
- The selected chat is highlighted in the list. The conversation drops its back button on tablet and desktop.
- Phone behavior is unchanged. Chat state (messages, unread counts) survives a layout change.

## Capabilities

### New Capabilities
- `responsive-layout`: width-based phone, tablet and desktop layouts of the chat UI.

### Modified Capabilities
None.

## Impact
- Layers: `apps/ionic-chat` only. No API, DB, contract or iOS changes.
- Out of scope: native iPad build, keyboard shortcuts, resizable columns, multi-window.
