import Link from "next/link";
import { memo } from "react";
import type { JournalEntry } from "@/lib/db/schema";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { MoreHorizontalIcon, TrashIcon } from "./icons";

function formatEntryTime(value: string | Date) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

const PureChatItem = ({
  chat,
  isActive,
  onDelete,
  setOpenMobile,
}: {
  chat: JournalEntry;
  isActive: boolean;
  onDelete: (chatId: string) => void;
  setOpenMobile: (open: boolean) => void;
}) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        className="h-auto rounded-none text-[13px] text-sidebar-foreground/50 transition-all duration-150 hover:bg-transparent hover:text-sidebar-foreground data-active:bg-transparent data-active:font-normal data-active:text-sidebar-foreground/50 data-[active=true]:font-medium data-[active=true]:text-sidebar-foreground data-[active=true]:border-b data-[active=true]:border-dashed data-[active=true]:border-sidebar-foreground/50"
        isActive={isActive}
      >
        <Link
          aria-label={chat.title}
          href={`/journal/${chat.id}`}
          onClick={() => setOpenMobile(false)}
        >
          <div className="flex min-w-0 flex-col gap-0.5 py-1">
            <span className="truncate">{chat.title}</span>
            <div
              aria-hidden="true"
              className="flex items-center gap-2 text-[11px] text-sidebar-foreground/45"
            >
              <span>{formatEntryTime(chat.createdAt)}</span>
              {chat.moodLabel ? (
                <Badge className="h-4 px-1.5 text-[10px]" variant="outline">
                  {chat.moodLabel}
                </Badge>
              ) : null}
            </div>
          </div>
        </Link>
      </SidebarMenuButton>

      <DropdownMenu modal={true}>
        <DropdownMenuTrigger asChild>
          <SidebarMenuAction
            className="mr-0.5 rounded-md text-sidebar-foreground/50 ring-0 transition-colors duration-150 hover:text-sidebar-foreground focus-visible:ring-0 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            showOnHover={!isActive}
          >
            <MoreHorizontalIcon />
            <span className="sr-only">More</span>
          </SidebarMenuAction>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" side="bottom">
          <DropdownMenuItem
            onSelect={() => onDelete(chat.id)}
            variant="destructive"
          >
            <TrashIcon />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
};

export const ChatItem = memo(PureChatItem, (prevProps, nextProps) => {
  if (prevProps.isActive !== nextProps.isActive) {
    return false;
  }

  if (prevProps.chat.title !== nextProps.chat.title) {
    return false;
  }

  if (prevProps.chat.moodLabel !== nextProps.chat.moodLabel) {
    return false;
  }

  if (prevProps.chat.createdAt !== nextProps.chat.createdAt) {
    return false;
  }

  return true;
});
