import {
  IonApp, IonAvatar, IonBadge, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonContent, IonHeader, IonInput, IonLabel, IonSegment, IonSegmentButton, IonTitle, IonToggle, IonToolbar,
} from "@ionic/react";
import { Theme } from "@uikit/api-contract";
import { useEffect, useState } from "react";
import { FALLBACK_THEME, initials, themeToCssVars } from "./tokens";

type ThemeName = "light" | "dark";

async function fetchTheme(name: ThemeName): Promise<Theme> {
  const res = await fetch(`/api/themes/${name}`);
  if (!res.ok) throw new Error(`API responded ${res.status}`);
  return Theme.parse(await res.json());
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  for (const [k, v] of Object.entries(themeToCssVars(theme))) root.style.setProperty(k, v);
}

function Avatar({ name, size }: { name: string; size: number }) {
  return (
    <IonAvatar className="ds-avatar" style={{ width: size, height: size, fontSize: size * 0.4 }} aria-label={name}>
      <span>{initials(name)}</span>
    </IonAvatar>
  );
}

export function App() {
  const [themeName, setThemeName] = useState<ThemeName>("light");
  const [theme, setTheme] = useState<Theme>(FALLBACK_THEME);
  const [offline, setOffline] = useState<string>();
  const [name, setName] = useState("");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchTheme(themeName)
      .then((t) => { if (!cancelled) { setTheme(t); setOffline(undefined); } })
      .catch((e: Error) => { if (!cancelled) { setTheme(FALLBACK_THEME); setOffline(e.message); } });
    return () => { cancelled = true; };
  }, [themeName]);

  useEffect(() => applyTheme(theme), [theme]);

  const tooLong = name.length > 20;

  return (
    <IonApp>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Design System · {theme.name}</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment value={themeName} onIonChange={(e) => setThemeName(e.detail.value as ThemeName)}>
            <IonSegmentButton value="light"><IonLabel>Light</IonLabel></IonSegmentButton>
            <IonSegmentButton value="dark"><IonLabel>Dark</IonLabel></IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ds-content">
        <div className="ds-stack">
          {offline && (
            <IonBadge color="warning" className="ds-badge" role="status">
              Offline: {offline}. Showing the bundled light theme.
            </IonBadge>
          )}

          <IonCard className="ds-card">
            <IonCardHeader>
              <IonCardTitle className="ds-title">Card title</IonCardTitle>
              <IonCardSubtitle className="ds-secondary">Secondary text on a surface.</IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="ds-row">
                <IonButton className="ds-button">Primary</IonButton>
                <IonButton className="ds-button" fill="outline">Secondary</IonButton>
              </div>
            </IonCardContent>
          </IonCard>

          <IonCard className="ds-card">
            <IonCardContent className="ds-form">
              <IonInput
                className={`ds-input ${tooLong ? "ion-invalid ion-touched" : ""}`}
                label="Name"
                labelPlacement="stacked"
                fill="outline"
                placeholder="Your name"
                value={name}
                errorText="Keep it under 20 characters"
                onIonInput={(e) => setName(String(e.detail.value ?? ""))}
              />
              <IonToggle checked={notifications} onIonChange={(e) => setNotifications(e.detail.checked)} justify="space-between">
                Notifications
              </IonToggle>
              <div className="ds-row">
                <Avatar name={name || "Siva Ram"} size={40} />
                <Avatar name="Design System" size={56} />
              </div>
            </IonCardContent>
          </IonCard>

          <div className="ds-row">
            <IonBadge color="success" className="ds-badge">success</IonBadge>
            <IonBadge color="warning" className="ds-badge">warning</IonBadge>
            <IonBadge color="danger" className="ds-badge">danger</IonBadge>
          </div>
        </div>
      </IonContent>
    </IonApp>
  );
}
