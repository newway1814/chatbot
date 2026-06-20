import { suggestions } from "./constants";

export function buildJournalTitle(content: string) {
  const normalized = content.replace(/\s+/g, " ").trim();

  if (!normalized) {
    return "Untitled entry";
  }

  return normalized.length > 72
    ? `${normalized.slice(0, 69).trimEnd()}...`
    : normalized;
}

function extractTextFromParts(parts: unknown) {
  if (!Array.isArray(parts)) {
    return "";
  }

  return parts
    .filter(
      (part): part is { type: "text"; text: string } =>
        typeof part === "object" &&
        part !== null &&
        "type" in part &&
        part.type === "text" &&
        "text" in part &&
        typeof part.text === "string"
    )
    .map((part) => part.text.trim())
    .filter(Boolean)
    .join("\n");
}

export function buildJournalContentFromReflection(
  messages: Array<{ role: string; parts: unknown }>
) {
  const userTexts = messages
    .filter((message) => message.role === "user")
    .map((message) => extractTextFromParts(message.parts))
    .filter(Boolean);

  const capturedReflections = userTexts.filter(
    (text) => !suggestions.includes(text)
  );

  return (capturedReflections.length > 0 ? capturedReflections : userTexts).join(
    "\n\n"
  );
}
