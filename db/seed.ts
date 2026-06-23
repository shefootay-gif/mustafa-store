import { getDb } from "../api/queries/connection";
import { categories, products, siteSettings, users } from "./schema";
import * as crypto from "node:crypto";
import { eq } from "drizzle-orm";

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
}

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // Seed categories
  const cats = await db.insert(categories).values([
    { name: "Men's Clothing", nameAr: "ملابس رجالي", slug: "mens-clothing", icon: "Shirt", sortOrder: 1, isActive: true },
    { name: "Women's Clothing", nameAr: "ملابس حريمي", slug: "womens-clothing", icon: "ShoppingBag", sortOrder: 2, isActive: true },
    { name: "Kids", nameAr: "ملابس أطفال", slug: "kids", icon: "Baby", sortOrder: 3, isActive: true },
    { name: "Shoes", nameAr: "أحذية", slug: "shoes", icon: "Footprints", sortOrder: 4, isActive: true },
    { name: "Accessories", nameAr: "إكسسوارات", slug: "accessories", icon: "Watch", sortOrder: 5, isActive: true },
  ]).onConflictDoNothing();

  console.log("Categories seeded");

  // Seed products
  await db.insert(products).values([
    {
      name: "Classic Denim Jacket",
      nameAr: "جاكيت جينز كلاسيك",
      slug: "classic-denim-jacket",
      description: "A timeless classic denim jacket made with high-quality cotton. Perfect for layering in any season.",
      descriptionAr: "جاكيت جينز كلاسيكي عصري مصنوع من قطن عالي الجودة. مثالي للارتداء في أي موسم.",
      shortDescription: "Timeless classic denim jacket",
      categoryId: 1,
      brand: "Mustafa Wear",
      price: "1200",
      salePrice: "999",
      costPrice: "600",
      image: "https://images.unsplash.com/photo-1551028719-0141bf9d247d?q=80&w=600&auto=format&fit=crop",
      images: ["https://images.unsplash.com/photo-1551028719-0141bf9d247d?q=80&w=600&auto=format&fit=crop"],
      stockQuantity: 50,
      status: "active",
      isFeatured: true,
      variants: [
        {
          name: "Size",
          options: [
            { value: "S", priceAdjustment: 0, stock: 10 },
            { value: "M", priceAdjustment: 0, stock: 20 },
            { value: "L", priceAdjustment: 0, stock: 15 },
            { value: "XL", priceAdjustment: 0, stock: 5 }
          ]
        },
        {
          name: "Color",
          options: [
            { value: "Light Blue", priceAdjustment: 0, stock: 25 },
            { value: "Dark Blue", priceAdjustment: 0, stock: 25 }
          ]
        }
      ]
    },
    {
      name: "Floral Summer Dress",
      nameAr: "فستان صيفي مشجر",
      slug: "floral-summer-dress",
      description: "A beautiful floral summer dress with a lightweight and breathable fabric.",
      descriptionAr: "فستان صيفي رائع مزين بالورود مصنوع من قماش خفيف يسمح بمرور الهواء.",
      shortDescription: "Beautiful floral summer dress",
      categoryId: 2,
      brand: "Mustafa Fashion",
      price: "850",
      salePrice: null,
      costPrice: "400",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop",
      images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop"],
      stockQuantity: 30,
      status: "active",
      isFeatured: true,
      variants: [
        {
          name: "Size",
          options: [
            { value: "S", priceAdjustment: 0, stock: 10 },
            { value: "M", priceAdjustment: 0, stock: 10 },
            { value: "L", priceAdjustment: 0, stock: 10 }
          ]
        }
      ]
    },
    {
      name: "Men's Cotton Basic T-Shirt",
      nameAr: "تيشيرت رجالي قطن أساسي",
      slug: "mens-cotton-tshirt",
      description: "Premium 100% cotton t-shirt. Extremely comfortable and versatile for everyday wear.",
      descriptionAr: "تيشيرت رجالي قطن 100% ممتاز. مريح جداً ومناسب للاستخدام اليومي المستمر.",
      shortDescription: "Premium 100% cotton basic t-shirt",
      categoryId: 1,
      brand: "Mustafa Wear",
      price: "350",
      salePrice: "299",
      costPrice: "150",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop",
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop"],
      stockQuantity: 100,
      status: "active",
      isFeatured: false,
      variants: [
        {
          name: "Size",
          options: [
            { value: "M", priceAdjustment: 0, stock: 30 },
            { value: "L", priceAdjustment: 0, stock: 40 },
            { value: "XL", priceAdjustment: 0, stock: 30 }
          ]
        },
        {
          name: "Color",
          options: [
            { value: "White", priceAdjustment: 0, stock: 50 },
            { value: "Black", priceAdjustment: 0, stock: 50 }
          ]
        }
      ]
    },
    {
      name: "Kids Winter Hoodie",
      nameAr: "سويت شيرت أطفال شتوي",
      slug: "kids-winter-hoodie",
      description: "Warm and cozy winter hoodie for kids. Made with soft fleece interior.",
      descriptionAr: "سويت شيرت شتوي دافئ ومريح للأطفال. مصنوع من الداخل من الفرو الناعم لتدفئة مثالية.",
      shortDescription: "Warm and cozy kids hoodie",
      categoryId: 3,
      brand: "Mustafa Kids",
      price: "600",
      salePrice: "450",
      costPrice: "250",
      image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=600&auto=format&fit=crop",
      images: ["https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=600&auto=format&fit=crop"],
      stockQuantity: 40,
      status: "active",
      isFeatured: false,
      variants: [
        {
          name: "Age",
          options: [
            { value: "4-5 Yrs", priceAdjustment: 0, stock: 10 },
            { value: "6-7 Yrs", priceAdjustment: 0, stock: 15 },
            { value: "8-9 Yrs", priceAdjustment: 0, stock: 15 }
          ]
        }
      ]
    },
    {
      name: "Sport Running Shoes",
      nameAr: "حذاء رياضي للجري",
      slug: "sport-running-shoes",
      description: "Lightweight running shoes with optimal cushioning and breathable mesh.",
      descriptionAr: "حذاء رياضي خفيف الوزن مع وسادة قدم مريحة وشبكة تسمح بالتهوية.",
      shortDescription: "Lightweight running shoes",
      categoryId: 4,
      brand: "Mustafa Active",
      price: "1800",
      salePrice: "1499",
      costPrice: "900",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"],
      stockQuantity: 60,
      status: "active",
      isFeatured: true,
      variants: [
        {
          name: "Size",
          options: [
            { value: "41", priceAdjustment: 0, stock: 10 },
            { value: "42", priceAdjustment: 0, stock: 20 },
            { value: "43", priceAdjustment: 0, stock: 20 },
            { value: "44", price: 0, stock: 10 }
          ]
        }
      ]
    }
  ]).onConflictDoNothing();

  console.log("Products seeded");

  // Seed default site settings
  await db.insert(siteSettings).values([
    { key: "siteName", value: "MUSTAFA STORE" },
    { key: "contactLinks", value: { whatsapp: "", website: "", snapchat: "", twitter: "", telegram: "" } },
    { key: "theme", value: { primaryColor: "#3B1A24", accentColor: "#FFC0CB", highlightColor: "#FFFFFF" } },
    { key: "shipping", value: { freeThreshold: 1000, defaultRate: 50 } },
    { key: "tax", value: { rate: 14, inclusive: false } },
  ]).onConflictDoNothing();

  console.log("Site settings seeded");

  // Seed Admin User
  const adminEmail = "admin@mustafastore.com";
  const existingAdmin = await db.select().from(users).where(eq(users.email, adminEmail)).limit(1);
  if (existingAdmin.length === 0) {
    await db.insert(users).values({
      unionId: "local_admin",
      name: "Admin User",
      email: adminEmail,
      passwordHash: hashPassword("admin123"),
      role: "admin",
    }).onConflictDoNothing();
    console.log("Admin user seeded");
  }

  console.log("Seed complete!");
}

seed().catch(console.error);
