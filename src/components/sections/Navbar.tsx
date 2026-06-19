"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Resolve an in-page section to either a hash (on home) or a routed hash (elsewhere).
  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  // Smooth-scroll on the homepage; otherwise navigate home to the section.
  const go = (e: React.MouseEvent, id: string) => {
    setOpen(false);
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
    // When not home, let the <a href="/#id"> navigate naturally (handled below for router).
  };

  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "/");
    } else {
      e.preventDefault();
      router.push("/");
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 ${
          scrolled ? "glass rounded-full py-3" : ""
        } transition-all duration-300`}
        style={scrolled ? { maxWidth: "72rem", margin: "0 1rem" } : {}}
      >
        <a
          href={isHome ? "#hero" : "/"}
          onClick={goHome}
          className="font-display text-2xl tracking-widest text-white"
        >
          HS<span className="text-gold">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                onClick={(e) => go(e, l.id)}
                className="group relative font-poppins text-sm font-medium text-muted transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <Magnetic
          href={hrefFor("contact")}
          className="hidden rounded-full border border-gold/50 px-5 py-2 font-poppins text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-ink md:inline-flex"
        >
          Let&apos;s Talk
        </Magnetic>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="glass mx-4 mt-2 flex flex-col gap-4 rounded-2xl p-6 md:hidden"
        >
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                onClick={(e) => go(e, l.id)}
                className="font-poppins text-lg text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  );
}
