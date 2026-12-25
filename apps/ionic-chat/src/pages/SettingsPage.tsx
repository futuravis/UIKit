import {
  IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonNote, IonPage, IonRange, IonSearchbar, IonTitle, IonToolbar,
} from "@ionic/react";
import { useState } from "react";
import { applyTint, DEFAULT_TINT, loadTint, saveTint } from "../glass";
import {
  chatbubble, folderOpen, heart, helpCircle, key, list, lockClosed, megaphone, notifications, people, qrCodeOutline, star, swapVertical,
} from "ionicons/icons";
import { Avatar } from "../components/Avatar";
import { ME } from "../data";
import { useMinimizeOnScroll } from "../glass";

const GROUPS: { icon: string; color: string; label: string; note?: string }[][] = [
  [
    { icon: megaphone, color: "#3D7CF0", label: "Broadcast lists" },
    { icon: star, color: "#E3A33B", label: "Starred messages" },
    { icon: list, color: "#25A884", label: "Linked devices" },
  ],
  [
    { icon: key, color: "#3D7CF0", label: "Account" },
    { icon: lockClosed, color: "#2BA6C9", label: "Privacy" },
    { icon: chatbubble, color: "#25A884", label: "Chats" },
    { icon: notifications, color: "#E5735C", label: "Notifications" },
    { icon: swapVertical, color: "#25A884", label: "Storage and data", note: "1.2 GB" },
  ],
  [
    { icon: helpCircle, color: "#3D7CF0", label: "Help" },
    { icon: heart, color: "#D9558F", label: "Invite a friend" },
  ],
];

export function SettingsPage() {
  const onScroll = useMinimizeOnScroll();
  const [tint, setTint] = useState(loadTint);
  const changeTint = (value: number) => {
    setTint(value);
    applyTint(value);
    saveTint(value);
  };
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar><IonTitle>Settings</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent fullscreen scrollEvents onIonScroll={onScroll} className="settings">
        <IonHeader collapse="condense">
          <IonToolbar><IonTitle size="large">Settings</IonTitle></IonToolbar>
          <IonToolbar><IonSearchbar placeholder="Search" /></IonToolbar>
        </IonHeader>

        <IonList inset>
          <IonItem button detail={false} className="profile">
            <div slot="start"><Avatar name={ME.name} size={60} /></div>
            <IonLabel>
              <h2>{ME.name}</h2>
              <p>{ME.about}</p>
            </IonLabel>
            <IonIcon slot="end" icon={qrCodeOutline} color="whatsapp" aria-label="QR code" />
          </IonItem>
          <IonItem button detail={false}>
            <span slot="start" className="setting-icon" style={{ background: "#9B6BD6" }}><IonIcon icon={people} /></span>
            <IonLabel>Avatar</IonLabel>
          </IonItem>
        </IonList>

        <IonListHeader><IonLabel>Appearance</IonLabel></IonListHeader>
        <IonList inset>
          <IonItem lines="none">
            <IonLabel>Liquid Glass</IonLabel>
            <IonNote slot="end" className="tint-value">{tint === DEFAULT_TINT ? "Default" : `${Math.round(tint * 100)}%`}</IonNote>
          </IonItem>
          <div className="glass-setting">
            <IonRange
              aria-label="Liquid Glass transparency"
              min={0}
              max={1}
              step={0.01}
              value={tint}
              ticks={false}
              onIonInput={(e) => changeTint(Number(e.detail.value))}
            />
            <div className="ends"><span>Ultraclear</span><span>Tinted</span></div>
            <div className="glass-preview"><span>Preview</span></div>
          </div>
        </IonList>

        {GROUPS.map((g, i) => (
          <IonList inset key={i}>
            {g.map((row) => (
              <IonItem key={row.label} button>
                <span slot="start" className="setting-icon" style={{ background: row.color }}><IonIcon icon={row.icon} /></span>
                <IonLabel>{row.label}</IonLabel>
                {row.note && <IonNote slot="end">{row.note}</IonNote>}
              </IonItem>
            ))}
          </IonList>
        ))}

        <IonList inset>
          <IonItem button>
            <span slot="start" className="setting-icon" style={{ background: "#6C8A3A" }}><IonIcon icon={folderOpen} /></span>
            <IonLabel>About this demo</IonLabel>
            <IonNote slot="end">v0.0.1</IonNote>
          </IonItem>
        </IonList>
        <p className="footnote">Mock data only. Not affiliated with any messaging service.</p>
      </IonContent>
    </IonPage>
  );
}
