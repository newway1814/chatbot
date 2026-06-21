import { generateText } from "ai";
import { z } from "zod";
import { auth } from "@/app/(auth)/auth";
import { titleModel } from "@/lib/ai/models";
import { getProviderOptions, getTitleModel } from "@/lib/ai/providers";
import {
  createJournalEntry,
  deleteChatById,
  getChatById,
  getMessagesByChatId,
} from "@/lib/db/queries";
import { ChatbotError } from "@/lib/errors";
import {
  buildJournalContentFromReflection,
  buildJournalTitle,
  moodLabelPrompt,
  sanitizeMoodLabel,
} from "@/lib/journal";

const finishReflectionSchema = z.object({
  chatId: z.string().uuid(),
});

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return new ChatbotError("unauthorized:chat").toResponse();
  }

  let payload: z.infer<typeof finishReflectionSchema>;

  try {
    payload = finishReflectionSchema.parse(await request.json());
  } catch (_) {
    return new ChatbotError("bad_request:api").toResponse();
  }

  const chat = await getChatById({ id: payload.chatId });

  if (!chat) {
    return new ChatbotError("not_found:chat").toResponse();
  }

  if (chat.userId !== session.user.id) {
    return new ChatbotError("forbidden:chat").toResponse();
  }

  const messages = await getMessagesByChatId({ id: payload.chatId });
  const content = buildJournalContentFromReflection(messages).trim();

  if (!content) {
    return new ChatbotError(
      "bad_request:document",
      "Add a reflection before finishing."
    ).toResponse();
  }

  let moodLabel: string | null = null;

  try {
    const { text } = await generateText({
      model: getTitleModel(),
      system: moodLabelPrompt,
      prompt: content,
      providerOptions: getProviderOptions({
        gatewayOrder: titleModel.gatewayOrder,
      }),
    });

    moodLabel = sanitizeMoodLabel(text);
  } catch {
    moodLabel = null;
  }

  const entry = await createJournalEntry({
    title: buildJournalTitle(content),
    moodLabel,
    content,
    userId: session.user.id,
  });

  await deleteChatById({ id: payload.chatId });

  return Response.json(entry, { status: 200 });
}
