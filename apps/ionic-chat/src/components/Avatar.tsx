import { IonIcon } from "@ionic/react";
import { people } from "ionicons/icons";
import { avatarColor, initials } from "../lib";

interface Props {
  name: string;
  size?: number;
  group?: boolean;
  /** Status ring: "new" for unseen updates, "seen" for viewed ones. */
  ring?: "new" | "seen";
}

export function Avatar({ name, size = 52, group, ring }: Props) {
  const inner = (
    <span className="avatar" style={{ width: size, height: size, background: avatarColor(name), fontSize: size * 0.38 }} aria-hidden="true">
      {group ? <IonIcon icon={people} style={{ fontSize: size * 0.5 }} /> : initials(name)}
    </span>
  );
  if (!ring) return inner;
  return <span className={`avatar-ring ${ring}`} style={{ padding: 2.5 }}>{inner}</span>;
}
