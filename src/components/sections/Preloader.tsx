"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const floats = [
  { label: "Ps", x: "18%", y: "28%", d: 0 },
  { label: "Ai", x: "76%", y: "22%", d: 0.3 },
  { label: "Pr", x: "26%", y: "70%", d: 0.6 },
  { label: "Ae", x: "70%", y: "66%", d: 0.9 },
  { label: "Lr", x: "50%", y: "16%", d: 1.2 },
];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(100);
      setExit(true);
      const t = setTimeout(onDone, 300);
      return () => clearTimeout(t);
    }

    let val = 0;
    const tick = setInterval(() => {
      val += Math.random() * 8 + 3;
      if (val >= 100) {
        val = 100;
        clearInterval(tick);
        setProgress(100);
        setTimeout(() => setExit(true), 500);
        setTimeout(onDone, 1300);
      } else {
        setProgress(Math.floor(val));
      }
    }, 130);

    return () => clearInterval(tick);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {floats.map((f) => (
            <motion.div
              key={f.label}
              className="absolute flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-ink-soft/60 font-poppins text-sm font-bold text-gold backdrop-blur"
              style={{ left: f.x, top: f.y }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { delay: f.d * 0.4, duration: 0.5 },
                scale: { delay: f.d * 0.4, duration: 0.5 },
                y: { repeat: Infinity, duration: 3 + f.d, ease: "easeInOut" },
              }}
            >
              {f.label}
            </motion.div>
          ))}

          <div className="relative z-10 text-center">
            <motion.h1
              className="font-display text-5xl tracking-[0.18em] text-white sm:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              HEINRICH STEEV
            </motion.h1>
            <motion.p
              className="mt-3 font-poppins text-xs uppercase tracking-[0.5em] text-gold sm:text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Creative Designer
            </motion.p>

            <div className="mx-auto mt-10 h-px w-64 overflow-hidden bg-white/10 sm:w-80">
              <motion.div
                className="h-full bg-gradient-to-r from-gold to-gold-bright"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <p className="mt-4 font-poppins text-xs tracking-[0.3em] text-muted">
              {String(progress).padStart(3, "0")}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
