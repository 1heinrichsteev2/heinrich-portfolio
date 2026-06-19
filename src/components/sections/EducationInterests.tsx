"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { EDUCATION, INTERESTS } from "@/data/content";

export default function EducationInterests() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <div className="grid gap-20 lg:grid-cols-2">
        <div>
          <SectionLabel index="06">Education</SectionLabel>
          <div className="space-y-5">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.1}>
                <div className="glass group rounded-2xl p-6 transition-shadow hover:shadow-glow-sm">
                  <p className="font-poppins text-xs uppercase tracking-[0.25em] text-gold">{e.period}</p>
                  <h3 className="mt-2 font-display text-2xl tracking-wide text-white">{e.degree}</h3>
                  <p className="font-poppins text-sm text-muted">{e.school}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel index="07">Interests</SectionLabel>
          <div className="grid grid-cols-2 gap-5">
            {INTERESTS.map((it, i) => {
              const Icon = (Icons[it.icon as keyof typeof Icons] || Icons.Star) as React.ComponentType<{
                className?: string;
              }>;
              return (
                <motion.div
                  key={it.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="glass group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl transition-shadow hover:shadow-glow-sm"
                >
                  <span className="text-gold transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
                    <Icon className="h-9 w-9" />
                  </span>
                  <span className="font-display text-lg tracking-wide text-white">{it.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
