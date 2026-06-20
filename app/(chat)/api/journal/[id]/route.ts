import { z } from "zod";
import { auth } from "@/app/(auth)/auth";
import {
  deleteJournalEntryById,
  getJournalEntryById,
  updateJournalEntry,
} from "@/lib/db/queries";
import { ChatbotError } from "@/lib/errors";
import { buildJournalTitle } from "@/lib/journal";

const journalEntryUpdateSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  content: z.string().trim().min(1),
});

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("forbidden:document").toResponse();
  }

  const { id } = await params;
  const entry = await getJournalEntryById({ id });

  if (!entry) {
    return new ChatbotError("not_found:document").toResponse();
  }

  if (entry.userId !== session.user.id) {
    return new ChatbotError("forbidden:document").toResponse();
  }

  return Response.json(entry, { status: 200 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:document").toResponse();
  }

  const { id } = await params;
  const existingEntry = await getJournalEntryById({ id });

  if (!existingEntry) {
    return new ChatbotError("not_found:document").toResponse();
  }

  if (existingEntry.userId !== session.user.id) {
    return new ChatbotError("forbidden:document").toResponse();
  }

  try {
    const { content, title } = journalEntryUpdateSchema.parse(await request.json());
    const entry = await updateJournalEntry({
      id,
      title: title ?? buildJournalTitle(content),
      moodLabel: existingEntry.moodLabel,
      content,
    });

    return Response.json(entry, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new ChatbotError(
        "bad_request:document",
        "Journal content is required."
      ).toResponse();
    }

    throw error;
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:document").toResponse();
  }

  const { id } = await params;
  const existingEntry = await getJournalEntryById({ id });

  if (!existingEntry) {
    return new ChatbotError("not_found:document").toResponse();
  }

  if (existingEntry.userId !== session.user.id) {
    return new ChatbotError("forbidden:document").toResponse();
  }

  const entry = await deleteJournalEntryById({ id });

  return Response.json(entry, { status: 200 });
}
