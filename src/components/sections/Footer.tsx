"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { SITE } from "@/data/content";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  // Render a fixed year on the server, update to the live year after mount.
  // This guarantees server and client HTML match during hydration.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-3">
        <div>
          <p className="font-display text-3xl tracking-widest text-white">
            HEINRICH<span className="text-gold">.</span>
          </p>
          <p className="mt-3 max-w-xs font-poppins text-sm text-muted">
            Graphic Designer & Video Editor. Transforming ideas into impactful visual experiences.
          </p>
        </div>

        <div>
          <p className="mb-4 font-poppins text-xs uppercase tracking-[0.25em] text-gold">Navigate</p>
          <ul className="space-y-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="font-poppins text-sm text-muted transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-poppins text-xs uppercase tracking-[0.25em] text-gold">Connect</p>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 font-poppins text-sm text-muted transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-gold" /> {SITE.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phoneRaw}`} className="flex items-center gap-2 font-poppins text-sm text-muted transition-colors hover:text-white">
                <Phone className="h-4 w-4 text-gold" /> {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-poppins text-sm text-muted transition-colors hover:text-white">
                <ExternalLink className="h-4 w-4 text-gold" /> Behance
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 sm:flex-row">
          <p className="font-poppins text-xs text-muted">
            © {year} Heinrich Steev. All rights reserved.
          </p>
          <p className="font-poppins text-xs text-muted">
            Designed and Crafted by <span className="text-gold">Heinrich Steev</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
