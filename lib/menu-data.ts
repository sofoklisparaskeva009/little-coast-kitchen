import { createClient } from "@supabase/supabase-js";

export interface Category {
  id: string;
  name: string;
  description?: string;
  order: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  alt?: string;
  isFeatured?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  tags?: string[];
}

export const SEED_CATEGORIES: Category[] = [
  { id: "starters", name: "Starters & Meze", description: "Traditional Greek small plates designed for sharing", order: 1 },
  { id: "seafood", name: "Fresh Seafood", description: "Wild-caught fish and seafood grilled over open olivewood flame", order: 2 },
  { id: "meats", name: "Wood-Fired Meats", description: "Prime cuts seasoned with sea salt, lemon, and Aegean oregano", order: 3 },
  { id: "salads", name: "Salads & Sides", description: "Crisp seasonal vegetables, aged feta, and extra virgin olive oil", order: 4 },
  { id: "desserts", name: "Desserts", description: "Classic Greek sweet delicacies made fresh daily", order: 5 },
  { id: "drinks", name: "Wines & Beverages", description: "Curated Greek wines, ouzo, and artisanal cocktails", order: 6 },
];

export const SEED_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "grilled-octopus",
    categoryId: "starters",
    name: "Grilled Octopus",
    description: "Charred octopus with capers, pickled red onion, and lemon olive oil.",
    price: "$28",
    image: "/assets/showcased-dishes/grilled-octopus.png",
    alt: "Charred octopus with capers, pickled red onion, and lemon olive oil",
    isFeatured: true,
    isGlutenFree: true,
  },
  {
    id: "tzatziki-pita",
    categoryId: "starters",
    name: "House Tzatziki & Warm Pita",
    description: "Strained Greek yogurt, cucumber, garlic, dill, and warm grilled pita bread.",
    price: "$14",
    isVegetarian: true,
  },
  {
    id: "saganaki",
    categoryId: "starters",
    name: "Pan-Seared Saganaki",
    description: "Crispy fried Graviera cheese drizzled with thyme honey and toasted sesame.",
    price: "$16",
    isVegetarian: true,
  },
  {
    id: "dolmades",
    categoryId: "starters",
    name: "Stuffed Grape Leaves (Dolmades)",
    description: "Tender vine leaves stuffed with seasoned rice, mint, and fresh lemon sauce.",
    price: "$15",
    isVegetarian: true,
    isGlutenFree: true,
  },

  // Seafood
  {
    id: "grilled-salmon",
    categoryId: "seafood",
    name: "Grilled Salmon",
    description: "Crispy-skinned salmon with asparagus, cherry tomatoes, and lemon herb oil.",
    price: "$32",
    image: "/assets/showcased-dishes/grilled-salmon.png",
    alt: "Crispy-skinned salmon with asparagus, cherry tomatoes, and lemon herb oil",
    isFeatured: true,
    isGlutenFree: true,
  },
  {
    id: "lavraki-sea-bass",
    categoryId: "seafood",
    name: "Whole Sea Bass (Lavraki)",
    description: "Char-grilled Mediterranean sea bass served with caper berry oil and wild greens.",
    price: "$42",
    isGlutenFree: true,
  },
  {
    id: "garides-saganaki",
    categoryId: "seafood",
    name: "Shrimp Saganaki",
    description: "Jumbo wild prawns sautéed with ripe tomatoes, garlic, white wine, and crumbled feta.",
    price: "$30",
    isGlutenFree: true,
  },

  // Wood-Fired Meats
  {
    id: "chicken-souvlaki",
    categoryId: "meats",
    name: "Chicken Souvlaki",
    description: "Char-grilled chicken skewers with lemon, oregano, garlic, and house tzatziki.",
    price: "$24",
    image: "/assets/showcased-dishes/chicken-souvlaki.png",
    alt: "Char-grilled chicken souvlaki skewers with lemon and house tzatziki",
    isFeatured: true,
    isGlutenFree: true,
  },
  {
    id: "lamb-chops",
    categoryId: "meats",
    name: "Lamb Chops",
    description: "Grilled lamb chops with rosemary, roasted garlic, sea salt, and red wine jus.",
    price: "$38",
    image: "/assets/showcased-dishes/lamb-chops.png",
    alt: "Grilled lamb chops with rosemary, roasted garlic, sea salt, and red wine jus",
    isFeatured: true,
    isGlutenFree: true,
  },
  {
    id: "beef-bifteki",
    categoryId: "meats",
    name: "Greek Bifteki",
    description: "Grilled spiced beef patties stuffed with Graviera cheese and served with lemon potatoes.",
    price: "$26",
  },

  // Salads & Sides
  {
    id: "greek-salad",
    categoryId: "salads",
    name: "Greek Salad",
    description: "Tomatoes, cucumber, Kalamata olives, feta, and Greek oregano.",
    price: "$16",
    image: "/assets/showcased-dishes/greek-salad.png",
    alt: "Tomatoes, cucumber, Kalamata olives, feta, and Greek oregano",
    isFeatured: true,
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: "lemon-potatoes",
    categoryId: "salads",
    name: "Roasted Lemon Potatoes",
    description: "Slow-roasted Yukon gold potatoes bathed in lemon, olive oil, and oregano.",
    price: "$10",
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: "wild-greens-horta",
    categoryId: "salads",
    name: "Wild Greens (Horta)",
    description: "Steamed seasonal wild greens with lemon juice and cold-pressed olive oil.",
    price: "$12",
    isVegetarian: true,
    isGlutenFree: true,
  },

  // Desserts
  {
    id: "galaktoboureko",
    categoryId: "desserts",
    name: "Galaktoboureko",
    description: "Semolina custard in crisp phyllo with syrup and cinnamon.",
    price: "$12",
    image: "/assets/showcased-dishes/galaktoboureko.png",
    alt: "Semolina custard in crisp phyllo with syrup and cinnamon",
    isFeatured: true,
    isVegetarian: true,
  },
  {
    id: "baklava",
    categoryId: "desserts",
    name: "Traditional Baklava",
    description: "Layers of crisp phyllo filled with chopped walnuts, honey syrup, and clove.",
    price: "$11",
    isVegetarian: true,
  },

  // Drinks
  {
    id: "assyrtiko-wine",
    categoryId: "drinks",
    name: "Assyrtiko, Santorini (Glass)",
    description: "Crisp, mineral-driven white wine with citrus aromas and bright acidity.",
    price: "$16",
  },
  {
    id: "xinomavro-wine",
    categoryId: "drinks",
    name: "Xinomavro, Naoussa (Glass)",
    description: "Full-bodied red wine with red fruit notes, spices, and elegant tannins.",
    price: "$17",
  },
  {
    id: "aegean-mule",
    categoryId: "drinks",
    name: "Aegean Spritz",
    description: "Mastiha liqueur, Prosecco, cucumber, mint, and soda.",
    price: "$15",
  },
];

export async function getMenuData(): Promise<{ categories: Category[]; items: MenuItem[] }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      const [catRes, itemRes] = await Promise.all([
        supabase.from("categories").select("*").order("order", { ascending: true }),
        supabase.from("dishes").select("*"),
      ]);

      if (!catRes.error && catRes.data && catRes.data.length > 0 && !itemRes.error && itemRes.data) {
        return {
          categories: catRes.data.map((c) => ({
            id: c.id,
            name: c.name,
            description: c.description,
            order: c.order,
          })),
          items: itemRes.data.map((d) => ({
            id: d.id,
            categoryId: d.category_id,
            name: d.name,
            description: d.description,
            price: d.price,
            image: d.image_url || undefined,
            isFeatured: d.is_featured,
            isVegetarian: d.is_vegetarian,
            isGlutenFree: d.is_gluten_free,
          })),
        };
      }
    } catch (e) {
      console.warn("Supabase fetch failed or not configured, using fallback seed data:", e);
    }
  }

  return {
    categories: SEED_CATEGORIES,
    items: SEED_MENU_ITEMS,
  };
}
