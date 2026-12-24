import { Theme, ThemeSummary, type TokenCategory, type TokenValue } from "@uikit/api-contract";
import { z } from "zod";

async function request(path: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(path, { headers: { "Content-Type": "application/json" }, ...init });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  return res;
}

export const api = {
  listThemes: async () => z.array(ThemeSummary).parse(await (await request("/api/themes")).json()),
  getTheme: async (name: string) => Theme.parse(await (await request(`/api/themes/${name}`)).json()),
  createTheme: async (name: string, copyFrom?: string) =>
    Theme.parse(await (await request("/api/themes", { method: "POST", body: JSON.stringify({ name, copyFrom }) })).json()),
  deleteTheme: async (name: string) => void (await request(`/api/themes/${name}`, { method: "DELETE" })),
  setToken: async (theme: string, category: TokenCategory, token: string, value: TokenValue) =>
    void (await request(`/api/themes/${theme}/tokens/${category}/${token}`, { method: "PUT", body: JSON.stringify({ value }) })),
};
