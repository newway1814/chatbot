# Journal V1 PRD

## Problem Statement

The current product is a general chatbot template, but the desired experience is a private journaling app. A user should be able to reflect on their day with AI support, preserve that reflection as a durable Journal Entry, and revisit past entries later without the product feeling like a generic chat interface.

The current experience exposes chat-oriented concepts such as messages, chats, and visibility, which do not match the Journal Experience the user wants to create. The first version also needs to stay intentionally simple so the core journaling loop can be validated before adding voice, search, analytics, or richer memory features.

## Solution

Turn the product into a private, text-first Journal Experience centered on a short AI-guided reflection flow.

The user lands in Reflection Start, chooses from a small set of Starter Prompts, and begins a Text Reflection with the Reflection Guide. The Reflection Guide asks a few supportive follow-up questions, then the user explicitly chooses Finish Reflection. At that point, the system performs Entry Capture, creates one Journal Entry with an Entry Draft in the user's Journal Voice, adds minimal Entry Metadata, and saves it to the Journal Timeline. The user can then make Post-Capture Editing changes or create a Manual Entry separately.

The initial version should prioritize:

- private, user-owned Journal Entries
- a short guided reflection flow
- one stable saved entry per finished reflection
- a simple reverse-chronological Journal Timeline
- manual writing and editing as a non-AI path

## User Stories

1. As a signed-in user, I want the app to feel like a journal instead of a generic chatbot, so that the experience matches the emotional purpose of reflection.
2. As a signed-in user, I want to start a new reflection immediately from the default landing experience, so that I can capture my thoughts while they are fresh.
3. As a signed-in user, I want to choose from a small set of Starter Prompts, so that I have help beginning a reflection without facing a blank screen.
4. As a signed-in user, I want to type about my day to the Reflection Guide, so that I can process what happened in a conversational way.
5. As a signed-in user, I want the Reflection Guide to ask short supportive follow-up questions, so that I can reflect more deeply without entering a long coaching session.
6. As a signed-in user, I want the reflection flow to stay short, so that journaling feels light enough to do regularly.
7. As a signed-in user, I want to explicitly choose Finish Reflection, so that I control when the reflection becomes a saved Journal Entry.
8. As a signed-in user, I want a finished reflection to create one saved Journal Entry, so that the durable record is clear and stable.
9. As a signed-in user, I want the saved Journal Entry to preserve my Journal Voice, so that the journal still feels like it belongs to me.
10. As a signed-in user, I want the AI to draft the entry for me after the reflection, so that journaling remains low friction.
11. As a signed-in user, I want the AI to generate a short title for the saved entry, so that the Journal Timeline is easier to scan.
12. As a signed-in user, I want the AI to suggest an optional mood label, so that I get a bit of emotional structure without extra work.
13. As a signed-in user, I want to edit the saved Journal Entry after capture, so that I can refine wording or correct details.
14. As a signed-in user, I want multiple Journal Entries on the same Journal Day, so that I can capture distinct moments separately.
15. As a signed-in user, I want a Journal Timeline ordered by recency, so that I can quickly revisit recent reflections.
16. As a signed-in user, I want the Journal Timeline to show saved entries rather than raw conversations, so that my history feels clean and intentional.
17. As a signed-in user, I want the conversation used during reflection to remain a temporary Conversation Workspace, so that my permanent history is the Journal Entry rather than the transcript.
18. As a signed-in user, I want to manually create a Journal Entry without AI, so that I can quickly write something directly when I prefer.
19. As a signed-in user, I want Manual Writing to stay separate from AI-guided reflection, so that the product remains easy to understand.
20. As a signed-in user, I want to manually edit any saved Journal Entry, so that I stay in control of my own record.
21. As a signed-in user, I want all Journal Entries to be private to my account, so that I can trust the app with personal reflections.
22. As a signed-in user, I do not want public sharing concepts in the journaling experience, so that the trust model stays simple.
23. As a signed-in user, I want the first version to focus on text reflection only, so that the experience is reliable and simple before voice is added.
24. As a signed-in user, I want the product language to refer to reflection and journaling instead of chat concepts, so that the interface feels purpose-built.
25. As a signed-in user, I want the main review experience to be browsing by recency instead of analytics, so that the journal remains personal rather than dashboard-like.
26. As a signed-in user, I want the first version to avoid overwhelming features like search or insights, so that the core habit loop stays straightforward.
27. As a future user of voice features, I want the data model to remain compatible with Voice Reflection later, so that the product can grow without rethinking the journal model.
28. As a future user of Reflection Memory features, I want the product foundations to support continuity across entries later, so that later versions can build on the same Journal Entry model.

