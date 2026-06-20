import { z } from "zod";
import { auth } from "@/app/(auth)/auth";
import {
  createJournalEntry,
  deleteAllJournalEntriesByUserId,
  getJournalEntriesByUserId,
} from "@/lib/db/queries";
import { ChatbotError } from "@/lib/errors";

const journalEntrySchema = z.object({
  content: z.string().trim().min(1),
});

function buildJournalTitle(content: string) {
  const normalized = content.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return "Untitled entry";
  }

  return normalized.length > 72
    ? `${normalized.slice(0, 69).trimEnd()}...`
    : normalized;
}

export async function GET(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:document").toResponse();
  }

  const { searchParams } = new URL(request.url);
  const limit = Math.min(
    Math.max(Number.parseInt(searchParams.get("limit") || "10", 10), 1),
    50
  );
  const endingBefore = searchParams.get("ending_before");

  const result = await getJournalEntriesByUserId({
    id: session.user.id,
    limit,
    endingBefore,
  });

  return Response.json(result, { status: 200 });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:document").toResponse();
  }

  try {
    const { content } = journalEntrySchema.parse(await request.json());
    const entry = await createJournalEntry({
      title: buildJournalTitle(content),
      content,
      userId: session.user.id,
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

export async function DELETE() {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:document").toResponse();
  }

  const result = await deleteAllJournalEntriesByUserId({
    userId: session.user.id,
  });

  return Response.json(result, { status: 200 });
}
