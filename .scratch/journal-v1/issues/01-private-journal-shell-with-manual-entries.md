Status: ready-for-agent

# Private journal shell with manual entries

## Parent

- [PRD](../PRD.md)

## What to build

Create the first working Journal Experience by reshaping the current chat-oriented shell into a private journal product with a usable baseline workflow even before AI-guided reflection is added.

This slice should deliver a journaling-first landing experience, journaling language in the primary interface, a private Journal Timeline browsed by recency, and a Manual Entry path that lets a signed-in user create and edit Journal Entries directly without the Reflection Guide. The result should already feel like a simple personal journal rather than a chatbot template.

The saved record should follow the Journal Entry model rather than exposing generic chat concepts in the user-facing flow. Journal Privacy should be enforced as a core rule, and public/share visibility controls should not appear in the journal experience.

## Acceptance criteria

- [ ] A signed-in user sees journaling-oriented language and framing in the main product flow instead of generic chat wording.
- [ ] The default landing experience supports Reflection Start and also gives access to a reverse-chronological Journal Timeline.
- [ ] A signed-in user can create a Manual Entry and later edit that saved Journal Entry through Manual Writing.
- [ ] Journal Entries shown in the timeline are private to the owning user and do not expose sharing or visibility controls.
- [ ] The slice is verifiable end-to-end through the UI and persistence layers.

## Blocked by

None - can start immediately
