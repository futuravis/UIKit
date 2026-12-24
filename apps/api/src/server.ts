import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { buildApp } from "./app.js";
import { migrate, openDatabase } from "./db.js";

const path = process.env.DATABASE_PATH ?? "data/uikit.db";
mkdirSync(dirname(path), { recursive: true });
const db = openDatabase(path);
migrate(db);

const app = buildApp(db);
await app.listen({ port: Number(process.env.PORT ?? 3000), host: process.env.HOST ?? "127.0.0.1" });
