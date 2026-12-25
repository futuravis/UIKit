import { DEFAULT_DATABASE_URL, describeError, migrate, openDatabase } from "./db.js";
import { seed } from "./seed.js";

const command = process.argv[2];
if (command !== "migrate" && command !== "seed") {
  console.error("Usage: cli.ts <migrate|seed>");
  process.exit(1);
}

const db = openDatabase(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL);
try {
  const ran = await migrate(db);
  console.log(ran.length ? `Applied: ${ran.join(", ")}` : "Database is up to date");
  if (command === "seed") {
    await seed(db);
    console.log("Seeded themes and components");
  }
} catch (err) {
  console.error(describeError(err));
  process.exitCode = 1;
} finally {
  await db.end();
}
