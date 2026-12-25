import { mkdtemp, readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { migrate } from "../src/db.js";
import { seed } from "../src/seed.js";
import { createTestDb, type TestDb } from "./helpers.js";

const MIGRATIONS = join(dirname(fileURLToPath(import.meta.url)), "..", "migrations");

let testDb: TestDb | undefined;
afterEach(async () => {
  await testDb?.cleanup();
  testDb = undefined;
});

const count = async (db: TestDb["db"], table: string) => Number((await db.query(`SELECT count(*) FROM ${table}`)).rows[0].count);

describe("migrations", () => {
  it("applies every file once and is a no-op afterwards", async () => {
    testDb = await createTestDb({});
    const files = (await readdir(MIGRATIONS)).filter((f) => f.endsWith(".sql")).sort();
    expect(await migrate(testDb.db)).toEqual(files);
    expect(await migrate(testDb.db)).toEqual([]);
  });

  it("applies each migration once when processes run concurrently", async () => {
    testDb = await createTestDb({});
    const pools = [testDb.db, testDb.extraPool(), testDb.extraPool()];
    const results = await Promise.all(pools.map((p) => migrate(p)));
    expect(results.flat().sort()).toEqual((await readdir(MIGRATIONS)).filter((f) => f.endsWith(".sql")).sort());
    expect(await count(testDb.db, "schema_migrations")).toBe(results.flat().length);
  });

  it("rolls back a failing migration and does not record it", async () => {
    testDb = await createTestDb({});
    const dir = await mkdtemp(join(tmpdir(), "mig-"));
    for (const f of await readdir(MIGRATIONS)) await writeFile(join(dir, f), await readFile(join(MIGRATIONS, f)));
    await writeFile(join(dir, "999_broken.sql"), "CREATE TABLE half_done (id int); SELECT * FROM does_not_exist;");

    await expect(migrate(testDb.db, dir)).rejects.toThrow(/999_broken\.sql/);
    const table = await testDb.db.query("SELECT to_regclass('half_done') AS t");
    expect(table.rows[0].t).toBeNull();
    const recorded = await testDb.db.query("SELECT name FROM schema_migrations WHERE name = '999_broken.sql'");
    expect(recorded.rowCount).toBe(0);
  });
});

describe("seed", () => {
  it("does not duplicate rows or overwrite edits when run again", async () => {
    testDb = await createTestDb();
    const before = { tokens: await count(testDb.db, "tokens"), components: await count(testDb.db, "components") };
    await testDb.db.query("UPDATE tokens SET value = '#123456' WHERE name = 'primary'");

    await seed(testDb.db);

    expect(await count(testDb.db, "tokens")).toBe(before.tokens);
    expect(await count(testDb.db, "components")).toBe(before.components);
    const { rows } = await testDb.db.query("SELECT DISTINCT value FROM tokens WHERE name = 'primary'");
    expect(rows).toEqual([{ value: "#123456" }]);
  });
});
