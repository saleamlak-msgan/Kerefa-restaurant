import { useEffect, useRef } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_DISHES = [
  {
    name: "Pan-Seared Scallops",
    description: "Jumbo scallops with cauliflower puree and lemon butter",
    price: "$22",
    image: "/images/dish-1.jpg",
  },
  {
    name: "Herb-Crusted Lamb",
    description: "Rack of lamb with rosemary crust and red wine jus",
    price: "$42",
    image: "/images/dish-2.jpg",
  },
  {
    name: "Chocolate Fondant",
    description: "Warm chocolate cake with gold leaf and berry coulis",
    price: "$16",
    image: "/images/dish-3.jpg",
  },
  {
    name: "Lobster Linguine",
    description: "Fresh pasta with Maine lobster and garlic herb butter",
    price: "$38",
    image: "/images/dish-4.jpg",
  },
];

export default function FeaturedDishes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      const cardEls = cards.querySelectorAll(".dish-card");
      gsap.from(cardEls, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-[var(--kerefa-card)]">
      <div className="kerefa-container">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="kerefa-label mb-4">Signature Creations</p>
          <h2 className="kerefa-title mb-4">Chef&apos;s Selection</h2>
          <p className="kerefa-body max-w-xl mx-auto">
            Handpicked dishes that define the Kerefa experience
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURED_DISHES.map((dish) => (
            <div
              key={dish.name}
              className="dish-card group bg-[#1A1410] rounded-xl border border-[var(--kerefa-card-border)] overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-[var(--kerefa-cream)]">
                    {dish.name}
                  </h3>
                  <span className="font-mono-kerefa text-[var(--kerefa-accent)] text-sm font-medium whitespace-nowrap">
                    {dish.price}
                  </span>
                </div>
                <p className="text-sm text-[var(--kerefa-taupe)] leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-block px-8 py-3 border border-[var(--kerefa-accent)] text-[var(--kerefa-accent)] font-medium text-sm tracking-wide hover:bg-[var(--kerefa-accent)] hover:text-[var(--kerefa-bg)] transition-all duration-300 rounded-sm"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
