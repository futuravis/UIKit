import { IonApp, IonBadge, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { call, callOutline, chatbubbles, chatbubblesOutline, people, peopleOutline, settings, settingsOutline, sync, syncOutline } from "ionicons/icons";
import { Navigate, Route, useLocation } from "react-router-dom";
import { totalUnread } from "./lib";
import { CallsPage } from "./pages/CallsPage";
import { ChatPage } from "./pages/ChatPage";
import { ChatsPage } from "./pages/ChatsPage";
import { CommunitiesPage } from "./pages/CommunitiesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UpdatesPage } from "./pages/UpdatesPage";
import { ChatProvider, useChats } from "./store";

const TABS = [
  { tab: "updates", label: "Updates", icon: syncOutline, active: sync },
  { tab: "calls", label: "Calls", icon: callOutline, active: call },
  { tab: "communities", label: "Communities", icon: peopleOutline, active: people },
  { tab: "chats", label: "Chats", icon: chatbubblesOutline, active: chatbubbles },
  { tab: "settings", label: "Settings", icon: settingsOutline, active: settings },
];

function Tabs() {
  const { chats } = useChats();
  const unread = totalUnread(chats);
  const { pathname } = useLocation();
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

export function App() {
  return (
    <IonApp>
      <ChatProvider>
        <IonReactRouter>
          <IonRouterOutlet>
            <Route path="/tabs/*" element={<Tabs />} />
            {/* Conversations sit outside the tabs so the tab bar hides, as in the native app. */}
            <Route path="/chat/:id" element={<ChatPage />} />
            <Route path="/" element={<Navigate to="/tabs/chats" replace />} />
          </IonRouterOutlet>
        </IonReactRouter>
      </ChatProvider>
    </IonApp>
  );
}
