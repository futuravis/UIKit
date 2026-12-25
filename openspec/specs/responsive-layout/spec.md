# responsive-layout Specification

## Purpose

One chat UI that adapts to phone, tablet and desktop widths without changing its screens, data or visual style.

## Requirements

### Requirement: Layout follows window width
The app SHALL use the phone layout below 768 px, the tablet layout from 768 px to 1199 px, and the desktop layout from 1200 px, and SHALL switch when the window is resized or rotated.

#### Scenario: Phone
- **WHEN** the window is 393 px wide
- **THEN** the footer tab bar is shown and conversations open full screen

#### Scenario: Resize keeps state
- **WHEN** the window is resized across a breakpoint after a message was sent
- **THEN** the message, unread counts and the open chat are unchanged

### Requirement: Tablet split view
On tablet widths the app SHALL show the tab pages in a left column with the tab bar beneath it, and the open conversation in a right column.

#### Scenario: Open a chat without leaving the list
- **WHEN** the user selects a chat in the list
- **THEN** the conversation appears in the right column, the list and tab bar stay visible, and the selected chat is highlighted

#### Scenario: Nothing selected
- **WHEN** no chat is open
- **THEN** the right column shows a "Select a chat" message

### Requirement: Desktop three-column layout
On desktop widths the app SHALL show a vertical rail with the same five destinations as the footer tabs, then the list column, then the conversation column.

#### Scenario: Rail navigation
- **WHEN** the user selects Calls in the rail
- **THEN** the list column shows the calls and the conversation column is unchanged

### Requirement: Conversation isolation
Switching from one chat to another SHALL NOT carry over unsent text.

#### Scenario: Draft stays with its chat
- **WHEN** the user types in one chat and then opens another
- **THEN** the composer of the second chat is empty
