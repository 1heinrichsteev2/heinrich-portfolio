"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/Reveal";
import { SKILLS } from "@/data/content";

function Ring({ name, level, note, delay }: { name: string; level: number; note: string; delay: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group flex flex-col items-center"
    >
      <div className="relative h-36 w-36">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="url(#g)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: circ - (circ * level) / 100 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD54A" />
              <stop offset="100%" stopColor="#F5BE00" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-anton text-2xl text-white">{level}%</span>
        </div>
      </div>
      <h3 className="mt-4 font-display text-xl tracking-wide text-white">{name}</h3>
      <p className="font-poppins text-xs uppercase tracking-[0.2em] text-gold">{note}</p>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative bg-ink-soft/30 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel index="03">Skills</SectionLabel>
        <h2 className="mb-16 font-anton text-4xl text-white sm:text-6xl">
          Tools of the <span className="text-gradient-gold">Craft</span>
        </h2>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {SKILLS.map((s, i) => (
            <Ring key={s.name} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
