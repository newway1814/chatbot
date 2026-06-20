Status: ready-for-agent

# Guided text reflection to saved journal entry

## Parent

- [PRD](../PRD.md)

## What to build

Add the first AI-guided reflection flow as a complete vertical slice from Reflection Start through durable saved history.

This slice should let a signed-in user choose a Starter Prompt, enter a Text Reflection with the Reflection Guide, experience a short multi-turn reflective conversation, and explicitly choose Finish Reflection. Finish Reflection should trigger Entry Capture and create exactly one saved Journal Entry that becomes visible in the Journal Timeline.

The Conversation should remain a temporary Conversation Workspace used during capture. After finishing, the durable artifact the user revisits is the Journal Entry, not the raw conversation transcript. The Reflection Guide should preserve Journal Voice and stay within a short reflection depth rather than behaving like a long coaching session.

## Acceptance criteria

- [ ] A signed-in user can start a Text Reflection from Reflection Start using a Starter Prompt.
- [ ] The Reflection Guide conducts a short guided conversation rather than an open-ended generic chat.
- [ ] The user can explicitly choose Finish Reflection to end the Conversation Workspace.
- [ ] Finish Reflection creates one saved Journal Entry that appears in the Journal Timeline.
- [ ] The saved history shown to the user is the Journal Entry rather than the raw conversation transcript.

## Blocked by

- [01-private-journal-shell-with-manual-entries](./01-private-journal-shell-with-manual-entries.md)
