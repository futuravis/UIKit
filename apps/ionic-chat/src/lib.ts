import type { Chat } from "./data";

export type ChatFilter = "all" | "unread" | "favourites" | "groups";

/** Pinned chats first, then the rest by most recent message. */
export function sortChats(chats: Chat[]): Chat[] {
  return [...chats].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.lastAt - a.lastAt);
}

export function lastMessage(chat: Chat) {
  return chat.messages[chat.messages.length - 1];
}

/** Applies a filter chip and case-insensitive search on the name and last message. */
export function filterChats(chats: Chat[], filter: ChatFilter, query: string): Chat[] {
  const q = query.trim().toLowerCase();
  return sortChats(chats).filter((c) => {
    if (filter === "unread" && c.unread === 0) return false;
    if (filter === "favourites" && !c.favourite) return false;
    if (filter === "groups" && !c.group) return false;
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || (lastMessage(c)?.text.toLowerCase().includes(q) ?? false);
  });
}

export function totalUnread(chats: Chat[]): number {
  return chats.reduce((n, c) => n + c.unread, 0);
}

/** Same rule as DSAvatar on iOS: first letters of the first two words, "?" when blank. */
export function initials(name: string): string {
  const letters = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!);
  return letters.length ? letters.join("").toUpperCase() : "?";
}

const AVATAR_COLORS = ["#25A884", "#3D7CF0", "#E5735C", "#9B6BD6", "#E3A33B", "#2BA6C9", "#D9558F", "#6C8A3A"];

/** Stable color per name, so the same contact always gets the same avatar color. */
export function avatarColor(name: string): string {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length]!;
}

export function nowLabel(d = new Date()): string {
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
