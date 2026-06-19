"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SectionLabel } from "@/components/ui/Reveal";
import { SERVICES } from "@/data/content";

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionLabel index="04">Services</SectionLabel>
      <h2 className="mb-16 font-anton text-4xl text-white sm:text-6xl">
        What I <span className="text-gradient-gold">Deliver</span>
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const Icon = (Icons[s.icon as keyof typeof Icons] || Icons.Sparkles) as React.ComponentType<{
            className?: string;
          }>;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              style={{ transformStyle: "preserve-3d" }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 hover:shadow-glow"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-ink text-gold transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl tracking-wide text-white">{s.title}</h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-muted">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
