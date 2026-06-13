import { getDb } from "../api/queries/connection";
import { menuItems } from "./schema";

async function seed() {
  const db = getDb();

  // Check if menu items already exist
  const existing = await db.select().from(menuItems);
  if (existing.length > 0) {
    console.log("Menu items already seeded.");
    return;
  }

  await db.insert(menuItems).values([
    {
      name: "Mezze Platter",
      description: "Artisan bread selection with hummus, olive tapenade, and marinated olives",
      price: "$16",
      category: "starters",
      imageUrl: "/images/menu-starter-1.jpg",
    },
    {
      name: "Burrata Caprese",
      description: "Fresh burrata with heirloom tomatoes, basil, and balsamic reduction",
      price: "$18",
      category: "starters",
      imageUrl: "/images/menu-starter-2.jpg",
    },
    {
      name: "Pan-Seared Scallops",
      description: "Jumbo scallops with cauliflower puree, microgreens, and lemon butter",
      price: "$22",
      category: "starters",
      imageUrl: "/images/dish-1.jpg",
    },
    {
      name: "Herb-Crusted Lamb",
      description: "Rack of lamb with rosemary crust, roasted vegetables, and red wine jus",
      price: "$42",
      category: "mains",
      imageUrl: "/images/dish-2.jpg",
    },
    {
      name: "Lobster Linguine",
      description: "Fresh pasta with Maine lobster, cherry tomatoes, and garlic herb butter",
      price: "$38",
      category: "mains",
      imageUrl: "/images/dish-4.jpg",
    },
    {
      name: "Truffle Risotto",
      description: "Arborio rice with black truffle, parmesan, and microgreens",
      price: "$34",
      category: "mains",
      imageUrl: "/images/menu-main-2.jpg",
    },
    {
      name: "Atlantic Salmon",
      description: "Pan-seared salmon with asparagus, lemon butter sauce, and herbs",
      price: "$32",
      category: "mains",
      imageUrl: "/images/menu-main-1.jpg",
    },
    {
      name: "Chocolate Fondant",
      description: "Warm chocolate cake with molten center, gold leaf, and berry coulis",
      price: "$16",
      category: "desserts",
      imageUrl: "/images/dish-3.jpg",
    },
    {
      name: "Classic Crème Brûlée",
      description: "Vanilla bean custard with caramelized sugar crust and fresh mint",
      price: "$14",
      category: "desserts",
      imageUrl: "/images/menu-dessert-1.jpg",
    },
    {
      name: "Tiramisu",
      description: "Layered mascarpone, espresso-soaked ladyfingers, and cocoa dusting",
      price: "$15",
      category: "desserts",
      imageUrl: "/images/menu-dessert-2.jpg",
    },
    {
      name: "Smoked Old Fashioned",
      description: "Bourbon, demerara syrup, angostura bitters, with orange peel and smoke",
      price: "$18",
      category: "drinks",
      imageUrl: "/images/menu-drink-1.jpg",
    },
    {
      name: "Reserve Red Wine",
      description: "Curated selection of full-bodied reds from Napa Valley and Bordeaux",
      price: "$22",
      category: "drinks",
      imageUrl: "/images/menu-drink-2.jpg",
    },
  ]);

  console.log("Seeded 12 menu items.");
}

seed().catch(console.error);