## Implementation Decisions

- The user-facing product language will shift from generic chat terminology toward the Journal Experience vocabulary defined in the domain glossary.
- The application should introduce a dedicated Journal Entry model instead of treating saved reflections as ordinary chat history.
- A Conversation remains the temporary capture mechanism, while a Journal Entry becomes the durable record visible in history.
- The initial reflection flow is Text Reflection only. Voice Reflection remains a future extension of the same domain model but is not implemented in v1.
- Entry Capture occurs only when the user explicitly chooses Finish Reflection. The system should not continuously mutate the durable Journal Entry during the reflection flow.
- The Reflection Guide should be configured for short multi-turn reflection rather than deep coaching or open-ended conversation.
- The saved entry should be generated as an Entry Draft in the user's Journal Voice, with AI structuring but not heavy rewriting.
- Entry Metadata for v1 is intentionally minimal: timestamp, auto-generated short title, and AI-suggested optional mood label.
- The Journal Timeline is the primary review surface and should be reverse chronological, with no search or insights-first surface in v1.
- The journaling experience should support multiple Journal Entries within the same Journal Day.
- Manual Entry creation and Post-Capture Editing are both part of v1, but Manual Writing remains non-AI to avoid hybrid authoring complexity.
- Journal Privacy is a foundational rule for v1. Entries belong only to the signed-in user and do not expose share-link or public visibility concepts.
- Existing seams should be reused where possible: authentication, persistence, AI generation, and the current conversation UI can all be adapted rather than rebuilt from scratch.
- The highest-value seam for behavioral testing is the reflection lifecycle: Reflection Start -> Text Reflection -> Finish Reflection -> Entry Capture -> Journal Timeline visibility.
- The current public/private chat visibility behavior should be removed or hidden from the journal-facing flow rather than re-expressed as a journaling feature.
- Any persistence changes should prefer a journal-specific schema surface over continuing to rely on generic chat semantics in the saved record.

## Testing Decisions

- Good tests should assert observable journaling behavior rather than implementation details. They should verify what a user can do and what durable record is created.
- The highest-priority behavior to test is the end-to-end reflection lifecycle: start a reflection, exchange a short guided conversation, finish it, save one Journal Entry, and display that entry in the Journal Timeline.
- Persistence tests should verify that Journal Entries are private per user, that multiple entries can exist on the same Journal Day, and that Post-Capture Editing updates the saved record correctly.
- UI tests should verify that journaling language replaces chat language in the primary flow, and that sharing or visibility controls do not appear in the journal experience.
- Manual Entry tests should verify that a user can create and edit entries directly without the Reflection Guide.
- Reflection tests should verify that the saved Journal Entry is the durable history artifact, while the Conversation Workspace is not presented as long-term history in the timeline.
- Metadata tests should verify automatic title generation and optional mood suggestion behavior without over-specifying the exact generated wording.
- Existing end-to-end and API-style tests in the codebase should be used as prior art for adapting coverage around user flows, persistence, and authenticated behavior.

## Out of Scope

- Voice Reflection UI and audio capture
- Audio retention or recording history
- Search across Journal Entries
- AI insights dashboards or analytics-first home screens
- Pattern summaries surfaced in the main UI
- Sharing or public visibility for Journal Entries
- Long coaching-style or therapy-style conversations
- AI assistance inside Manual Writing mode
- Continuous live updates to the durable Journal Entry during reflection
- Advanced tagging, themes, streaks, reminders, or summary systems

## Further Notes

- This PRD intentionally favors a narrow first release to validate the core journaling loop before adding richer retrieval and memory features.
- The domain glossary in `CONTEXT.md` should continue to drive naming decisions as implementation begins.
- The earlier synthesis in `docs/journal-v1-brief.md` is a compact companion to this PRD and can be used as a shorter implementation handoff.
