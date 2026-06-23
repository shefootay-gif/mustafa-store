import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import * as dotenv from "dotenv";

dotenv.config();

async function runMigrate() {
  const sql = postgres(process.env.DATABASE_URL!, { max: 1, ssl: "require" });
  const db = drizzle(sql);

  console.log("Running migrations...");
  try {
    await migrate(db, { migrationsFolder: "./db/migrations" });
    console.log("Migrations complete!");
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
  process.exit(0);
}

runMigrate();
