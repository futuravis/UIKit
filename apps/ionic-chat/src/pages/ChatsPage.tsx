import {
  IonButton, IonButtons, IonChip, IonContent, IonHeader, IonIcon, IonItem, IonItemOption, IonItemOptions, IonItemSliding,
  IonLabel, IonList, IonNote, IonPage, IonSearchbar, IonTitle, IonToolbar,
} from "@ionic/react";
import { addCircle, archiveOutline, cameraOutline, ellipsisHorizontal, ellipsisHorizontalCircleOutline, notificationsOff, pin } from "ionicons/icons";
import { useState } from "react";
import { useMatch } from "react-router-dom";
import { Avatar } from "../components/Avatar";
import { Ticks } from "../components/Ticks";
import { filterChats, lastMessage, type ChatFilter } from "../lib";
import { useChats } from "../store";
import { useMinimizeOnScroll } from "../glass";

const FILTERS: { id: ChatFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "favourites", label: "Favourites" },
  { id: "groups", label: "Groups" },
];

export function ChatsPage() {
  const onScroll = useMinimizeOnScroll();
  const { chats, typing } = useChats();
  const [filter, setFilter] = useState<ChatFilter>("all");
  const [query, setQuery] = useState("");
  const visible = filterChats(chats, filter, query);
  // On tablet and desktop the open conversation stays visible beside the list, so mark its row.
  const activeId = useMatch("/chat/:id")?.params.id;

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton aria-label="More options"><IonIcon slot="icon-only" icon={ellipsisHorizontalCircleOutline} /></IonButton>
          </IonButtons>
          <IonTitle>Chats</IonTitle>
          <IonButtons slot="end">
            <IonButton aria-label="Camera"><IonIcon slot="icon-only" icon={cameraOutline} /></IonButton>
            <IonButton aria-label="New chat" color="whatsapp"><IonIcon slot="icon-only" icon={addCircle} /></IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen scrollEvents onIonScroll={onScroll}>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Chats</IonTitle>
          </IonToolbar>
          <IonToolbar>
            <IonSearchbar placeholder="Search" value={query} onIonInput={(e) => setQuery(String(e.detail.value ?? ""))} />
          </IonToolbar>
        </IonHeader>

        <div className="chips" role="tablist" aria-label="Chat filters">
          {FILTERS.map((f) => (
            <IonChip key={f.id} role="tab" aria-selected={filter === f.id} className={filter === f.id ? "chip-on" : ""} onClick={() => setFilter(f.id)}>
              {f.label}
            </IonChip>
          ))}
        </div>

        <IonList lines="inset">
          {filter === "all" && !query && (
            <IonItem button detail={false} className="archived">
              <IonIcon icon={archiveOutline} slot="start" />
              <IonLabel>Archived</IonLabel>
              <IonNote slot="end">2</IonNote>
            </IonItem>
          )}

          {visible.map((c) => {
            const last = lastMessage(c);
            const isTyping = typing[c.id];
            return (
              <IonItemSliding key={c.id}>
                <IonItem
                  routerLink={`/chat/${c.id}`}
                  detail={false}
                  className={`chat-row ${activeId === c.id ? "selected" : ""}`}
                  data-chat={c.id}
                  aria-current={activeId === c.id ? "true" : undefined}
                >
                  <div slot="start"><Avatar name={c.name} group={c.group} /></div>
                  <IonLabel>
                    <div className="row-top">
                      <h2>{c.name}</h2>
                      <span className={`row-time ${c.unread ? "unread" : ""}`}>{c.lastLabel}</span>
                    </div>
                    <div className="row-bottom">
                      <p className={isTyping ? "typing" : ""}>
                        {isTyping ? "typing…" : (
                          <>
                            {last?.from === "me" && <Ticks tick={last.tick} />}
                            {c.group && last?.from === "them" && last.author ? `${last.author}: ` : ""}
                            {last?.text}
                          </>
                        )}
                      </p>
                      <span className="row-icons">
                        {c.muted && <IonIcon icon={notificationsOff} aria-label="Muted" />}
                        {c.pinned && !c.unread && <IonIcon icon={pin} aria-label="Pinned" />}
                        {c.unread > 0 && <span className="unread-badge" aria-label={`${c.unread} unread`}>{c.unread}</span>}
                      </span>
                    </div>
                  </IonLabel>
                </IonItem>
                <IonItemOptions side="end">
                  <IonItemOption color="medium"><IonIcon slot="top" icon={ellipsisHorizontal} />More</IonItemOption>
                  <IonItemOption color="whatsapp-dark"><IonIcon slot="top" icon={archiveOutline} />Archive</IonItemOption>
                </IonItemOptions>
              </IonItemSliding>
            );
          })}
        </IonList>

        {visible.length === 0 && <p className="empty">No chats match.</p>}
        <p className="footnote">🔒 Your personal messages are end-to-end encrypted (demo text, mock data).</p>
      </IonContent>
    </IonPage>
  );
}
