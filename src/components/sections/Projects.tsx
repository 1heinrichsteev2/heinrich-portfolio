"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/Reveal";
import { PROJECTS, CATEGORIES, getImageDimensions, type Category } from "@/data/content";

export default function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const scroller = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // Drag-to-scroll state
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  const updateArrows = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    // Recalculate reachability whenever the visible set changes.
    const id = requestAnimationFrame(updateArrows);
    return () => cancelAnimationFrame(id);
  }, [visible.length, updateArrows]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  // Convert vertical mouse-wheel into horizontal scroll while hovering the row.
  const onWheel = (e: React.WheelEvent) => {
    const el = scroller.current;
    if (!el) return;
    // Only hijack when the gesture is predominantly vertical (mouse wheel);
    // trackpad horizontal swipes already produce deltaX and scroll natively.
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const max = el.scrollWidth - el.clientWidth;
      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft >= max;
      // Let the page scroll vertically once we hit a horizontal edge.
      if (!((atStart && e.deltaY < 0) || (atEnd && e.deltaY > 0))) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
        updateArrows();
      }
    }
  };

  const scrollByCards = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Mouse drag-to-scroll WITHOUT pointer capture. Pointer capture retargets the
  // subsequent click to the captured element, which swallowed card navigation —
  // so we listen on window during an active drag instead, and never capture.
  const onPointerDown = (e: React.PointerEvent) => {
    const el = scroller.current;
    if (!el || e.pointerType === "touch") return; // touch uses native scroll
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };

    const move = (ev: PointerEvent) => {
      const node = scroller.current;
      if (!node || !drag.current.active) return;
      const dx = ev.clientX - drag.current.startX;
      if (Math.abs(dx) > 5) drag.current.moved = true;
      node.scrollLeft = drag.current.startLeft - dx;
      updateArrows();
    };
    const up = () => {
      drag.current.active = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      // Clear the drag flag shortly after, so the click guard can read it first.
      setTimeout(() => {
        drag.current.moved = false;
      }, 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  // Suppress navigation ONLY if the user actually dragged. A clean click passes through.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section id="projects" className="relative bg-ink-soft/30 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel index="05">Selected Work</SectionLabel>
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="font-anton text-4xl text-white sm:text-6xl">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="max-w-sm font-poppins text-sm text-muted">
            A curated selection of INKRIOT brand work. Drag, swipe, or scroll the gallery to explore, and open any project for the full case study.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap items-center gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-2 font-poppins text-xs font-medium transition-all duration-300 ${
                filter === c
                  ? "border-gold bg-gold text-ink"
                  : "border-white/15 text-muted hover:border-gold/50 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}

          {/* Arrow controls (desktop convenience; scroll/drag/swipe all still work). */}
          <div className="ml-auto hidden items-center gap-2 sm:flex">
            <button
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label="Previous projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label="Next projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width horizontal scroller. data-lenis-prevent stops the smooth-scroll
          library from swallowing horizontal wheel/touch intent. Symmetric px gutters
          guarantee the first AND last cards are fully reachable (never clipped). */}
      <div
        ref={scroller}
        data-lenis-prevent
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onScroll={updateArrows}
        className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-6 [scrollbar-width:none] [-webkit-overflow-scrolling:touch]"
        style={{ cursor: "grab" }}
      >
        {visible.map((p, i) => {
          const { w, h } = getImageDimensions(p.cover);
          return (
            <motion.div
              key={`${filter}-${p.slug}`}
              data-card
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative w-[78vw] flex-shrink-0 snap-start sm:w-[44vw] lg:w-[31%] xl:w-[31%]"
            >
              <Link href={`/projects/${p.slug}`} className="block" draggable={false}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-soft">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    width={w}
                    height={h}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 31vw"
                    draggable={false}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <p className="font-poppins text-xs uppercase tracking-[0.25em] text-gold">
                      {p.category} — {p.year}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-3">
                      <h3 className="font-anton text-2xl text-white sm:text-3xl">{p.title}</h3>
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-ink">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
        {/* Trailing spacer guarantees the final card clears the right edge on every
            viewport width — the direct fix for the cropped last card. */}
        <div aria-hidden className="w-1 flex-shrink-0 sm:w-6" />
      </div>
    </section>
  );
}
