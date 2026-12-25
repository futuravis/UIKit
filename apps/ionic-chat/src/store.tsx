import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CHATS, type Chat, type Message } from "./data";
import { nowLabel, type ChatFilter } from "./lib";

interface ChatStore {
  chats: Chat[];
  /** Selected list filter and search text. Kept here so a window resize that rebuilds the screen does not reset them. */
  filter: ChatFilter;
  query: string;
  setFilter(next: ChatFilter): void;
  setQuery(next: string): void;
  markRead(id: string): void;
  send(id: string, text: string): void;
  receive(id: string, text: string, author?: string): void;
  setTyping(id: string, typing: boolean): void;
  typing: Record<string, boolean>;
}

const Ctx = createContext<ChatStore | null>(null);
let seq = 0;
const nextId = () => `local-${Date.now()}-${seq++}`;

/** In-memory chat state shared by the tabs and the conversation page. Resets on reload. */
export function ChatProvider({ children }: { children: ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(CHATS);
  const [typing, setTypingMap] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<ChatFilter>("all");
  const [query, setQuery] = useState("");

  const update = useCallback((id: string, fn: (c: Chat) => Chat) => setChats((all) => all.map((c) => (c.id === id ? fn(c) : c))), []);

  const append = useCallback(
    (id: string, msg: Omit<Message, "id" | "time">) => {
      const now = new Date();
      update(id, (c) => ({
        ...c,
        lastAt: now.getHours() * 60 + now.getMinutes() + 1440, // newer than any mock "today" message
        lastLabel: nowLabel(now),
        messages: [...c.messages, { ...msg, id: nextId(), time: nowLabel(now) }],
      }));
    },
    [update],
  );

  // Actions must keep the same identity across renders: pages use them in effect
  // dependencies, and a new identity would re-run cleanups (cancelling reply timers).
  const markRead = useCallback((id: string) => update(id, (c) => (c.unread ? { ...c, unread: 0 } : c)), [update]);
  const send = useCallback((id: string, text: string) => append(id, { from: "me", text, tick: "sent" }), [append]);
  const receive = useCallback((id: string, text: string, author?: string) => append(id, { from: "them", text, author }), [append]);
  const setTyping = useCallback((id: string, on: boolean) => setTypingMap((t) => ({ ...t, [id]: on })), []);

  const store = useMemo<ChatStore>(
    () => ({ chats, typing, filter, query, setFilter, setQuery, markRead, send, receive, setTyping }),
    [chats, typing, filter, query, markRead, send, receive, setTyping],
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useChats(): ChatStore {
  const store = useContext(Ctx);
  if (!store) throw new Error("useChats must be used inside ChatProvider");
  return store;
}
