import { CreateThemeRequest, SetTokenRequest, ThemeName, TokenCategory, TokenName, tokenValueSchema } from "@uikit/api-contract";
import { createHash, timingSafeEqual } from "node:crypto";
import Fastify from "fastify";
import { ZodError } from "zod";
import type { Db } from "./db.js";
import { createRepo, HttpError } from "./repo.js";

const digest = (value: string) => createHash("sha256").update(value).digest();
const READ_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export interface AppOptions {
  /** Bearer token required for write requests. When unset, all writes are rejected with 503. */
  apiToken?: string;
}

export function buildApp(db: Db, options: AppOptions = {}) {
  const app = Fastify({ logger: process.env.NODE_ENV !== "test" });
  const repo = createRepo(db);

  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof ZodError) return reply.code(400).send({ error: "Validation failed", details: err.issues });
    if (err instanceof HttpError) return reply.code(err.status).send({ error: err.message });
    app.log.error(err);
    return reply.code(500).send({ error: "Internal server error" });
  });

  app.addHook("onRequest", async (req, reply) => {
    if (READ_METHODS.has(req.method) || !req.url.startsWith("/api")) return;
    if (!options.apiToken) return reply.code(503).send({ error: "Write access is not configured (set API_TOKEN)" });
    const match = /^Bearer (.+)$/.exec(req.headers.authorization ?? "");
    if (!match || !timingSafeEqual(digest(match[1]!), digest(options.apiToken))) {
      return reply.code(401).header("WWW-Authenticate", "Bearer").send({ error: "Missing or invalid token" });
    }
  });

  app.get("/health", async () => ({ status: "ok" }));

  app.get("/api/themes", async () => repo.listThemes());

  app.get("/api/themes/:name", async (req) => repo.getTheme(ThemeName.parse((req.params as { name: string }).name)));

  app.post("/api/themes", async (req, reply) => {
    const body = CreateThemeRequest.parse(req.body);
    return reply.code(201).send(await repo.createTheme(body.name, body.copyFrom));
  });

  app.delete("/api/themes/:name", async (req, reply) => {
    await repo.deleteTheme(ThemeName.parse((req.params as { name: string }).name));
    return reply.code(204).send();
  });

  const tokenParams = (params: unknown) => {
    const p = params as { name: string; category: string; token: string };
    return { theme: ThemeName.parse(p.name), category: TokenCategory.parse(p.category), token: TokenName.parse(p.token) };
  };

  app.put("/api/themes/:name/tokens/:category/:token", async (req, reply) => {
    const { theme, category, token } = tokenParams(req.params);
    const { value } = SetTokenRequest.parse(req.body);
    tokenValueSchema(category).parse(value);
    await repo.setToken(theme, category, token, value);
    return reply.code(204).send();
  });

  app.delete("/api/themes/:name/tokens/:category/:token", async (req, reply) => {
    const { theme, category, token } = tokenParams(req.params);
    await repo.deleteToken(theme, category, token);
    return reply.code(204).send();
  });

  app.get("/api/components", async () => repo.listComponents());

  return app;
}
