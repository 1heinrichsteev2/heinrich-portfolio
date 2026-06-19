"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { SITE } from "@/data/content";

// Client-only: the canvas uses browser APIs and must never render on the server.
const ParticleCanvas = dynamic(() => import("@/components/sections/ParticleCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 -z-10">
      <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
    </div>
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <ParticleCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease }}
          className="mb-6 font-poppins text-xs uppercase tracking-[0.5em] text-gold sm:text-sm"
        >
          Portfolio — {SITE.experienceYears} Years
        </motion.p>

        <h1 className="font-anton text-[15vw] leading-[0.85] tracking-tight text-white sm:text-[11vw] lg:text-[9rem]">
          {"HEINRICH".split("").map((c, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "120%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3 + i * 0.04, duration: 0.9, ease }}
            >
              {c}
            </motion.span>
          ))}
          <br />
          <span className="text-gradient-gold">
            {"STEEV".split("").map((c, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: "120%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6 + i * 0.04, duration: 0.9, ease }}
              >
                {c}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease }}
          className="mx-auto mt-6 max-w-xl font-poppins text-base text-muted sm:text-lg"
        >
          <span className="font-semibold text-white">Graphic Designer & Video Editor.</span> {SITE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic
            href="#projects"
            className="rounded-full bg-gold px-7 py-3.5 font-poppins text-sm font-semibold text-ink shadow-glow transition-shadow hover:shadow-glow"
          >
            View Work
          </Magnetic>
          <Magnetic
            href={SITE.resume}
            download="Heinrich-Steev-Resume.pdf"
            className="group rounded-full border border-white/20 px-7 py-3.5 font-poppins text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            <Download className="mr-2 h-4 w-4" /> Download Resume
          </Magnetic>
          <Magnetic
            href="#contact"
            className="group rounded-full px-7 py-3.5 font-poppins text-sm font-semibold text-muted transition-colors hover:text-white"
          >
            <Mail className="mr-2 h-4 w-4" /> Contact Me
          </Magnetic>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
      >
        <span className="font-poppins text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="h-4 w-4 text-gold" />
        </motion.div>
      </motion.a>
    </section>
  );
}
