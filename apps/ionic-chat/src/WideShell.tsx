import { IonContent, IonIcon, IonPage } from "@ionic/react";
import { chatbubblesOutline } from "ionicons/icons";
import { Route, Routes, useLocation } from "react-router-dom";
import { Rail, SidebarTabBar } from "./components/NavBars";
import type { Layout } from "./layout";
import { tabForPath, type TabId } from "./nav";
import { CallsPage } from "./pages/CallsPage";
import { ChatPage } from "./pages/ChatPage";
import { ChatsPage } from "./pages/ChatsPage";
import { CommunitiesPage } from "./pages/CommunitiesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UpdatesPage } from "./pages/UpdatesPage";

const PAGES: Record<TabId, () => React.JSX.Element> = {
  updates: UpdatesPage,
  calls: CallsPage,
  communities: CommunitiesPage,
  chats: ChatsPage,
  settings: SettingsPage,
};

function EmptyDetail() {
  return (
    <IonPage>
      <IonContent className="wallpaper" fullscreen>
        <div className="empty-detail">
          <IonIcon icon={chatbubblesOutline} aria-hidden="true" />
          <h2>Select a chat</h2>
          <p>Pick a conversation from the list to read and send messages. Everything stays in sync with the phone layout.</p>
          <p className="lock">🔒 Demo only. All data is mock data.</p>
        </div>
      </IonContent>
    </IonPage>
  );
}

/**
 * Tablet and desktop: the tab page lives in the left column and the open conversation in the right one.
 * The list column is not inside a route, so it keeps its scroll, filter and search while chats change.
 */
export function WideShell({ layout }: { layout: Exclude<Layout, "phone"> }) {
  const { pathname } = useLocation();
  const tab = tabForPath(pathname);
  const SidebarPage = PAGES[tab];
  return (
    <div className={`shell ${layout}`}>
      {layout === "desktop" && <Rail current={tab} />}
      <section className="pane sidebar" aria-label="Lists">
        <div className="pane-body"><SidebarPage /></div>
        {layout === "tablet" && <SidebarTabBar current={tab} />}
      </section>
      <section className="pane detail" aria-label="Conversation">
        <div className="pane-body">
          <Routes>
            <Route path="/chat/:id" element={<ChatPage />} />
            <Route path="*" element={<EmptyDetail />} />
          </Routes>
        </div>
      </section>
    </div>
  );
}
