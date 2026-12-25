import {
  IonBackButton, IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonIcon, IonPage, IonTextarea, IonTitle, IonToolbar,
} from "@ionic/react";
import { add, callOutline, cameraOutline, mic, send, videocamOutline } from "ionicons/icons";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Avatar } from "../components/Avatar";
import { Ticks } from "../components/Ticks";
import { useLayout } from "../layout";
import { useChats } from "../store";

const REPLIES = ["Sounds good 👍", "Got it, thanks!", "Let me check and get back to you", "😂", "Sure, see you then"];

/** Keyed by chat id so the draft, timers and typing state never leak from one chat into the next. */
export function ChatPage() {
  const { id = "" } = useParams();
  return <Conversation key={id} id={id} />;
}

function Conversation({ id }: { id: string }) {
  const wide = useLayout() !== "phone";
  const { chats, markRead, send: sendMessage, receive, setTyping, typing } = useChats();
  const chat = chats.find((c) => c.id === id);
  const [draft, setDraft] = useState("");
  const content = useRef<HTMLIonContentElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => { if (chat?.unread) markRead(id); }, [id, chat?.unread, markRead]);
  useEffect(() => { void content.current?.scrollToBottom(200); }, [chat?.messages.length, typing[id]]);
  useEffect(() => () => { timers.current.forEach(clearTimeout); setTyping(id, false); }, [id, setTyping]);

  if (!chat) {
    return (
      <IonPage>
        <IonHeader><IonToolbar><IonButtons slot="start"><IonBackButton defaultHref="/tabs/chats" text="Chats" /></IonButtons><IonTitle>Not found</IonTitle></IonToolbar></IonHeader>
        <IonContent className="ion-padding">This chat does not exist.</IonContent>
      </IonPage>
    );
  }

  const subtitle = typing[id] ? "typing…" : chat.group ? chat.members?.join(", ") : chat.status;
  const canSend = draft.trim().length > 0;

  function onSend() {
    const text = draft.trim();
    if (!text || !chat) return;
    sendMessage(id, text);
    setDraft("");
    // Simulated reply so the conversation feels alive. Mock only.
    const reply = REPLIES[(chat.messages.length + text.length) % REPLIES.length]!;
    timers.current.push(window.setTimeout(() => setTyping(id, true), 700));
    timers.current.push(window.setTimeout(() => {
      setTyping(id, false);
      receive(id, reply, chat.group ? chat.members?.[0] : undefined);
    }, 2200));
  }

  return (
    <IonPage className="chat-page">
      <IonHeader translucent>
        <IonToolbar>
          {!wide && <IonButtons slot="start"><IonBackButton defaultHref="/tabs/chats" text="" /></IonButtons>}
          <div className="chat-title" slot="start">
            <Avatar name={chat.name} group={chat.group} size={36} />
            <div>
              <div className="chat-name">{chat.name}</div>
              <div className={`chat-sub ${typing[id] ? "typing" : ""}`}>{subtitle}</div>
            </div>
          </div>
          <IonButtons slot="end">
            <IonButton aria-label="Video call"><IonIcon slot="icon-only" icon={videocamOutline} /></IonButton>
            <IonButton aria-label="Voice call"><IonIcon slot="icon-only" icon={callOutline} /></IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent ref={content} className="wallpaper" fullscreen>
        <div className="thread">
          <div className="date-chip">Today</div>
          <div className="e2e-note">🔒 Messages are end-to-end encrypted. (Demo: mock data.)</div>
          {chat.messages.map((m, i) => {
            const prev = chat.messages[i - 1];
            const tail = !prev || prev.from !== m.from || prev.author !== m.author;
            return (
              <div key={m.id} className={`bubble-row ${m.from}`}>
                <div className={`bubble ${m.from} ${tail ? "tail" : ""}`} data-from={m.from}>
                  {chat.group && m.from === "them" && tail && m.author && <div className="author">{m.author}</div>}
                  <span className="text">{m.text}</span>
                  <span className="meta">{m.time}{m.from === "me" && <Ticks tick={m.tick} />}</span>
                </div>
              </div>
            );
          })}
          {typing[id] && (
            <div className="bubble-row them"><div className="bubble them tail typing-bubble" aria-label="typing"><i /><i /><i /></div></div>
          )}
        </div>
      </IonContent>

      <IonFooter translucent>
        <IonToolbar className="composer">
          <IonButtons slot="start"><IonButton aria-label="Attach"><IonIcon slot="icon-only" icon={add} /></IonButton></IonButtons>
          <IonTextarea
            className="composer-input"
            aria-label="Message"
            placeholder="Message"
            autoGrow
            rows={1}
            value={draft}
            onIonInput={(e) => setDraft(String(e.detail.value ?? ""))}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); } }}
          />
          <IonButtons slot="end">
            {canSend ? (
              <IonButton className="send" aria-label="Send" onClick={onSend}><IonIcon slot="icon-only" icon={send} /></IonButton>
            ) : (
              <>
                <IonButton aria-label="Camera"><IonIcon slot="icon-only" icon={cameraOutline} /></IonButton>
                <IonButton aria-label="Voice message"><IonIcon slot="icon-only" icon={mic} /></IonButton>
              </>
            )}
          </IonButtons>
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
}
