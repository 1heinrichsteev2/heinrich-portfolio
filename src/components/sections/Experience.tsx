"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionLabel } from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/data/content";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionLabel index="02">Experience</SectionLabel>

      <h2 className="mb-16 font-anton text-4xl text-white sm:text-6xl">
        Career <span className="text-gradient-gold">Timeline</span>
      </h2>

      <div ref={ref} className="relative ml-2 sm:ml-6">
        <div className="absolute left-0 top-0 h-full w-px bg-white/10">
          <motion.div className="w-px bg-gradient-to-b from-gold to-gold-bright" style={{ height: lineHeight }} />
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-10 sm:pl-14"
            >
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-ink shadow-glow-sm" />
              <p className="font-poppins text-xs uppercase tracking-[0.25em] text-gold">{job.period}</p>
              <h3 className="mt-2 font-display text-2xl tracking-wide text-white sm:text-3xl">{job.role}</h3>
              <p className="font-poppins text-sm text-muted">{job.company}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {job.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-white/10 bg-ink-soft/50 px-3 py-1 font-poppins text-xs text-muted"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
