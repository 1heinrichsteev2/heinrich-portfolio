"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import { getImageDimensions } from "@/data/content";

/**
 * Masonry gallery that preserves each image's TRUE aspect ratio.
 * Uses CSS columns so portrait/landscape/square all sit naturally — no forced
 * aspect-ratio box, no object-cover cropping, no stretching.
 */
export default function ProjectGallery({ images }: { images: string[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {images.map((src, i) => {
          const { w, h } = getImageDimensions(src);
          return (
            <motion.button
              key={src + i}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              onClick={() => setLightboxIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/5 ring-1 ring-inset ring-white/5"
              aria-label={`Open image ${i + 1}`}
            >
              <Image
                src={src}
                alt={`Project image ${i + 1}`}
                width={w}
                height={h}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/30 group-hover:opacity-100">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-ink/50 text-gold">
                  <Expand className="h-5 w-5" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}
