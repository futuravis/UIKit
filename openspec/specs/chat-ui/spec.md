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
