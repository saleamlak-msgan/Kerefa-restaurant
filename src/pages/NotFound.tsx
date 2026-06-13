import { Link } from "react-router";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-6">
        <h1 className="font-display text-[clamp(4rem,12vw,8rem)] font-bold text-[var(--kerefa-accent)]/30 leading-none mb-4">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--kerefa-cream)] mb-4">
          Page Not Found
        </h2>
        <p className="kerefa-body max-w-md mx-auto mb-8">
          The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--kerefa-accent)] text-[var(--kerefa-bg)] font-medium text-sm tracking-wide hover:bg-[var(--kerefa-accent-hover)] transition-colors rounded-sm"
        >
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
