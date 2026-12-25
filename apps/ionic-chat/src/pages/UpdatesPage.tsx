import {
  IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonPage, IonSearchbar, IonTitle, IonToolbar,
} from "@ionic/react";
import { add, cameraOutline, checkmarkCircle, ellipsisHorizontalCircleOutline, pencil } from "ionicons/icons";
import { useState } from "react";
import { Avatar } from "../components/Avatar";
import { CHANNELS, ME, STATUSES } from "../data";
import { useMinimizeOnScroll } from "../glass";

export function UpdatesPage() {
  const onScroll = useMinimizeOnScroll();
  const [following, setFollowing] = useState<Record<string, boolean>>({});
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start"><IonButton aria-label="More options"><IonIcon slot="icon-only" icon={ellipsisHorizontalCircleOutline} /></IonButton></IonButtons>
          <IonTitle>Updates</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen scrollEvents onIonScroll={onScroll}>
        <IonHeader collapse="condense">
          <IonToolbar><IonTitle size="large">Updates</IonTitle></IonToolbar>
          <IonToolbar><IonSearchbar placeholder="Search" /></IonToolbar>
        </IonHeader>

        <IonListHeader><IonLabel>Status</IonLabel></IonListHeader>
        <div className="status-strip">
          <div className="status-card mine">
            <span className="status-add-wrap">
              <Avatar name={ME.name} size={56} />
              <span className="status-add"><IonIcon icon={add} /></span>
            </span>
            <span className="status-name">Add status</span>
          </div>
          {STATUSES.map((s) => (
            <div key={s.id} className="status-card">
              <Avatar name={s.name} size={56} ring={s.seen ? "seen" : "new"} />
              <span className="status-name">{s.name.split(" ")[0]}</span>
            </div>
          ))}
        </div>

        <IonListHeader><IonLabel>Channels</IonLabel><IonButton size="small">Explore</IonButton></IonListHeader>
        <IonList lines="inset">
          {CHANNELS.map((c) => (
            <IonItem key={c.id}>
              <div slot="start"><Avatar name={c.name} size={48} /></div>
              <IonLabel>
                <h2>{c.name} {c.verified && <IonIcon icon={checkmarkCircle} color="whatsapp" aria-label="Verified" />}</h2>
                <p>{c.followers}</p>
              </IonLabel>
              <IonButton
                slot="end"
                size="small"
                shape="round"
                color="whatsapp"
                fill={following[c.id] ? "outline" : "solid"}
                onClick={() => setFollowing((f) => ({ ...f, [c.id]: !f[c.id] }))}
              >
                {following[c.id] ? "Following" : "Follow"}
              </IonButton>
            </IonItem>
          ))}
        </IonList>

        <div className="fab-stack" aria-hidden="true">
          <span className="fab small"><IonIcon icon={pencil} /></span>
          <span className="fab"><IonIcon icon={cameraOutline} /></span>
        </div>
      </IonContent>
    </IonPage>
  );
}
