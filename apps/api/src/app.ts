import { CreateThemeRequest, SetTokenRequest, ThemeName, TokenCategory, TokenName, tokenValueSchema } from "@uikit/api-contract";
import Fastify from "fastify";
import { ZodError } from "zod";
import type { Db } from "./db.js";
import { createRepo, HttpError } from "./repo.js";

export function buildApp(db: Db) {
  const app = Fastify({ logger: process.env.NODE_ENV !== "test" });
  const repo = createRepo(db);

  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof ZodError) return reply.code(400).send({ error: "Validation failed", details: err.issues });
    if (err instanceof HttpError) return reply.code(err.status).send({ error: err.message });
    app.log.error(err);
    return reply.code(500).send({ error: "Internal server error" });
  });

  app.get("/health", async () => ({ status: "ok" }));

  app.get("/api/themes", async () => repo.listThemes());

  app.get("/api/themes/:name", async (req) => repo.getTheme(ThemeName.parse((req.params as { name: string }).name)));

  app.post("/api/themes", async (req, reply) => {
    const body = CreateThemeRequest.parse(req.body);
    return reply.code(201).send(repo.createTheme(body.name, body.copyFrom));
  });

  app.delete("/api/themes/:name", async (req, reply) => {
    repo.deleteTheme(ThemeName.parse((req.params as { name: string }).name));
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
    repo.setToken(theme, category, token, value);
    return reply.code(204).send();
  });

  app.delete("/api/themes/:name/tokens/:category/:token", async (req, reply) => {
    const { theme, category, token } = tokenParams(req.params);
    repo.deleteToken(theme, category, token);
    return reply.code(204).send();
  });

  app.get("/api/components", async () => repo.listComponents());

  return app;
}
