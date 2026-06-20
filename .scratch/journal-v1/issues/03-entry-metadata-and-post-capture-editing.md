Status: ready-for-agent

# Entry metadata and post-capture editing

## Parent

- [PRD](../PRD.md)

## What to build

Enrich the saved Journal Entry lifecycle so captured reflections are more useful to revisit and easier for the user to refine.

This slice should add the minimal Entry Metadata for v1: timestamped Journal Entries with auto-generated short titles and AI-suggested optional mood labels. It should also support Post-Capture Editing so a saved Entry Draft can be revised after Entry Capture without reopening the reflection conversation.

The timeline should support multiple Journal Entries within the same Journal Day while remaining reverse chronological and easy to scan. The result should make saved entries feel stable, lightweight, and user-controlled.

## Acceptance criteria

- [ ] A Journal Entry created from reflection includes an auto-generated short title.
- [ ] A Journal Entry created from reflection can include an AI-suggested optional mood label.
- [ ] A user can edit a saved Journal Entry after Entry Capture without re-entering the reflection conversation flow.
- [ ] The Journal Timeline supports multiple Journal Entries on the same Journal Day and continues to sort by recency.
- [ ] Tests cover metadata creation and post-capture editing behavior without over-specifying generated wording.

## Blocked by

- [02-guided-text-reflection-to-saved-journal-entry](./02-guided-text-reflection-to-saved-journal-entry.md)
