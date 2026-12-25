import { setupIonicReact } from "@ionic/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/palettes/dark.system.css";
import "./theme.css";
import "./glass.css";
import { applyTint, loadTint } from "./glass";
import { applyMotionTokens } from "./motion";

// iOS look on every platform, to compare against the native iPhone app.
setupIonicReact({ mode: "ios" });
// Restore the saved Liquid Glass transparency before the first paint.
applyTint(loadTint());
// Publish motion tokens (springs, durations) as CSS variables for the stylesheets.
applyMotionTokens();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
