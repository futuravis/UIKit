import { IonApp, IonBadge, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useLayout } from "./layout";
import { totalUnread } from "./lib";
import { TABS } from "./nav";
import { CallsPage } from "./pages/CallsPage";
import { ChatPage } from "./pages/ChatPage";
import { ChatsPage } from "./pages/ChatsPage";
import { CommunitiesPage } from "./pages/CommunitiesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UpdatesPage } from "./pages/UpdatesPage";
import { ChatProvider, useChats } from "./store";
import { WideShell } from "./WideShell";

function Tabs() {
  const { chats } = useChats();
  const unread = totalUnread(chats);
  const { pathname } = useLocation();
  // Tapping a tab restores the full tab bar, as in iOS.
  useEffect(() => document.body.classList.remove("tabs-min"), [pathname]);
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="updates" element={<UpdatesPage />} />
        <Route path="calls" element={<CallsPage />} />
        <Route path="communities" element={<CommunitiesPage />} />
        <Route path="chats" element={<ChatsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route index element={<Navigate to="chats" replace />} />
      </IonRouterOutlet>
      <IonTabBar slot="bottom">
        {TABS.map((t) => {
          const selected = pathname.startsWith(`/tabs/${t.tab}`);
          return (
            <IonTabButton key={t.tab} tab={t.tab} href={`/tabs/${t.tab}`}>
              <IonIcon icon={selected ? t.active : t.icon} aria-hidden="true" />
              <IonLabel>{t.label}</IonLabel>
              {t.tab === "chats" && unread > 0 && <IonBadge color="whatsapp">{unread}</IonBadge>}
            </IonTabButton>
          );
        })}
      </IonTabBar>
    </IonTabs>
  );
}

/** Phone: stacked pages with a footer tab bar. Conversations sit outside the tabs so the bar hides. */
function PhoneRoutes() {
  return (
    <IonRouterOutlet>
      <Route path="/tabs/*" element={<Tabs />} />
      <Route path="/chat/:id" element={<ChatPage />} />
      <Route path="/" element={<Navigate to="/tabs/chats" replace />} />
    </IonRouterOutlet>
  );
}

/** Tablet and desktop: split view. `/` still redirects to the Chats tab. */
function WideRoutes({ layout }: { layout: "tablet" | "desktop" }) {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tabs/chats" replace />} />
      <Route path="*" element={<WideShell layout={layout} />} />
    </Routes>
  );
}

function Layouts() {
  const layout = useLayout();
  // The store and router live above this switch, so chats and the URL survive a resize.
  return layout === "phone" ? <PhoneRoutes /> : <WideRoutes layout={layout} />;
}

export function App() {
  return (
    <IonApp>
      <ChatProvider>
        <IonReactRouter>
          <Layouts />
        </IonReactRouter>
      </ChatProvider>
    </IonApp>
  );
}
