import { getDb } from "./api/queries/connection";
import { products } from "./db/schema";
import { eq } from "drizzle-orm";

async function main() {
  const db = getDb();
  const prices = {
    "iPhone 15 Pro Max": { price: "64000.00", salePrice: "61000.00" },
    "Samsung Galaxy S24 Ultra": { price: "56000.00", salePrice: "52000.00" },
    "MacBook Pro M3": { price: "89000.00", salePrice: "85000.00" },
    "Dell XPS 15": { price: "95000.00", salePrice: "89000.00" },
    "iPad Pro 12.9": { price: "62000.00", salePrice: "59000.00" },
    "Samsung Galaxy Tab S9": { price: "44000.00", salePrice: "39900.00" },
    "AirPods Pro 2": { price: "12500.00", salePrice: "11200.00" },
    "Sony WH-1000XM5": { price: "19500.00", salePrice: "17900.00" },
    "PlayStation 5": { price: "28000.00", salePrice: "25500.00" },
    "Xbox Series X": { price: "29000.00", salePrice: "27000.00" },
    "Apple Watch Ultra 2": { price: "42000.00", salePrice: "39500.00" },
    "Anker PowerCore 20000": { price: "2500.00", salePrice: "1900.00" },
    "Samsung 65 Inch 4K Crystal UHD Smart TV": { price: "27000.00", salePrice: "24000.00" },
    "De'Longhi Dedica Style Espresso Machine": { price: "10500.00", salePrice: "8900.00" },
    "Philips Essential Airfryer XL": { price: "7500.00", salePrice: "6200.00" },
    "Sony ZV-E10 Mirrorless Vlog Camera": { price: "36000.00", salePrice: "33500.00" },
    "Google Pixel 8 Pro": { price: "48000.00", salePrice: "44500.00" },
    "Asus ROG Zephyrus G14": { price: "88000.00", salePrice: "82000.00" },
    "Nintendo Switch OLED": { price: "18500.00", salePrice: "16900.00" },
    "Garmin Fenix 7 Sapphire Solar": { price: "47000.00", salePrice: "43000.00" },
  };

  for (const [name, p] of Object.entries(prices)) {
    await db.update(products).set({ price: p.price, salePrice: p.salePrice }).where(eq(products.name, name));
    console.log(`Updated ${name} to ${p.price} / ${p.salePrice}`);
  }
  process.exit(0);
}

main().catch(console.error);
