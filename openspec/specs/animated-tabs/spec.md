# animated-tabs Specification

## Purpose

A tab row whose selection indicator moves smoothly and whose content changes with a short entrance animation, usable with keyboard and screen readers.

## Requirements

### Requirement: Sliding indicator
The tab row SHALL show one indicator behind the selected tab and SHALL move it to the newly selected tab with a spring animation.

#### Scenario: Select another tab
- **WHEN** the user selects a different tab
- **THEN** the indicator travels to that tab's position and width, and the previously selected tab loses its highlight

#### Scenario: First paint
- **WHEN** the row first appears
- **THEN** the indicator is already under the selected tab, without animating from the left edge

#### Scenario: Layout change
- **WHEN** the window is resized so tab positions change
- **THEN** the indicator follows the selected tab without a lingering offset

#### Scenario: Selection survives a screen rebuild
- **WHEN** the window crosses a layout breakpoint, which rebuilds the Chats screen
- **THEN** the selected filter and the search text are unchanged

#### Scenario: Hidden at first layout
- **WHEN** the row is first laid out while its page is still hidden and has no width
- **THEN** no indicator is drawn until the tabs have a real size, and it then appears in place without growing

### Requirement: Content entrance
When the selected tab changes, the list below SHALL re-enter with a short staggered fade that slides in from the direction of travel: from the right when moving to a later tab, from the left when moving to an earlier one.

#### Scenario: No animation on first load
- **WHEN** the screen first loads
- **THEN** the list appears without the entrance animation

#### Scenario: Search does not replay it
- **WHEN** the user types in the search field
- **THEN** the list updates without replaying the entrance animation

### Requirement: Tab semantics
The tab row SHALL expose `tablist` and `tab` roles with `aria-selected`, SHALL have a single tab stop, and SHALL change selection with the Left, Right, Home and End keys.

#### Scenario: Arrow key
- **WHEN** focus is on a tab and the user presses Right Arrow
- **THEN** the next tab is selected and focused, wrapping from the last to the first

### Requirement: Reduced motion
When the user prefers reduced motion, the indicator and list SHALL change state without animation.

#### Scenario: Reduced motion on
- **WHEN** the system setting for reduced motion is on and the user selects another tab
- **THEN** the indicator is at the new position immediately
