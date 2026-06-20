"use client";

import { Loader2Icon, PencilLineIcon, SaveIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { unstable_serialize } from "swr/infinite";
import type { JournalEntry } from "@/lib/db/schema";
import { fetcher } from "@/lib/utils";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { getChatHistoryPaginationKey } from "./sidebar-history";

function getEntryIdFromPath(pathname: string) {
  const match = pathname.match(/\/journal\/([^/]+)/);
  return match?.[1] ?? null;
}

export function JournalMain() {
  const pathname = usePathname();
  const router = useRouter();
  const { mutate } = useSWRConfig();

  const entryId = useMemo(() => getEntryIdFromPath(pathname), [pathname]);
  const isNewEntry = pathname === "/journal/new";

  const { data: entry, isLoading } = useSWR<JournalEntry>(
    !isNewEntry && entryId
      ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/journal/${entryId}`
      : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const [content, setContent] = useState("");
  const [isEditing, setIsEditing] = useState(isNewEntry);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (entry) {
      setContent(entry.content);
      setIsEditing(false);
    } else if (isNewEntry) {
      setContent("");
      setIsEditing(true);
    }
  }, [entry, isNewEntry]);

  const persistTimeline = async () => {
    await mutate(unstable_serialize(getChatHistoryPaginationKey));
  };

  const saveEntry = async () => {
    setIsSaving(true);

    try {
      const response = await fetch(
        isNewEntry
          ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/journal`
          : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/journal/${entryId}`,
        {
          method: isNewEntry ? "POST" : "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content }),
        }
      );

      if (!response.ok) {
        return;
      }

      const savedEntry: JournalEntry = await response.json();
      await persistTimeline();
      setContent(savedEntry.content);
      setIsEditing(false);

      if (isNewEntry) {
        router.replace(`/journal/${savedEntry.id}`);
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-1 flex-col px-4 py-6 md:px-6 md:py-8">
      <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Private journal entry
          </div>
          <h1 className="mt-2 font-semibold text-2xl tracking-tight text-foreground">
            {isNewEntry ? "Write manually" : entry?.title ?? "Journal entry"}
          </h1>
        </div>

        {!isEditing && !isNewEntry ? (
          <Button onClick={() => setIsEditing(true)} size="sm" variant="outline">
            <PencilLineIcon className="size-4" />
            Edit entry
          </Button>
        ) : null}
      </div>

      <div className="mt-6 flex flex-1 flex-col gap-4">
        {isEditing ? (
          <>
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="journal-entry"
            >
              Journal entry
            </label>
            <Textarea
              className="min-h-[280px] flex-1 rounded-2xl border-border/50 bg-card/50 px-4 py-4 text-sm leading-7"
              id="journal-entry"
              onChange={(event) => setContent(event.target.value)}
              value={content}
            />
            <div className="flex justify-end">
              <Button
                disabled={!content.trim() || isSaving}
                onClick={saveEntry}
                size="sm"
              >
                <SaveIcon className="size-4" />
                {isNewEntry ? "Save entry" : "Save changes"}
              </Button>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-border/50 bg-card/40 p-5">
            <p className="whitespace-pre-wrap text-sm leading-7 text-foreground">
              {content}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
