import type { ComponentInfo, Theme, ThemeSummary, ThemeTokens, TokenCategory, TokenValue } from "@uikit/api-contract";
import { type Db, withTransaction } from "./db.js";

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

const NUMERIC: TokenCategory[] = ["spacing", "radius", "fontSize"];
const UNIQUE_VIOLATION = "23505";

type ThemeRow = { id: number; name: string; isDefault: boolean };

export function createRepo(db: Db) {
  const themeRow = async (name: string) =>
    (await db.query<ThemeRow>('SELECT id, name, is_default AS "isDefault" FROM themes WHERE name = $1', [name])).rows[0];

  const requireTheme = async (name: string) => {
    const row = await themeRow(name);
    if (!row) throw new HttpError(404, `Theme '${name}' not found`);
    return row;
  };

  const repo = {
    async listThemes(): Promise<ThemeSummary[]> {
      const { rows } = await db.query<ThemeSummary>('SELECT name, is_default AS "isDefault" FROM themes ORDER BY name');
      return rows;
    },

    async getTheme(name: string): Promise<Theme> {
      const theme = await requireTheme(name);
      const { rows } = await db.query<{ category: TokenCategory; name: string; value: string }>(
        "SELECT category, name, value FROM tokens WHERE theme_id = $1 ORDER BY category, name",
        [theme.id],
      );
      const tokens: ThemeTokens = { color: {}, spacing: {}, radius: {}, fontSize: {} };
      for (const r of rows) {
        (tokens[r.category] as Record<string, TokenValue>)[r.name] = NUMERIC.includes(r.category) ? Number(r.value) : r.value;
      }
      return { name: theme.name, isDefault: theme.isDefault, tokens };
    },

    async createTheme(name: string, copyFrom?: string): Promise<Theme> {
      const source = copyFrom ? await requireTheme(copyFrom) : undefined;
      try {
        await withTransaction(db, async (client) => {
          const { rows } = await client.query<{ id: number }>("INSERT INTO themes (name) VALUES ($1) RETURNING id", [name]);
          if (source) {
            await client.query(
              "INSERT INTO tokens (theme_id, category, name, value) SELECT $1, category, name, value FROM tokens WHERE theme_id = $2",
              [rows[0]!.id, source.id],
            );
          }
        });
      } catch (err) {
        if ((err as { code?: string }).code === UNIQUE_VIOLATION) throw new HttpError(409, `Theme '${name}' already exists`);
        throw err;
      }
      return repo.getTheme(name);
    },

    async deleteTheme(name: string): Promise<void> {
      const theme = await requireTheme(name);
      if (theme.isDefault) throw new HttpError(409, "The default theme cannot be deleted");
      await db.query("DELETE FROM themes WHERE id = $1", [theme.id]);
    },

    async setToken(themeName: string, category: TokenCategory, name: string, value: TokenValue): Promise<void> {
      const theme = await requireTheme(themeName);
      await db.query(
        `INSERT INTO tokens (theme_id, category, name, value) VALUES ($1, $2, $3, $4)
         ON CONFLICT (theme_id, category, name) DO UPDATE SET value = excluded.value, updated_at = now()`,
        [theme.id, category, name, String(value)],
      );
    },

    async deleteToken(themeName: string, category: TokenCategory, name: string): Promise<void> {
      const theme = await requireTheme(themeName);
      const { rowCount } = await db.query("DELETE FROM tokens WHERE theme_id = $1 AND category = $2 AND name = $3", [
        theme.id,
        category,
        name,
      ]);
      if (!rowCount) throw new HttpError(404, `Token '${category}.${name}' not found`);
    },

    async listComponents(): Promise<ComponentInfo[]> {
      return (await db.query<ComponentInfo>("SELECT name, description, status FROM components ORDER BY name")).rows;
    },
  };
  return repo;
}

export type Repo = ReturnType<typeof createRepo>;
