"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { ProjectVideo } from "@/data/content";

/**
 * Video gallery for project pages. Videos are NOT preloaded (preload="none")
 * and only load their source when the user hits play — keeping the page fast.
 * Falls back gracefully if a poster isn't provided.
 */
export default function VideoShowcase({ videos }: { videos: ProjectVideo[] }) {
  if (!videos || videos.length === 0) return null;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {videos.map((v, i) => (
        <VideoCard key={v.src + i} video={v} delay={i * 0.05} />
      ))}
    </div>
  );
}

function VideoCard({ video, delay }: { video: ProjectVideo; delay: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    // Allow the source to attach, then play.
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/40"
    >
      <video
        ref={ref}
        className="h-auto w-full"
        controls={playing}
        playsInline
        preload="none"
        poster={video.poster}
        onPause={() => setPlaying(false)}
      >
        <source src={video.src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play ${video.label ?? "video"}`}
          className="absolute inset-0 flex items-center justify-center bg-ink/30 transition-colors hover:bg-ink/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-ink/60 text-gold transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7" />
          </span>
        </button>
      )}

      {video.label && !playing && (
        <span className="absolute bottom-3 left-3 glass rounded-lg px-3 py-1 font-poppins text-xs text-white">
          {video.label}
        </span>
      )}
    </motion.div>
  );
}
