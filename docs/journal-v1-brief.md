# Journal V1 Brief

This project is evolving from a general chatbot into a private journaling experience. The first version should stay intentionally small: help a user reflect on their day through a short AI-guided text conversation, then save a clean journal entry they can revisit later.

## Product Goal

Build a journaling app where a signed-in user can:

- start a new reflection quickly
- talk with an AI reflection guide through text
- finish the reflection explicitly
- receive an auto-saved journal entry drafted in their own voice
- edit that saved entry afterward
- browse past entries in a simple chronological timeline

## V1 Principles

- The product is a `Journal Experience`, not a generic chat app.
- A `Conversation` is a temporary capture workspace.
- A `Journal Entry` is the durable record the user keeps.
- The `Reflection Guide` helps the user reflect with a short multi-turn exchange.
- The entry should preserve the user's voice rather than rewrite it into AI-authored prose.
- V1 should remain private, simple, and text-first.

## Core V1 Flow

1. The user lands on `Reflection Start`.
2. The app offers a small set of `Starter Prompts`.
3. The user begins a `Text Reflection`.
4. The `Reflection Guide` asks a short sequence of supportive follow-up questions.
5. The user chooses `Finish Reflection`.
6. The app performs `Entry Capture` and saves one `Journal Entry`.
7. The saved entry includes an `Entry Draft` plus minimal `Entry Metadata`.
8. The user can make `Post-Capture Editing` changes.
9. The entry appears in the `Journal Timeline`.

## Included In V1

- Email or existing account-based sign-in
- Private journal entries per user
- Multiple entries per day
- Text-only AI-guided reflection
- Manual entry creation
- Manual editing of saved entries
- Auto-generated short titles
- AI-suggested optional mood labels
- Reverse-chronological timeline browsing

## Explicitly Out Of Scope For V1

- Voice reflection UI and recording
- Audio retention
- Search
- AI insights dashboard
- Pattern summaries shown in the main UI
- Public sharing
- Long coaching-style sessions
- AI assistance inside manual writing mode
- Continuous live entry updates during a conversation

## Domain Model

- `Journal Entry`: the saved canonical reflection record
- `Journal Day`: a day that groups multiple entries
- `Conversation Workspace`: the temporary AI-user exchange before save
- `Reflection Guide`: the AI role that helps shape reflection
- `Entry Draft`: the first saved draft produced from the conversation
- `Manual Entry`: a user-created entry outside AI-guided reflection
- `Journal Timeline`: the user's primary review surface

## Implementation Slices

### Slice 1: Rename the user-facing shell

Replace chat-oriented UI language with journaling language:

- chat -> reflection or journal
- messages -> conversation during capture, entries after save
- visibility -> remove from journal UI
- shared/public concepts -> remove from journal UI

### Slice 2: Add journal data model

Introduce a dedicated journal record that supports:

- user ownership
- body text
- title
- mood
- created at
- updated at
- optional source marker such as `reflection` or `manual`

### Slice 3: Build reflection start screen

Create a default landing experience with:

- warm journaling framing
- starter prompts
- action to begin typing immediately
- secondary access to timeline

### Slice 4: Build text reflection flow

Adapt the current chat flow into a short reflection flow:

- text-only
- short AI follow-ups
- explicit `Finish Reflection` control
- conversation kept as temporary working state

### Slice 5: Capture journal entry on finish

When reflection ends:

- generate the entry draft
- generate a short title
- suggest an optional mood label
- save one journal entry
- show the saved entry instead of the full conversation history

### Slice 6: Build timeline and entry editor

Create:

- reverse-chronological timeline
- entry detail view
- post-capture editing
- manual entry creation and editing

## Open Later

These are valid next-phase ideas, but not part of the initial cut:

- voice reflection
- reflection memory surfaced in UI
- search
- reminders
- streaks
- tags and themes
- AI insights and summaries
