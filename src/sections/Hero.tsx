import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ChevronDown } from "lucide-react";

// Particle system for hero background
function useParticles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: {
      x: number;
      y: number;
      r: number;
      speedY: number;
      speedX: number;
      opacity: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles.length = 0;
      const count = Math.min(150, Math.floor((canvas.width * canvas.height) / 8000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.5,
          speedY: -(Math.random() * 0.4 + 0.1),
          speedX: Math.sin(Math.random() * Math.PI * 2) * 0.2,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.1;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 149, 108, ${p.opacity})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticles(canvasRef);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: "linear-gradient(180deg, #1A1410 0%, #231C15 50%, #1A1410 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="kerefa-label mb-4 tracking-[0.2em]">Welcome To</p>
        <h1
          className="font-display text-[clamp(3rem,8vw,7rem)] font-bold text-[var(--kerefa-cream)] leading-none mb-6"
          style={{ letterSpacing: "-0.02em" }}
        >
          KEREFA
        </h1>
        <p className="font-display text-[clamp(1.25rem,3vw,1.75rem)] text-[var(--kerefa-taupe)] mb-10">
          Where Every Bite Tells a Story
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/menu"
            className="px-8 py-3 bg-[var(--kerefa-accent)] text-[var(--kerefa-bg)] font-medium text-sm tracking-wide hover:bg-[var(--kerefa-accent-hover)] transition-all duration-300 rounded-sm"
          >
            Explore Our Menu
          </Link>
          <a
            href="#contact"
            className="px-8 py-3 border border-[var(--kerefa-accent)] text-[var(--kerefa-accent)] font-medium text-sm tracking-wide hover:bg-[var(--kerefa-accent)] hover:text-[var(--kerefa-bg)] transition-all duration-300 rounded-sm"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#about" className="flex flex-col items-center gap-2 text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-accent)] transition-colors">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
