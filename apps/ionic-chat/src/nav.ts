import { call, callOutline, chatbubbles, chatbubblesOutline, people, peopleOutline, settings, settingsOutline, sync, syncOutline } from "ionicons/icons";

/** The five destinations. Used by the phone tab bar, the tablet tab bar and the desktop rail. */
export const TABS = [
  { tab: "updates", label: "Updates", icon: syncOutline, active: sync },
  { tab: "calls", label: "Calls", icon: callOutline, active: call },
  { tab: "communities", label: "Communities", icon: peopleOutline, active: people },
  { tab: "chats", label: "Chats", icon: chatbubblesOutline, active: chatbubbles },
  { tab: "settings", label: "Settings", icon: settingsOutline, active: settings },
] as const;

export type TabId = (typeof TABS)[number]["tab"];

export function isTabId(value: string | undefined): value is TabId {
  return TABS.some((t) => t.tab === value);
}

/** The tab a path belongs to. Conversations belong to Chats. */
export function tabForPath(pathname: string): TabId {
  const m = /^\/tabs\/([a-z]+)/.exec(pathname);
  return isTabId(m?.[1]) ? m[1] : "chats";
}
