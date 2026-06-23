import { spawnSync } from "node:child_process";
import pg from "pg";

const { Client } = pg;

const databaseUrl = process.env.DATABASE_URL;

function run(command: string, args: string[]) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

async function tableExists(client: pg.Client, schema: string, table: string) {
  const result = await client.query(
    `
      select 1
      from information_schema.tables
      where table_schema = $1 and table_name = $2
      limit 1
    `,
    [schema, table],
  );

  return result.rowCount > 0;
}

async function main() {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required before running database deployment.");
  }

  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    const hasMigrationHistory = await tableExists(client, "drizzle", "__drizzle_migrations");
    const hasExistingStoreTables =
      (await tableExists(client, "public", "users")) ||
      (await tableExists(client, "public", "products")) ||
      (await tableExists(client, "public", "orders"));

    if (hasMigrationHistory || !hasExistingStoreTables) {
      run("npx", ["drizzle-kit", "migrate"]);
      return;
    }

    console.warn(
      "[deploy-migrate] Existing store tables were found without Drizzle migration history. " +
        "Running drizzle-kit push once to align the existing Render database.",
    );
    run("npx", ["drizzle-kit", "push"]);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
