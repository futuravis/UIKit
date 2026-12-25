import { IonIcon } from "@ionic/react";
import { checkmark, checkmarkDone } from "ionicons/icons";
import type { Tick } from "../data";

const LABEL: Record<Tick, string> = { sent: "Sent", delivered: "Delivered", read: "Read" };

export function Ticks({ tick }: { tick?: Tick }) {
  if (!tick) return null;
  return (
    <IonIcon
      className={`ticks ${tick}`}
      icon={tick === "sent" ? checkmark : checkmarkDone}
      aria-label={LABEL[tick]}
      role="img"
    />
  );
}
