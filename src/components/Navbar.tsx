import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Menu, X, LogIn, LogOut, User, Shield, ChevronDown } from "lucide-react";

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/messages", label: "Messages" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A1410]/95 backdrop-blur-md border-b border-[var(--kerefa-card-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="kerefa-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-xl md:text-2xl font-bold tracking-tight text-[var(--kerefa-cream)] hover:text-[var(--kerefa-accent)] transition-colors"
          >
            KEREFA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  location.pathname === link.to
                    ? "text-[var(--kerefa-accent)]"
                    : "text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                className={`text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5 ${
                  location.pathname === "/admin"
                    ? "text-[var(--kerefa-accent)]"
                    : "text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)]"
                }`}
              >
                <Shield size={14} />
                Dashboard
              </Link>
            )}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-sm text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] transition-colors"
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name || ""}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <User size={18} />
                  )}
                  <span className="max-w-[100px] truncate">{user?.name || "User"}</span>
                  <ChevronDown size={14} />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-44 bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-md shadow-lg py-1">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] hover:bg-[var(--kerefa-card-border)] transition-colors"
                      >
                        <Shield size={14} />
                        Dashboard
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] hover:bg-[var(--kerefa-card-border)] transition-colors"
                    >
                      <LogOut size={14} />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => {
                  window.location.href = getOAuthUrl();
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--kerefa-bg)] bg-[var(--kerefa-accent)] hover:bg-[var(--kerefa-accent-hover)] transition-colors rounded-sm"
              >
                <LogIn size={14} />
                Log In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-[var(--kerefa-cream)] p-1"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1A1410]/98 backdrop-blur-md border-t border-[var(--kerefa-card-border)]">
          <div className="kerefa-container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-base font-medium py-2 transition-colors ${
                  location.pathname === link.to
                    ? "text-[var(--kerefa-accent)]"
                    : "text-[var(--kerefa-taupe)]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                className={`text-base font-medium py-2 flex items-center gap-2 ${
                  location.pathname === "/admin"
                    ? "text-[var(--kerefa-accent)]"
                    : "text-[var(--kerefa-taupe)]"
                }`}
              >
                <Shield size={16} />
                Dashboard
              </Link>
            )}

            <div className="border-t border-[var(--kerefa-card-border)] pt-4">
              {isAuthenticated ? (
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-[var(--kerefa-taupe)]"
                >
                  <LogOut size={16} />
                  Log Out
                </button>
              ) : (
                <button
                  onClick={() => {
                    window.location.href = getOAuthUrl();
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--kerefa-bg)] bg-[var(--kerefa-accent)] rounded-sm"
                >
                  <LogIn size={14} />
                  Log In
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
