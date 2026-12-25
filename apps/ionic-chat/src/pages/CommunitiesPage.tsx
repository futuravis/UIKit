import { IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonNote, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import { add, chevronForward, megaphoneOutline, people } from "ionicons/icons";
import { Avatar } from "../components/Avatar";
import { COMMUNITIES } from "../data";
import { useMinimizeOnScroll } from "../glass";

export function CommunitiesPage() {
  const onScroll = useMinimizeOnScroll();
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar><IonTitle>Communities</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent fullscreen scrollEvents onIonScroll={onScroll}>
        <IonHeader collapse="condense">
          <IonToolbar><IonTitle size="large">Communities</IonTitle></IonToolbar>
        </IonHeader>

        <IonList lines="none" className="card-list">
          <IonItem button detail={false}>
            <span slot="start" className="community-icon new"><IonIcon icon={people} /><span className="plus"><IonIcon icon={add} /></span></span>
            <IonLabel><h2>New community</h2></IonLabel>
          </IonItem>
        </IonList>

        {COMMUNITIES.map((m) => (
          <IonList key={m.id} lines="inset" className="card-list">
            <IonItem button detail={false}>
              <span slot="start" className="community-icon"><IonIcon icon={people} /></span>
              <IonLabel><h2 className="community-name">{m.name}</h2></IonLabel>
            </IonItem>
            {m.groups.map((g) => (
              <IonItem key={g.name} button detail={false}>
                <div slot="start">
                  {g.name === "Announcements"
                    ? <span className="announce-icon"><IonIcon icon={megaphoneOutline} /></span>
                    : <Avatar name={g.name} size={40} group />}
                </div>
                <IonLabel><h3>{g.name}</h3><p>{g.last}</p></IonLabel>
                <IonNote slot="end">{g.time}</IonNote>
              </IonItem>
            ))}
            <IonItem button detail={false}>
              <IonIcon slot="start" icon={chevronForward} color="medium" />
              <IonLabel color="medium">View all</IonLabel>
            </IonItem>
          </IonList>
        ))}
      </IonContent>
    </IonPage>
  );
}
