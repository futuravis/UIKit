import type { ComponentInfo, Theme, ThemeSummary, ThemeTokens, TokenCategory, TokenValue } from "@uikit/api-contract";
import type { Db } from "./db.js";

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

const NUMERIC: TokenCategory[] = ["spacing", "radius", "fontSize"];

export function createRepo(db: Db) {
  const themeRow = (name: string) =>
    db.prepare("SELECT id, name, is_default AS isDefault FROM themes WHERE name = ?").get(name) as
      | { id: number; name: string; isDefault: number }
      | undefined;

  const requireTheme = (name: string) => {
    const row = themeRow(name);
    if (!row) throw new HttpError(404, `Theme '${name}' not found`);
    return row;
  };

  return {
    listThemes(): ThemeSummary[] {
      const rows = db.prepare("SELECT name, is_default AS isDefault FROM themes ORDER BY name").all() as { name: string; isDefault: number }[];
      return rows.map((r) => ({ name: r.name, isDefault: r.isDefault === 1 }));
    },

    getTheme(name: string): Theme {
      const theme = requireTheme(name);
      const rows = db
        .prepare("SELECT category, name, value FROM tokens WHERE theme_id = ? ORDER BY category, name")
        .all(theme.id) as { category: TokenCategory; name: string; value: string }[];
      const tokens: ThemeTokens = { color: {}, spacing: {}, radius: {}, fontSize: {} };
      for (const r of rows) {
        (tokens[r.category] as Record<string, TokenValue>)[r.name] = NUMERIC.includes(r.category) ? Number(r.value) : r.value;
      }
      return { name: theme.name, isDefault: theme.isDefault === 1, tokens };
    },

    createTheme(name: string, copyFrom?: string): Theme {
      if (themeRow(name)) throw new HttpError(409, `Theme '${name}' already exists`);
      const source = copyFrom ? requireTheme(copyFrom) : undefined;
      db.transaction(() => {
        const { lastInsertRowid } = db.prepare("INSERT INTO themes (name) VALUES (?)").run(name);
        if (source) {
          db.prepare("INSERT INTO tokens (theme_id, category, name, value) SELECT ?, category, name, value FROM tokens WHERE theme_id = ?").run(
            lastInsertRowid,
            source.id,
          );
        }
      })();
      return this.getTheme(name);
    },

    deleteTheme(name: string): void {
      const theme = requireTheme(name);
      if (theme.isDefault === 1) throw new HttpError(409, "The default theme cannot be deleted");
      db.prepare("DELETE FROM themes WHERE id = ?").run(theme.id);
    },

    setToken(themeName: string, category: TokenCategory, name: string, value: TokenValue): void {
      const theme = requireTheme(themeName);
      db.prepare(
        `INSERT INTO tokens (theme_id, category, name, value) VALUES (?, ?, ?, ?)
         ON CONFLICT (theme_id, category, name) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
      ).run(theme.id, category, name, String(value));
    },

    deleteToken(themeName: string, category: TokenCategory, name: string): void {
      const theme = requireTheme(themeName);
      const { changes } = db.prepare("DELETE FROM tokens WHERE theme_id = ? AND category = ? AND name = ?").run(theme.id, category, name);
      if (changes === 0) throw new HttpError(404, `Token '${category}.${name}' not found`);
    },

    listComponents(): ComponentInfo[] {
      return db.prepare("SELECT name, description, status FROM components ORDER BY name").all() as ComponentInfo[];
    },
  };
}

export type Repo = ReturnType<typeof createRepo>;
