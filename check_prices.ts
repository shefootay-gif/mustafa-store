import { getDb } from "./api/queries/connection";
import { products } from "./db/schema";
import { sql } from "drizzle-orm";

async function main() {
  const db = getDb();
  const res = await db.select().from(products).limit(5);
  console.log("Prices in DB:");
  res.forEach(r => console.log(`${r.name}: price=${r.price}, salePrice=${r.salePrice}`));
  process.exit(0);
}

main().catch(console.error);
