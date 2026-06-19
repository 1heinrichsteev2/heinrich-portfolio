"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";
import { ALL_MEDIA, getImageDimensions } from "@/data/content";

/**
 * A dedicated "media wall" that lets visitors browse many pieces at a glance.
 * Two rows scroll in opposite directions (CSS marquee). Click any tile to open
 * the lightbox. Pauses on hover. Respects reduced-motion via CSS.
 */
export default function MediaShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const all = ALL_MEDIA.map((m) => m.src);

  if (all.length === 0) return null;

  const half = Math.ceil(all.length / 2);
  const rowA = all.slice(0, half);
  const rowB = all.slice(half).length ? all.slice(half) : all.slice(0, half);

  const openBySrc = (src: string) => {
    const idx = all.indexOf(src);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <section id="showcase" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto mb-12 max-w-7xl px-6">
        <SectionLabel index="06">Media Wall</SectionLabel>
        <h2 className="font-anton text-4xl text-white sm:text-6xl">
          The <span className="text-gradient-gold">Showcase</span>
        </h2>
        <p className="mt-3 max-w-md font-poppins text-sm text-muted">
          A fast scroll through the work. Tap any piece to view it full screen.
        </p>
      </div>

      <MarqueeRow images={rowA} direction="left" onOpen={openBySrc} />
      <div className="h-5" />
      <MarqueeRow images={rowB} direction="right" onOpen={openBySrc} />

      <Lightbox
        images={all}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}

function MarqueeRow({
  images,
  direction,
  onOpen,
}: {
  images: string[];
  direction: "left" | "right";
  onOpen: (src: string) => void;
}) {
  // Duplicate the set so the loop is seamless.
  const doubled = [...images, ...images];
  return (
    <div className="group relative flex overflow-hidden">
      <div
        className={`flex shrink-0 gap-5 pr-5 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((src, i) => {
          const { w, h } = getImageDimensions(src);
          return (
            <button
              key={src + i}
              type="button"
              onClick={() => onOpen(src)}
              className="relative h-56 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-64"
              style={{ aspectRatio: `${w} / ${h}` }}
              aria-label="View image"
            >
              <Image
                src={src}
                alt="Portfolio media"
                fill
                sizes="240px"
                loading="lazy"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
