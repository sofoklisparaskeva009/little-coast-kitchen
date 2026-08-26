import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";
import { SEED_CATEGORIES, SEED_MENU_ITEMS } from "../lib/menu-data";

async function seedPostgres(connectionString: string) {
  console.log("🌱 Seeding database via PostgreSQL connection...");
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();

  try {
    // 1. Create tables if not exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        "order" INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS dishes (
        id TEXT PRIMARY KEY,
        category_id TEXT REFERENCES categories(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        price TEXT NOT NULL,
        image_url TEXT,
        is_featured BOOLEAN DEFAULT FALSE,
        is_vegetarian BOOLEAN DEFAULT FALSE,
        is_gluten_free BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // 2. Insert/Upsert categories
    for (const cat of SEED_CATEGORIES) {
      await client.query(
        `INSERT INTO categories (id, name, description, "order")
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name,
           description = EXCLUDED.description,
           "order" = EXCLUDED."order";`,
        [cat.id, cat.name, cat.description || null, cat.order]
      );
    }
    console.log(`✅ Categories seeded successfully (${SEED_CATEGORIES.length} categories).`);

    // 3. Insert/Upsert dishes
    for (const item of SEED_MENU_ITEMS) {
      await client.query(
        `INSERT INTO dishes (id, category_id, name, description, price, image_url, is_featured, is_vegetarian, is_gluten_free)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (id) DO UPDATE SET
           category_id = EXCLUDED.category_id,
           name = EXCLUDED.name,
           description = EXCLUDED.description,
           price = EXCLUDED.price,
           image_url = EXCLUDED.image_url,
           is_featured = EXCLUDED.is_featured,
           is_vegetarian = EXCLUDED.is_vegetarian,
           is_gluten_free = EXCLUDED.is_gluten_free;`,
        [
          item.id,
          item.categoryId,
          item.name,
          item.description,
          item.price,
          item.image || null,
          !!item.isFeatured,
          !!item.isVegetarian,
          !!item.isGlutenFree,
        ]
      );
    }
    console.log(`✅ Dishes seeded successfully (${SEED_MENU_ITEMS.length} dishes).`);
    console.log("🎉 Seeding complete!");
  } finally {
    await client.end();
  }
}

async function seedSupabase(supabaseUrl: string, supabaseKey: string) {
  console.log("🌱 Starting database seeding to Supabase...");
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error: catError } = await supabase
    .from("categories")
    .upsert(
      SEED_CATEGORIES.map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description || null,
        order: c.order,
      })),
      { onConflict: "id" }
    );

  if (catError) {
    console.error("❌ Error seeding categories:", catError.message);
  } else {
    console.log(`✅ Categories seeded successfully (${SEED_CATEGORIES.length} categories).`);
  }

  const dishes = SEED_MENU_ITEMS.map((item) => ({
    id: item.id,
    category_id: item.categoryId,
    name: item.name,
    description: item.description,
    price: item.price,
    image_url: item.image || null,
    is_featured: !!item.isFeatured,
    is_vegetarian: !!item.isVegetarian,
    is_gluten_free: !!item.isGlutenFree,
  }));

  const { error: dishError } = await supabase
    .from("dishes")
    .upsert(dishes, { onConflict: "id" });

  if (dishError) {
    console.error("❌ Error seeding dishes:", dishError.message);
  } else {
    console.log(`✅ Dishes seeded successfully (${SEED_MENU_ITEMS.length} dishes).`);
  }

  console.log("🎉 Seeding complete!");
}

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (databaseUrl) {
    await seedPostgres(databaseUrl);
  } else if (supabaseUrl && supabaseKey) {
    await seedSupabase(supabaseUrl, supabaseKey);
  } else {
    console.warn("⚠️ Warning: Missing DATABASE_URL or Supabase credentials in environment variables.");
    console.warn("Please add DATABASE_URL or Supabase keys to .env.local");
    console.log("Fallback seed data is available in lib/menu-data.ts.");
  }
}

main().catch((err) => {
  console.error("❌ Unexpected error during seeding:", err);
  process.exit(1);
});
