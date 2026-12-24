import { ComponentInfo, Theme, ThemeSummary, type TokenCategory, type TokenValue } from "@uikit/api-contract";
import { z } from "zod";

const TOKEN_KEY = "uikit.apiToken";
export const getToken = () => sessionStorage.getItem(TOKEN_KEY) ?? "";
export const setToken = (token: string) => (token ? sessionStorage.setItem(TOKEN_KEY, token) : sessionStorage.removeItem(TOKEN_KEY));

async function request(path: string, init?: RequestInit): Promise<Response> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = getToken();
  if (token && init?.method && init.method !== "GET") headers.Authorization = `Bearer ${token}`;
  const res = await fetch(path, { ...init, headers });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  return res;
}

export const api = {
  listThemes: async () => z.array(ThemeSummary).parse(await (await request("/api/themes")).json()),
  listComponents: async () => z.array(ComponentInfo).parse(await (await request("/api/components")).json()),
  getTheme: async (name: string) => Theme.parse(await (await request(`/api/themes/${name}`)).json()),
  createTheme: async (name: string, copyFrom?: string) =>
    Theme.parse(await (await request("/api/themes", { method: "POST", body: JSON.stringify({ name, copyFrom }) })).json()),
  deleteTheme: async (name: string) => void (await request(`/api/themes/${name}`, { method: "DELETE" })),
  setToken: async (theme: string, category: TokenCategory, token: string, value: TokenValue) =>
    void (await request(`/api/themes/${theme}/tokens/${category}/${token}`, { method: "PUT", body: JSON.stringify({ value }) })),
};
