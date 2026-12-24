import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { migrate, openDatabase } from "./db.js";
import { seed } from "./seed.js";

const path = process.env.DATABASE_PATH ?? "data/uikit.db";
mkdirSync(dirname(path), { recursive: true });
const db = openDatabase(path);

const command = process.argv[2];
if (command === "migrate") {
  const ran = migrate(db);
  console.log(ran.length ? `Applied: ${ran.join(", ")}` : "Database is up to date");
} else if (command === "seed") {
  migrate(db);
  seed(db);
  console.log("Seeded themes and components");
} else {
  console.error("Usage: cli.ts <migrate|seed>");
  process.exit(1);
}
