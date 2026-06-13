import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: "/images/ambiance-1.jpg", alt: "Dining Room", className: "row-span-2" },
  { src: "/images/ambiance-2.jpg", alt: "Bar Area", className: "col-span-1" },
  { src: "/images/ambiance-3.jpg", alt: "Outdoor Terrace", className: "col-span-1" },
];

export default function Ambiance() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const images = imagesRef.current;
    if (!section || !images) return;

    const ctx = gsap.context(() => {
      const imgEls = images.querySelectorAll(".ambiance-img");
      imgEls.forEach((img) => {
        gsap.from(img, {
          clipPath: "inset(10% 10% 10% 10%)",
          opacity: 0.5,
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="kerefa-section">
      <div className="kerefa-container">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="kerefa-label mb-4">The Atmosphere</p>
          <h2 className="kerefa-title">Dine in Tranquility</h2>
        </div>

        {/* Masonry Grid */}
        <div
          ref={imagesRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[240px]"
        >
          {/* Tall left image */}
          <div className="ambiance-img md:row-span-2 rounded-xl overflow-hidden group">
            <img
              src={IMAGES[0].src}
              alt={IMAGES[0].alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Top center - wide */}
          <div className="ambiance-img md:col-span-2 rounded-xl overflow-hidden group">
            <img
              src={IMAGES[1].src}
              alt={IMAGES[1].alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Bottom right - square */}
          <div className="ambiance-img md:col-span-1 rounded-xl overflow-hidden group">
            <img
              src={IMAGES[2].src}
              alt={IMAGES[2].alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
