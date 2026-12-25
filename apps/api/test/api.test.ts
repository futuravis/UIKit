import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createTestDb, type TestDb } from "./helpers.js";

const TOKEN = "test-token";
const auth = { authorization: `Bearer ${TOKEN}` };

let testDb: TestDb | undefined;
afterEach(async () => {
  await testDb?.cleanup();
  testDb = undefined;
});

async function setup(options: { apiToken?: string } = { apiToken: TOKEN }) {
  testDb = await createTestDb();
  return buildApp(testDb.db, options);
}

describe("themes API", () => {
  let app: Awaited<ReturnType<typeof setup>>;
  beforeEach(async () => {
    app = await setup();
  });

  it("lists seeded themes with light as default", async () => {
    const res = await app.inject("/api/themes");
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([
      { name: "dark", isDefault: false },
      { name: "light", isDefault: true },
    ]);
  });

  it("returns a theme with typed token values", async () => {
    const theme = (await app.inject("/api/themes/light")).json();
    expect(theme.tokens.color.primary).toBe("#0A84FF");
    expect(theme.tokens.spacing.md).toBe(16);
  });

  it("returns 404 for an unknown theme", async () => {
    expect((await app.inject("/api/themes/nope")).statusCode).toBe(404);
  });

  it("updates a token and rejects invalid values", async () => {
    const ok = await app.inject({ method: "PUT", url: "/api/themes/light/tokens/color/primary", headers: auth, payload: { value: "#112233" } });
    expect(ok.statusCode).toBe(204);
    expect((await app.inject("/api/themes/light")).json().tokens.color.primary).toBe("#112233");

    const badColor = await app.inject({ method: "PUT", url: "/api/themes/light/tokens/color/primary", headers: auth, payload: { value: 12 } });
    expect(badColor.statusCode).toBe(400);
    const badNumber = await app.inject({ method: "PUT", url: "/api/themes/light/tokens/spacing/md", headers: auth, payload: { value: "#FFFFFF" } });
    expect(badNumber.statusCode).toBe(400);
  });

  it("creates a theme by copying another, and rejects duplicates and missing sources", async () => {
    const created = await app.inject({ method: "POST", url: "/api/themes", headers: auth, payload: { name: "brand", copyFrom: "dark" } });
    expect(created.statusCode).toBe(201);
    expect(created.json().tokens.color.background).toBe("#000000");
    const dup = await app.inject({ method: "POST", url: "/api/themes", headers: auth, payload: { name: "brand" } });
    expect(dup.statusCode).toBe(409);
    const missingSource = await app.inject({ method: "POST", url: "/api/themes", headers: auth, payload: { name: "other", copyFrom: "nope" } });
    expect(missingSource.statusCode).toBe(404);
  });

  it("answers concurrent creates of the same theme with one 201 and the rest 409", async () => {
    const create = () => app.inject({ method: "POST", url: "/api/themes", headers: auth, payload: { name: "race", copyFrom: "light" } });
    const codes = (await Promise.all([create(), create(), create()])).map((r) => r.statusCode).sort();
    expect(codes).toEqual([201, 409, 409]);
  });

  it("protects the default theme from deletion", async () => {
    expect((await app.inject({ method: "DELETE", url: "/api/themes/light", headers: auth })).statusCode).toBe(409);
    expect((await app.inject({ method: "DELETE", url: "/api/themes/dark", headers: auth })).statusCode).toBe(204);
  });

  it("deletes a token and 404s on a missing one", async () => {
    const url = "/api/themes/light/tokens/radius/sm";
    expect((await app.inject({ method: "DELETE", url, headers: auth })).statusCode).toBe(204);
    expect((await app.inject({ method: "DELETE", url, headers: auth })).statusCode).toBe(404);
  });

  it("marks TextField stable", async () => {
    const list = (await app.inject("/api/components")).json() as { name: string; status: string }[];
    expect(list.find((c) => c.name === "TextField")?.status).toBe("stable");
  });

  it("lists the component catalog", async () => {
    const list = (await app.inject("/api/components")).json();
    expect(list.map((c: { name: string }) => c.name)).toEqual(["Avatar", "Badge", "Button", "Card", "TextField", "Toggle"]);
  });
});

describe("write authentication", () => {
  const write = { method: "PUT" as const, url: "/api/themes/light/tokens/color/primary", payload: { value: "#112233" } };

  it("rejects writes without a token", async () => {
    const app = await setup();
    expect((await app.inject(write)).statusCode).toBe(401);
    expect((await app.inject("/api/themes/light")).json().tokens.color.primary).toBe("#0A84FF");
  });

  it("rejects writes with a wrong token", async () => {
    const app = await setup();
    expect((await app.inject({ ...write, headers: { authorization: "Bearer nope" } })).statusCode).toBe(401);
  });

  it("accepts writes with the right token", async () => {
    const app = await setup();
    expect((await app.inject({ ...write, headers: auth })).statusCode).toBe(204);
  });

  it("keeps reads public", async () => {
    const app = await setup();
    expect((await app.inject("/api/themes")).statusCode).toBe(200);
  });

  it("fails closed with 503 when no token is configured", async () => {
    const app = await setup({});
    expect((await app.inject({ ...write, headers: auth })).statusCode).toBe(503);
    expect((await app.inject("/api/themes")).statusCode).toBe(200);
  });
});
