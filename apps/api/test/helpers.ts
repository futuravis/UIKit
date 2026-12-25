import { randomBytes } from "node:crypto";
import pg from "pg";
import { type Db, migrate, openDatabase } from "../src/db.js";
import { seed } from "../src/seed.js";

export const TEST_DATABASE_URL = process.env.TEST_DATABASE_URL ?? "postgres://localhost:5432/uikit_test";

export interface TestDb {
  db: Db;
  schema: string;
  /** Opens another pool on the same schema, for concurrency tests. Closed by `cleanup`. */
  extraPool(): Db;
  cleanup(): Promise<void>;
}

/** Creates an empty schema with a random name and a pool whose search_path points at it. */
export async function createTestDb(options: { migrate?: boolean; seed?: boolean } = { migrate: true, seed: true }): Promise<TestDb> {
  const schema = `t_${randomBytes(6).toString("hex")}`;
  const admin = new pg.Client({ connectionString: TEST_DATABASE_URL });
  await admin.connect();
  await admin.query(`CREATE SCHEMA ${schema}`);
  await admin.end();

  const pools: Db[] = [];
  const open = () => {
    const pool = openDatabase(TEST_DATABASE_URL, { searchPath: schema });
    pools.push(pool);
    return pool;
  };
  const db = open();
  if (options.migrate) await migrate(db);
  if (options.seed) await seed(db);

  return {
    db,
    schema,
    extraPool: open,
    async cleanup() {
      await Promise.all(pools.map((p) => p.end()));
      const c = new pg.Client({ connectionString: TEST_DATABASE_URL });
      await c.connect();
      await c.query(`DROP SCHEMA ${schema} CASCADE`);
      await c.end();
    },
  };
}
