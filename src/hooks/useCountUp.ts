"use client";

import { useEffect, useRef, useState } from "react";

export function useCountUp(target: string, duration = 1600) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const numeric = parseFloat(target.replace(/[^\d.]/g, ""));
    const suffix = target.replace(/[\d.]/g, "");
    const decimals = (target.split(".")[1]?.replace(/[^\d]/g, "") || "").length;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = numeric * eased;
            setDisplay(val.toFixed(decimals) + suffix);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, display };
}
