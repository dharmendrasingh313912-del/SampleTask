import { desc } from "drizzle-orm";
import { index, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import type { PriceRange } from "@/models/restaurants/price-range";

export const restaurantsTable = sqliteTable(
  "restaurants",
  {
    id: text().primaryKey(),
    name: text().notNull(),
    cuisine: text({ mode: "json" }).notNull().$type<string[]>(),
    location: text({ mode: "json" }).notNull().$type<{
      address?: { street: string; city: string; state: string; zipCode: string; country: string };
      coordinates: { lat: number; lng: number };
      neighborhood: string;
      district: string;
      landmarks: string[];
    }>(),
    rating: real().notNull(),
    priceRange: text("priceRange").notNull().$type<PriceRange>(),
    features: text({ mode: "json" }).notNull().$type<Record<string, boolean>>(),
    dietaryOptions: text("dietaryOptions", { mode: "json" }).$type<string[] | null>(),
    hours: text({ mode: "json" }).notNull().$type<Record<string, { open: string; close: string }>>(),
    menu: text({ mode: "json" }).$type<Array<{
      id: string;
      category: string;
      name: string;
      description: string;
      price: number;
      ingredients: string[];
      dietary: string[];
      spiceLevel: number;
      calories: number;
    }> | null>(),
    photos: text({ mode: "json" }).$type<{
      general: string[];
      menu: Array<{ url: string; type: string; menu_type: string }>;
      food: Array<{ url: string; type: string; category: string }>;
    } | null>(),
    contact: text({ mode: "json" }).$type<{ phone?: string; website?: string; email?: string | null } | null>(),
    createdAt: text("createdAt"),
    updatedAt: text("updatedAt")
  },
  (table) => [
    index("idx_restaurants_rating").on(desc(table.rating)),
    index("idx_restaurants_priceRange").on(table.priceRange),
    index("idx_restaurants_name").on(table.name)
  ]
);
