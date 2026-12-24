import { TOKEN_CATEGORIES, type ComponentInfo, type Theme, type ThemeSummary, type TokenCategory, type TokenValue } from "@uikit/api-contract";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { api, getToken, setToken } from "./api";

function initials(name: string): string {
  const letters = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]);
  return letters.length ? letters.join("").toUpperCase() : "?";
}

function Preview({ theme, components }: { theme: Theme; components: ComponentInfo[] }) {
  const { color: c, spacing: s, radius: r, fontSize: f } = theme.tokens;
  const px = (n: number | undefined) => `${n ?? 0}px`;
  const style: CSSProperties = { background: c.background, padding: px(s.lg), borderRadius: px(r.lg), color: c.textPrimary };
  const button = (bg: string | undefined, fg: string | undefined, border?: string): CSSProperties => ({
    background: bg, color: fg, border: border ? `1px solid ${border}` : "none",
    padding: `${px(s.sm)} ${px(s.md)}`, borderRadius: px(r.md), fontSize: px(f.body), cursor: "pointer",
  });
  return (
    <div style={style}>
      <div style={{ fontSize: px(f.largeTitle), fontWeight: 700 }}>Preview</div>
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: px(r.md), padding: px(s.md), margin: `${px(s.md)} 0` }}>
        <div style={{ fontSize: px(f.title) }}>Card title</div>
        <div style={{ fontSize: px(f.body), color: c.textSecondary }}>Secondary text on a surface.</div>
        <div style={{ display: "flex", gap: px(s.sm), marginTop: px(s.md), alignItems: "center" }}>
          <button style={button(c.primary, c.onPrimary)}>Primary</button>
          <button style={button("transparent", c.primary, c.primary)}>Secondary</button>
          {(["success", "warning", "danger"] as const).map((k) => (
            <span key={k} style={{ background: c[k], color: "#fff", fontSize: px(f.caption), padding: `${px(s.xs)} ${px(s.sm)}`, borderRadius: px(r.sm) }}>
              {k}
            </span>
          ))}
        </div>
      </div>
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: px(r.md), padding: px(s.md), display: "grid", gap: px(s.md) }}>
        <label style={{ display: "grid", gap: px(s.xs), fontSize: px(f.caption), color: c.textSecondary }}>
          Name
          <input
            readOnly
            value="Siva Ram"
            style={{ font: "inherit", fontSize: px(f.body), color: c.textPrimary, background: c.surface, border: `1px solid ${c.border}`, borderRadius: px(r.md), padding: px(s.sm) }}
          />
        </label>
        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: px(f.body) }}>
          Notifications
          <span style={{ width: 44, height: 26, borderRadius: 13, background: c.primary, position: "relative", display: "inline-block" }}>
            <span style={{ position: "absolute", right: 3, top: 3, width: 20, height: 20, borderRadius: 10, background: c.onPrimary }} />
          </span>
        </label>
        <div style={{ display: "flex", gap: px(s.sm) }}>
          {[40, 56].map((size) => (
            <span
              key={size}
              style={{ width: size, height: size, borderRadius: "50%", background: c.primary, color: c.onPrimary, display: "grid", placeItems: "center", fontSize: size * 0.4, fontWeight: 600 }}
            >
              {initials(size === 40 ? "Siva Ram" : "Design System")}
            </span>
          ))}
        </div>
      </div>
      <h3 style={{ fontSize: px(f.title), margin: `${px(s.lg)} 0 ${px(s.sm)}` }}>Components</h3>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: px(f.body) }}>
        {components.map((comp) => (
          <li key={comp.name} style={{ display: "flex", justifyContent: "space-between", padding: `${px(s.xs)} 0`, borderBottom: `1px solid ${c.border}` }}>
            <span>{comp.name}</span>
            <span style={{ color: comp.status === "stable" ? c.success : c.warning, fontSize: px(f.caption) }}>{comp.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TokenRow(props: { category: TokenCategory; name: string; value: TokenValue; onSave: (v: TokenValue) => Promise<void> }) {
  const { category, name, value, onSave } = props;
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  const commit = () => {
    if (draft === String(value)) return;
    void onSave(category === "color" ? draft : Number(draft));
  };
  return (
    <label className="row">
      <span>{name}</span>
      {category === "color" && (
        <input type="color" value={draft.slice(0, 7)} onChange={(e) => setDraft(e.target.value.toUpperCase())} onBlur={commit} />
      )}
      <input value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()} />
    </label>
  );
}

export function App() {
  const [themes, setThemes] = useState<ThemeSummary[]>([]);
  const [selected, setSelected] = useState("light");
  const [theme, setTheme] = useState<Theme>();
  const [components, setComponents] = useState<ComponentInfo[]>([]);
  const [error, setError] = useState<string>();
  const [token, setTokenState] = useState(getToken());

  const guard = useCallback(async (fn: () => Promise<void>) => {
    try {
      setError(undefined);
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  const loadThemes = useCallback(() => guard(async () => setThemes(await api.listThemes())), [guard]);
  const loadTheme = useCallback(() => guard(async () => setTheme(await api.getTheme(selected))), [guard, selected]);

  useEffect(() => void guard(async () => setComponents(await api.listComponents())), [guard]);
  useEffect(() => void loadThemes(), [loadThemes]);
  useEffect(() => void loadTheme(), [loadTheme]);

  const saveToken = (category: TokenCategory, name: string) => (value: TokenValue) =>
    guard(async () => {
      await api.setToken(selected, category, name, value);
      await loadTheme();
    });

  const newTheme = () =>
    guard(async () => {
      const name = prompt(`New theme name (copied from '${selected}')`);
      if (!name) return;
      await api.createTheme(name, selected);
      await loadThemes();
      setSelected(name);
    });

  const removeTheme = () =>
    guard(async () => {
      if (!confirm(`Delete theme '${selected}'?`)) return;
      await api.deleteTheme(selected);
      await loadThemes();
      setSelected(themes.find((t) => t.isDefault)?.name ?? "light");
    });

  return (
    <main>
      <header>
        <h1>Design System Admin</h1>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          {themes.map((t) => (
            <option key={t.name} value={t.name}>
              {t.name}
              {t.isDefault ? " (default)" : ""}
            </option>
          ))}
        </select>
        <input
          type="password"
          aria-label="API token"
          placeholder="API token (for edits)"
          value={token}
          onChange={(e) => {
            setTokenState(e.target.value);
            setToken(e.target.value);
          }}
        />
        <button onClick={newTheme}>Duplicate as new theme</button>
        <button onClick={removeTheme} disabled={theme?.isDefault}>
          Delete theme
        </button>
      </header>
      {error && <p role="alert" className="error">{error}</p>}
      {theme && (
        <div className="grid">
          <section>
            {TOKEN_CATEGORIES.map((category) => (
              <fieldset key={category}>
                <legend>{category}</legend>
                {Object.entries(theme.tokens[category]).map(([name, value]) => (
                  <TokenRow key={`${selected}-${category}-${name}`} category={category} name={name} value={value} onSave={saveToken(category, name)} />
                ))}
              </fieldset>
            ))}
          </section>
          <Preview theme={theme} components={components} />
        </div>
      )}
    </main>
  );
}
