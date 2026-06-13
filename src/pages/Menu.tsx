import { useState } from "react";
import { trpc } from "@/providers/trpc";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "starters", label: "Starters" },
  { key: "mains", label: "Mains" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
];

const CATEGORY_LABELS: Record<string, string> = {
  starters: "Starters",
  mains: "Main Courses",
  desserts: "Desserts",
  drinks: "Drinks",
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");

  const { data: menuItems = [], isLoading } = trpc.menu.list.useQuery(
    activeCategory === "all" ? undefined : { category: activeCategory }
  );

  // Group by category when showing all
  const grouped =
    activeCategory === "all"
      ? (CATEGORIES.filter((c) => c.key !== "all") as { key: string; label: string }[]).map(
          (cat) => ({
            ...cat,
            items: menuItems.filter((item) => item.category === cat.key),
          })
        )
      : [
          {
            key: activeCategory,
            label: CATEGORY_LABELS[activeCategory] || activeCategory,
            items: menuItems,
          },
        ];

  return (
    <main className="pt-20 md:pt-24 min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="kerefa-container">
          <p className="kerefa-label mb-4">Discover</p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold text-[var(--kerefa-cream)] mb-4">
            Our Menu
          </h1>
          <p className="kerefa-body max-w-xl mx-auto">
            A culinary journey through flavors and traditions
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="pb-8">
        <div className="kerefa-container">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 text-sm font-medium tracking-wide rounded-sm transition-all duration-300 ${
                  activeCategory === cat.key
                    ? "bg-[var(--kerefa-accent)] text-[var(--kerefa-bg)]"
                    : "border border-[var(--kerefa-card-border)] text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] hover:border-[var(--kerefa-accent-muted)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="pb-20 md:pb-28">
        <div className="kerefa-container">
          {isLoading ? (
            <div className="text-center py-16">
              <div className="inline-block w-8 h-8 border-2 border-[var(--kerefa-accent)] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-16">
              {grouped.map((group) =>
                group.items.length > 0 ? (
                  <div key={group.key}>
                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--kerefa-cream)] mb-8 pb-3 border-b border-[var(--kerefa-card-border)]">
                      {group.label}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      {group.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 md:gap-5 bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl overflow-hidden group hover:border-[var(--kerefa-accent-muted)] transition-colors duration-300"
                        >
                          <div className="w-32 md:w-40 flex-shrink-0 overflow-hidden">
                            <img
                              src={item.imageUrl || ""}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1 py-4 pr-4 flex flex-col justify-center">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h3 className="font-display text-lg font-medium text-[var(--kerefa-cream)]">
                                {item.name}
                              </h3>
                              <span className="font-mono-kerefa text-[var(--kerefa-accent)] text-sm font-medium whitespace-nowrap">
                                {item.price}
                              </span>
                            </div>
                            <p className="text-sm text-[var(--kerefa-taupe)] leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
