import { buildApp } from "./app.js";
import { DEFAULT_DATABASE_URL, describeError, migrate, openDatabase } from "./db.js";

const db = openDatabase(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL);

try {
  const ran = await migrate(db);
  if (ran.length) console.log(`Applied migrations: ${ran.join(", ")}`);
} catch (err) {
  console.error(`Cannot prepare the database: ${describeError(err)}`);
  await db.end();
  process.exit(1);
}

const apiToken = process.env.API_TOKEN;
if (!apiToken) console.warn("API_TOKEN is not set: write endpoints will respond 503");

const app = buildApp(db, { apiToken });
app.addHook("onClose", async () => db.end());

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => void app.close().then(() => process.exit(0)));
}

await app.listen({ port: Number(process.env.PORT ?? 3000), host: process.env.HOST ?? "127.0.0.1" });
