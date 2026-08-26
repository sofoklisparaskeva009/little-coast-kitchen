# 🗄️ Database Setup Guide — Supabase + Vercel Deployment

This guide explains how to connect your **Little Coast** project to a 100% free PostgreSQL database hosted on **Supabase**, integrated seamlessly with **GitHub** and **Vercel**.

---

## 🚀 Quick Overview

The application includes an **automatic fallback mechanism**. If database keys are not configured, the menu displays full seed data out-of-the-box. Once you add your Supabase credentials to Vercel, the application automatically switches to live database queries.

---

## 📋 Step 1: Create a Free Supabase Project

1. Go to [supabase.com](https://supabase.com/) and sign up / sign in (you can sign in with your GitHub account).
2. Click **New Project**.
3. Choose a project name (e.g. `little-coast-db`), set a strong database password, and choose your preferred region.
4. Click **Create new project**.

---

## 🗃️ Step 2: Create Tables & Seed Data

1. In your Supabase dashboard, click **SQL Editor** from the left navigation menu.
2. Click **New Query**.
3. Paste the following SQL script into the query editor:

```sql
-- 1. Create Categories Table
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  "order" INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Dishes Table
CREATE TABLE dishes (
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

-- 3. Enable Row Level Security (RLS) and Allow Public Read Access
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE dishes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access on dishes" ON dishes FOR SELECT USING (true);

-- 4. Seed Categories Data
INSERT INTO categories (id, name, description, "order") VALUES
('starters', 'Starters & Meze', 'Traditional Greek small plates designed for sharing', 1),
('seafood', 'Fresh Seafood', 'Wild-caught fish and seafood grilled over open olivewood flame', 2),
('meats', 'Wood-Fired Meats', 'Prime cuts seasoned with sea salt, lemon, and Aegean oregano', 3),
('salads', 'Salads & Sides', 'Crisp seasonal vegetables, aged feta, and extra virgin olive oil', 4),
('desserts', 'Desserts', 'Classic Greek sweet delicacies made fresh daily', 5),
('drinks', 'Wines & Beverages', 'Curated Greek wines, ouzo, and artisanal cocktails', 6);

-- 5. Seed Dishes Data
INSERT INTO dishes (id, category_id, name, description, price, image_url, is_featured, is_vegetarian, is_gluten_free) VALUES
('grilled-octopus', 'starters', 'Grilled Octopus', 'Charred octopus with capers, pickled red onion, and lemon olive oil.', '$28', '/assets/showcased-dishes/grilled-octopus.png', true, false, true),
('tzatziki-pita', 'starters', 'House Tzatziki & Warm Pita', 'Strained Greek yogurt, cucumber, garlic, dill, and warm grilled pita bread.', '$14', NULL, false, true, false),
('saganaki', 'starters', 'Pan-Seared Saganaki', 'Crispy fried Graviera cheese drizzled with thyme honey and toasted sesame.', '$16', NULL, false, true, false),
('dolmades', 'starters', 'Stuffed Grape Leaves (Dolmades)', 'Tender vine leaves stuffed with seasoned rice, mint, and fresh lemon sauce.', '$15', NULL, false, true, true),

('grilled-salmon', 'seafood', 'Grilled Salmon', 'Crispy-skinned salmon with asparagus, cherry tomatoes, and lemon herb oil.', '$32', '/assets/showcased-dishes/grilled-salmon.png', true, false, true),
('lavraki-sea-bass', 'seafood', 'Whole Sea Bass (Lavraki)', 'Char-grilled Mediterranean sea bass served with caper berry oil and wild greens.', '$42', NULL, false, false, true),
('garides-saganaki', 'seafood', 'Shrimp Saganaki', 'Jumbo wild prawns sautéed with ripe tomatoes, garlic, white wine, and crumbled feta.', '$30', NULL, false, false, true),

('chicken-souvlaki', 'meats', 'Chicken Souvlaki', 'Char-grilled chicken skewers with lemon, oregano, garlic, and house tzatziki.', '$24', '/assets/showcased-dishes/chicken-souvlaki.png', true, false, true),
('lamb-chops', 'meats', 'Lamb Chops', 'Grilled lamb chops with rosemary, roasted garlic, sea salt, and red wine jus.', '$38', '/assets/showcased-dishes/lamb-chops.png', true, false, true),
('beef-bifteki', 'meats', 'Greek Bifteki', 'Grilled spiced beef patties stuffed with Graviera cheese and served with lemon potatoes.', '$26', NULL, false, false, false),

('greek-salad', 'salads', 'Greek Salad', 'Tomatoes, cucumber, Kalamata olives, feta, and Greek oregano.', '$16', '/assets/showcased-dishes/greek-salad.png', true, true, true),
('lemon-potatoes', 'salads', 'Roasted Lemon Potatoes', 'Slow-roasted Yukon gold potatoes bathed in lemon, olive oil, and oregano.', '$10', NULL, false, true, true),

('galaktoboureko', 'desserts', 'Galaktoboureko', 'Semolina custard in crisp phyllo with syrup and cinnamon.', '$12', '/assets/showcased-dishes/galaktoboureko.png', true, true, false),
('baklava', 'desserts', 'Traditional Baklava', 'Layers of crisp phyllo filled with chopped walnuts, honey syrup, and clove.', '$11', NULL, false, true, false),

('assyrtiko-wine', 'drinks', 'Assyrtiko, Santorini (Glass)', 'Crisp, mineral-driven white wine with citrus aromas and bright acidity.', '$16', NULL, false, false, false);
```

4. Click **Run**. You should see `Success. No rows returned`.

---

## 🔑 Step 3: Get API Keys & Add to Vercel

1. In Supabase, go to **Project Settings** (gear icon at the bottom left) -> **API**.
2. Locate the following two values:
   - **Project URL** (e.g. `https://xyzcompany.supabase.co`)
   - **`anon` `public` Key** (e.g. `eyJhbGciOiJIUzI1NiIsInR...`)
3. Go to your deployment on **Vercel** ([vercel.com](https://vercel.com/)):
   - Open your `little-coast` project.
   - Go to **Settings** -> **Environment Variables**.
   - Add Variable 1:
     - **Key**: `NEXT_PUBLIC_SUPABASE_URL`
     - **Value**: *(Your Supabase Project URL)*
   - Add Variable 2:
     - **Key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - **Value**: *(Your Supabase anon key)*
4. Click **Save** and trigger a **Redeploy** on Vercel (or push a commit to GitHub).

Done! Your full-screen menu is now powered dynamically by your live Supabase database!
