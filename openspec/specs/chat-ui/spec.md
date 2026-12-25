# chat-ui Specification

## Purpose

Tabbed messaging screens in Ionic, used to evaluate navigation, tabs and transitions against native apps.

## Requirements

### Requirement: Footer tab navigation
The app SHALL show a bottom tab bar with Updates, Calls, Communities, Chats and Settings, open on Chats, and keep a separate navigation stack per tab.

#### Scenario: Default tab
- **WHEN** the app opens at `/`
- **THEN** it shows the Chats tab with the Chats tab button selected

#### Scenario: Unread count
- **WHEN** chats have unread messages
- **THEN** the Chats tab button shows the total unread count

### Requirement: Chat list
The chat list SHALL show pinned chats first, then the rest by most recent, and SHALL filter by search text and by the All, Unread, Favourites and Groups filters.

#### Scenario: Unread filter
- **WHEN** the user selects Unread
- **THEN** only chats with at least one unread message are listed

#### Scenario: Search
- **WHEN** the user types part of a chat name or last message
- **THEN** only matching chats are listed, ignoring case

### Requirement: Conversation
Opening a chat SHALL show a full-screen conversation without the tab bar, with incoming and outgoing bubbles, and SHALL append a sent message to the conversation.

#### Scenario: Send a message
- **WHEN** the user types text and taps send
- **THEN** the message appears as an outgoing bubble and the composer clears

#### Scenario: Empty message
- **WHEN** the composer is empty or whitespace
- **THEN** the send button is replaced by the microphone button and nothing is sent

### Requirement: Floating glass tab bar
The tab bar SHALL float above the content as a glass capsule inset from the screen edges, with content scrolling underneath, and SHALL minimize while the user scrolls down a tab's content.

#### Scenario: Content under the bar
- **WHEN** a tab's list is longer than the screen
- **THEN** the last row can be scrolled fully above the floating tab bar

#### Scenario: Minimize on scroll
- **WHEN** the user scrolls down a tab's content
- **THEN** the tab bar minimizes, and it restores when the user scrolls up or returns to the top

### Requirement: Transparency setting
The app SHALL offer a Liquid Glass transparency control from ultraclear to fully tinted, default to the midpoint, apply changes immediately, and keep the choice after reload.

#### Scenario: Change and reload
- **WHEN** the user moves the control to fully tinted and reloads the app
- **THEN** glass surfaces are rendered fully tinted

### Requirement: Accessible glass
Glass surfaces SHALL become solid when the system requests reduced transparency.

#### Scenario: Reduce Transparency
- **WHEN** the system reports prefers-reduced-transparency
- **THEN** glass surfaces use an opaque background without blur
