import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const image = imageRef.current;
    if (!section || !text || !image) return;

    const ctx = gsap.context(() => {
      gsap.from(text, {
        x: -60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(image, {
        x: 60,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="kerefa-section">
      <div className="kerefa-container">
        <div className="grid md:grid-cols-[55%_45%] gap-12 md:gap-16 items-center">
          {/* Text */}
          <div ref={textRef}>
            <p className="kerefa-label mb-4">Our Story</p>
            <h2 className="kerefa-title mb-6">
              Rooted in Tradition, Crafted with Passion
            </h2>
            <p className="kerefa-body mb-6">
              Nestled in the heart of the city, Kerefa brings together the warmth of home cooking
              and the sophistication of fine dining. Our chefs source local, seasonal ingredients
              to create dishes that honor culinary traditions while embracing modern creativity.
              Every plate is a celebration of flavor, texture, and artistry.
            </p>
            <p className="kerefa-body">
              From our hand-selected wine pairings to the carefully curated ambiance, every detail
              at Kerefa is designed to create an unforgettable dining experience that nourishes
              both body and soul.
            </p>
            <p className="mt-6 text-[var(--kerefa-accent)] font-display text-lg italic">
              — Chef Ismael Kerefa, Founder
            </p>
          </div>

          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="aspect-[3/2] overflow-hidden rounded-lg">
              <img
                src="/images/about-restaurant.jpg"
                alt="Kerefa Restaurant Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-[var(--kerefa-accent)] rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
