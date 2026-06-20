Status: ready-for-agent

# Journal hardening and regression coverage

## Parent

- [PRD](../PRD.md)

## What to build

Harden the Journal Experience so the v1 behavior is protected against regressions and leftover chatbot behaviors do not leak into the journaling flow.

This slice should verify and reinforce Journal Privacy, remove or hide remaining public/share/visibility-oriented behaviors from the journal path, and add end-to-end and persistence coverage around the core reflection lifecycle and manual journaling behavior. It should also ensure the application foundations remain compatible with later growth such as Voice Reflection and Reflection Memory without introducing those features now.

The emphasis here is on observable product behavior: a private journaling flow, a durable Journal Entry model, and stable timeline/history semantics.

## Acceptance criteria

- [ ] The journal-facing experience does not expose public sharing or generic visibility controls.
- [ ] Automated coverage verifies private user ownership of Journal Entries and prevents cross-user journal access.
- [ ] Automated coverage verifies the core lifecycle from Reflection Start to saved Journal Entry in the Journal Timeline.
- [ ] Automated coverage verifies Manual Entry and Post-Capture Editing behavior.
- [ ] The resulting system preserves the v1 journal model cleanly without introducing out-of-scope search, insights, or voice behavior.

## Blocked by

- [01-private-journal-shell-with-manual-entries](./01-private-journal-shell-with-manual-entries.md)
- [02-guided-text-reflection-to-saved-journal-entry](./02-guided-text-reflection-to-saved-journal-entry.md)
- [03-entry-metadata-and-post-capture-editing](./03-entry-metadata-and-post-capture-editing.md)
