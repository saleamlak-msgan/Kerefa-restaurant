import { getDb } from "./connection";
import { menuItems } from "@db/schema";
import { eq } from "drizzle-orm";

export async function findAllMenuItems(category?: string) {
  const db = getDb();
  if (category && category !== "all") {
    return db.select().from(menuItems).where(eq(menuItems.category, category as "starters" | "mains" | "desserts" | "drinks"));
  }
  return db.select().from(menuItems);
}

export async function findMenuItemById(id: number) {
  const db = getDb();
  const results = await db.select().from(menuItems).where(eq(menuItems.id, id));
  return results[0] ?? null;
}
