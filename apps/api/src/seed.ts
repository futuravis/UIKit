import { type Db, withTransaction } from "./db.js";

const light = {
  color: {
    primary: "#0A84FF", onPrimary: "#FFFFFF", background: "#F2F2F7", surface: "#FFFFFF",
    textPrimary: "#111111", textSecondary: "#6B6B70", border: "#D1D1D6",
    success: "#34C759", warning: "#FF9F0A", danger: "#FF3B30",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 4, md: 8, lg: 16 },
  fontSize: { caption: 12, body: 17, title: 22, largeTitle: 34 },
};

const darkColors = {
  primary: "#0A84FF", onPrimary: "#FFFFFF", background: "#000000", surface: "#1C1C1E",
  textPrimary: "#FFFFFF", textSecondary: "#98989D", border: "#38383A",
  success: "#30D158", warning: "#FF9F0A", danger: "#FF453A",
};

const components = [
  ["Button", "Primary and secondary actions with loading and disabled states.", "stable"],
  ["Card", "Surface container with border and corner radius from tokens.", "stable"],
  ["Badge", "Small status label using semantic colors.", "stable"],
  ["TextField", "Single-line text input with label and error state.", "stable"],
  ["Toggle", "On/off switch with a label, tinted with the primary color.", "stable"],
  ["Avatar", "Circular identity badge showing the initials of a name.", "stable"],
] as const;

/** Idempotent: inserts the default themes and component catalog only when missing. Never overwrites edits. */
export async function seed(db: Db): Promise<void> {
  await withTransaction(db, async (client) => {
    const themes = [
      ["light", true, light],
      ["dark", false, { ...light, color: darkColors }],
    ] as const;
    for (const [name, isDefault, tokens] of themes) {
      await client.query("INSERT INTO themes (name, is_default) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING", [name, isDefault]);
      const { rows } = await client.query<{ id: number }>("SELECT id FROM themes WHERE name = $1", [name]);
      const id = rows[0]!.id;
      for (const [category, values] of Object.entries(tokens)) {
        for (const [token, value] of Object.entries(values)) {
          await client.query(
            "INSERT INTO tokens (theme_id, category, name, value) VALUES ($1, $2, $3, $4) ON CONFLICT (theme_id, category, name) DO NOTHING",
            [id, category, token, String(value)],
          );
        }
      }
    }
    for (const [name, description, status] of components) {
      await client.query("INSERT INTO components (name, description, status) VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING", [
        name,
        description,
        status,
      ]);
    }
  });
}
