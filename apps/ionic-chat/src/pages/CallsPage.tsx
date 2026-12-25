import {
  IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonNote, IonPage,
  IonSearchbar, IonTitle, IonToolbar,
} from "@ionic/react";
import { arrowDown, arrowUp, call, callOutline, informationCircleOutline, videocam, videocamOutline } from "ionicons/icons";
import { Avatar } from "../components/Avatar";
import { CALLS, FAVOURITE_CONTACTS, type CallKind } from "../data";
import { useMinimizeOnScroll } from "../glass";

const KIND_LABEL: Record<CallKind, string> = { incoming: "Incoming", outgoing: "Outgoing", missed: "Missed" };

export function CallsPage() {
  const onScroll = useMinimizeOnScroll();
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start"><IonButton>Edit</IonButton></IonButtons>
          <IonTitle>Calls</IonTitle>
          <IonButtons slot="end"><IonButton aria-label="New call" color="whatsapp"><IonIcon slot="icon-only" icon={call} /></IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen scrollEvents onIonScroll={onScroll}>
        <IonHeader collapse="condense">
          <IonToolbar><IonTitle size="large">Calls</IonTitle></IonToolbar>
          <IonToolbar><IonSearchbar placeholder="Search" /></IonToolbar>
        </IonHeader>

        <IonListHeader><IonLabel>Favourites</IonLabel></IonListHeader>
        <IonList lines="inset">
          {FAVOURITE_CONTACTS.map((n) => (
            <IonItem key={n} button detail={false}>
              <div slot="start"><Avatar name={n} size={44} /></div>
              <IonLabel>{n}</IonLabel>
              <IonIcon slot="end" icon={callOutline} color="whatsapp" aria-label={`Call ${n}`} />
            </IonItem>
          ))}
        </IonList>

        <IonListHeader><IonLabel>Recent</IonLabel></IonListHeader>
        <IonList lines="inset">
          {CALLS.map((c) => (
            <IonItem key={c.id} className="call-row" data-kind={c.kind}>
              <div slot="start"><Avatar name={c.name} size={44} /></div>
              <IonLabel>
                <h2 className={c.kind === "missed" ? "missed" : ""}>{c.name}{c.count ? ` (${c.count})` : ""}</h2>
                <p>
                  <IonIcon icon={c.video ? videocam : call} aria-hidden="true" />{" "}
                  <IonIcon icon={c.kind === "outgoing" ? arrowUp : arrowDown} aria-hidden="true" /> {KIND_LABEL[c.kind]}
                </p>
              </IonLabel>
              <IonNote slot="end">{c.when}</IonNote>
              <IonIcon slot="end" icon={c.video ? videocamOutline : informationCircleOutline} color="whatsapp" aria-label="Call info" />
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
