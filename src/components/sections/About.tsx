"use client";

import Image from "next/image";
import { Reveal, SectionLabel, SplitText } from "@/components/ui/Reveal";
import { useCountUp } from "@/hooks/useCountUp";
import { SITE, STATS } from "@/data/content";

function Stat({ value, label }: { value: string; label: string }) {
  const { ref, display } = useCountUp(value);
  return (
    <div>
      <span ref={ref} className="font-anton text-4xl text-gradient-gold sm:text-5xl">
        {display}
      </span>
      <p className="mt-1 font-poppins text-xs uppercase tracking-[0.2em] text-muted">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionLabel index="01">About</SectionLabel>

      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="group relative mx-auto w-full max-w-md overflow-hidden rounded-2xl">
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-gold/20 to-transparent" />
            <Image
              src="/profile.jpg"
              alt="Heinrich Steev"
              width={1024}
              height={1648}
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-white/10" />
            <div className="absolute bottom-4 left-4 z-20 glass rounded-xl px-4 py-2">
              <p className="font-poppins text-xs text-gold">Based in Tamil Nadu, India</p>
            </div>
          </div>
        </Reveal>

        <div>
          <h2 className="font-anton text-4xl leading-tight text-white sm:text-5xl">
            <SplitText text="Minimal interface." />
            <br />
            <span className="text-gradient-gold">
              <SplitText text="Maximum emotion." delay={0.3} />
            </span>
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-poppins text-base leading-relaxed text-muted">{SITE.about}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {STATS.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
