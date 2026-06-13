import { Clock, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[var(--kerefa-card-border)]">
      <div className="kerefa-container py-16 md:py-20">
        {/* Top Info Grid */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {/* Hours */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock size={18} className="text-[var(--kerefa-accent)]" />
              <h3 className="kerefa-label">Opening Hours</h3>
            </div>
            <div className="space-y-2 text-[var(--kerefa-taupe)]">
              <p>Mon – Fri: 11:30 AM – 10:00 PM</p>
              <p>Sat – Sun: 10:00 AM – 11:00 PM</p>
            </div>
          </div>

          {/* Location */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} className="text-[var(--kerefa-accent)]" />
              <h3 className="kerefa-label">Find Us</h3>
            </div>
            <div className="space-y-2 text-[var(--kerefa-taupe)]">
              <p>42 Rue de la Gastronomie</p>
              <p>75008 Paris, France</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Phone size={18} className="text-[var(--kerefa-accent)]" />
              <h3 className="kerefa-label">Get in Touch</h3>
            </div>
            <div className="space-y-2 text-[var(--kerefa-taupe)]">
              <p className="flex items-center gap-2">
                <Phone size={14} />
                +33 1 42 00 00 00
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} />
                hello@kerefa.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--kerefa-card-border)]">
        <div className="kerefa-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--kerefa-taupe)]">
            &copy; 2026 Kerefa Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-accent)] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-accent)] transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
