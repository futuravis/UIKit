import { IonIcon } from "@ionic/react";
import { Link } from "react-router-dom";
import { TABS, type TabId } from "../nav";
import { totalUnread } from "../lib";
import { useChats } from "../store";

function UnreadBadge() {
  const { chats } = useChats();
  const unread = totalUnread(chats);
  if (!unread) return null;
  return <span className="nav-badge" aria-label={`${unread} unread`}>{unread}</span>;
}

/** Tablet: the tab bar sits under the list column, like the phone's footer. */
export function SidebarTabBar({ current }: { current: TabId }) {
  return (
    <nav className="sidebar-tabs" aria-label="Main">
      {TABS.map((t) => {
        const selected = t.tab === current;
        return (
          <Link key={t.tab} to={`/tabs/${t.tab}`} className={selected ? "selected" : ""} aria-current={selected ? "page" : undefined}>
            <span className="icon-wrap">
              <IonIcon icon={selected ? t.active : t.icon} aria-hidden="true" />
              {t.tab === "chats" && <UnreadBadge />}
            </span>
            <span className="label">{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

/** Desktop: a vertical rail with the same destinations. Settings sits at the bottom. */
const byId = (id: TabId) => TABS.find((t) => t.tab === id)!;
/** On a desktop rail Chats comes first; the phone footer keeps Chats fourth. */
const RAIL_ORDER: TabId[] = ["chats", "updates", "calls", "communities"];

export function Rail({ current }: { current: TabId }) {
  const settings = byId("settings");
  const item = (t: (typeof TABS)[number]) => {
    const selected = t.tab === current;
    return (
      <Link
        key={t.tab}
        to={`/tabs/${t.tab}`}
        className={selected ? "selected" : ""}
        aria-current={selected ? "page" : undefined}
        aria-label={t.label}
        title={t.label}
      >
        <span className="icon-wrap">
          <IonIcon icon={selected ? t.active : t.icon} aria-hidden="true" />
          {t.tab === "chats" && <UnreadBadge />}
        </span>
      </Link>
    );
  };
  return (
    <nav className="rail" aria-label="Main">
      <div className="rail-top">{RAIL_ORDER.map((id) => item(byId(id)))}</div>
      <div className="rail-bottom">{item(settings)}</div>
    </nav>
  );
}
