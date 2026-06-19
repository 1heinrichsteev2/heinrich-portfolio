export const SITE = {
  name: "Heinrich Steev",
  title: "Graphic Designer & Video Editor",
  tagline: "Transforming ideas into impactful visual experiences.",
  // Update this single value to your final domain after deploying (Netlify/custom).
  url: "https://heinrichsteev.netlify.app",
  email: "heinrichsteev47@gmail.com",
  phone: "+91 9487306712",
  phoneRaw: "919487306712",
  behance: "https://www.behance.net/heinrichsteev",
  resume: "/resume/resume.pdf",
  experienceYears: "4+",
  about:
    "Creative and detail-oriented designer delivering impactful visual solutions. Skilled in transforming ideas into compelling brand experiences through strategic design and innovation.",
};

export const STATS = [
  { value: "4+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "8+", label: "Industries Served" },
];

export const SKILLS = [
  { name: "Photoshop", level: 95, note: "Expert" },
  { name: "Illustrator", level: 95, note: "Expert" },
  { name: "Premiere Pro", level: 90, note: "Expert" },
  { name: "After Effects", level: 75, note: "Intermediate" },
  { name: "Lightroom", level: 80, note: "Intermediate" },
];

export const SERVICES = [
  { title: "Brand Identity Design", desc: "Logos, systems, and identities built to be remembered.", icon: "Sparkles" },
  { title: "Social Media Design", desc: "Scroll-stopping creative tuned for every platform.", icon: "Share2" },
  { title: "Motion Graphics", desc: "Kinetic typography and animated stories that move.", icon: "Clapperboard" },
  { title: "Video Editing", desc: "Cinematic cuts with rhythm, pace, and emotion.", icon: "Film" },
  { title: "Print Design", desc: "Tactile, precise layouts for ink and paper.", icon: "Printer" },
  { title: "Book Design", desc: "Editorial systems for school and trade titles.", icon: "BookOpen" },
  { title: "E-learning Content", desc: "Clear, engaging visuals for digital learning.", icon: "GraduationCap" },
  { title: "Presentation Design", desc: "Decks that command the room and close the deal.", icon: "Presentation" },
];

export const EXPERIENCE = [
  {
    role: "Creative Associate",
    company: "Demos Project",
    period: "Jun 2025 – Apr 2026",
    points: ["Led campaign branding", "Created print & digital assets", "Maintained visual consistency"],
  },
  {
    role: "Consultant Graphic Designer (Part-time)",
    company: "Global Remote Integrated Access Solutions",
    period: "Oct 2024 – Jun 2025",
    points: ["Designed brand assets", "Enhanced audience engagement"],
  },
  {
    role: "Manager – Design",
    company: "Instyn (E-learning)",
    period: "Apr 2024 – Sep 2024",
    points: ["Led e-learning production", "Managed team workflow", "Streamlined design processes"],
  },
  {
    role: "Graphic Designer & Event Coordinator",
    company: "Global Remote Integrated Access Solutions",
    period: "Jan 2023 – Apr 2024",
    points: ["Designed marketing assets", "Managed event visuals", "Improved brand visibility"],
  },
  {
    role: "Graphic Designer",
    company: "Extracts Events & Promotions",
    period: "Jan 2022 – Jan 2023",
    points: ["Event design direction", "Print and digital assets"],
  },
  {
    role: "Freelance Graphic Designer",
    company: "Independent",
    period: "Feb 2021 – Jan 2022",
    points: ["Branding projects", "Marketing creatives"],
  },
];

export const EDUCATION = [
  {
    degree: "B.E. Civil Engineering",
    school: "Mar Ephraem College of Engineering",
    period: "2016 – 2020",
  },
  {
    degree: "Print & Publishing",
    school: "Arena Animation, Chennai",
    period: "2022 – 2023",
  },
];

export const INTERESTS = [
  { name: "Travelling", icon: "Plane" },
  { name: "Music", icon: "Music" },
  { name: "Photography", icon: "Camera" },
  { name: "Cinema", icon: "Clapperboard" },
];

export const CATEGORIES = [
  "All",
  "Branding",
  "Social Media",
  "Print Design",
] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * Intrinsic pixel dimensions for every image asset.
 * Used to render images at their TRUE aspect ratio (no stretching/distortion)
 * and to feed width/height to next/image. Add new uploads here.
 */
export const IMAGE_DIMENSIONS: Record<string, { w: number; h: number }> = {
  "/projects/images/inkriot-2027-state-of-mind.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-authority.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-build-bigger.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-build.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-chaos-legends-graphic.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-chaos-legends-tee.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-chinchan-graphic.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-chinchan-tee.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-connection-a.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-connection-b.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-design-beyond-limits.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-digital-doorway.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-digital-presence.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-dominate-banner.jpg": { w: 2400, h: 900 },
  "/projects/images/inkriot-dream-factory.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-expansion.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-experience.jpg": { w: 1600, h: 2000 },
  "/projects/images/inkriot-foundation.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-friyed.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-future-lab.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-growth.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-hope.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-identity.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-impact.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-influence.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-innovation.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-leadership.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-momentum.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-motion.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-new-dimension.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-no-signal.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-recognition.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-riot.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-ronin.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-seo-growth.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-spark.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-strategy.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-success-by-design.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-transformation.jpg": { w: 1080, h: 1350 },
  "/projects/images/inkriot-world-bicycle-day.jpg": { w: 1080, h: 1350 },
};

/** Fallback ratio used if an asset isn't in the dimensions map. */
export function getImageRatio(src: string): number {
  const d = IMAGE_DIMENSIONS[src];
  return d ? d.w / d.h : 4 / 5;
}

export function getImageDimensions(src: string): { w: number; h: number } {
  return IMAGE_DIMENSIONS[src] ?? { w: 1080, h: 1350 };
}

export type ProjectVideo = {
  src: string; // e.g. "/projects/videos/clip.mp4"
  poster?: string; // optional thumbnail image path
  label?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  year: string;
  client: string;
  cover: string;
  overview: string;
  challenge: string;
  solution: string;
  process: string[];
  tools: string[];
  results: string[];
  gallery: string[];
  videos?: ProjectVideo[];
};

export const PROJECTS: Project[] = [
  {
    slug: "inkriot-the-series",
    title: "INKRIOT — The Series",
    category: "Social Media",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-dream-factory.jpg",
    overview:
      "A serialized social campaign for INKRIOT built on one bold idea — every post is 'The ___'. A recurring masked mascot, a strict black-and-yellow system, and punchy CTAs turn a feed into a story.",
    challenge:
      "Build a streetwear-grade brand presence that feels like a movement, not a set of one-off posts — instantly recognizable while staying fresh week to week.",
    solution:
      "A repeatable 'The ___' naming device, a consistent type and color system, and a signature mascot gave the campaign rhythm. Each concept reuses the system while telling its own story.",
    process: ["Concept & naming system", "Mascot & visual language", "Per-post art direction", "CTA & rollout"],
    tools: ["Photoshop", "Illustrator", "After Effects"],
    results: ["Cohesive 14-post campaign", "Instantly recognizable brand world", "Reusable design system"],
    gallery: [
      "/projects/images/inkriot-dream-factory.jpg",
      "/projects/images/inkriot-future-lab.jpg",
      "/projects/images/inkriot-authority.jpg",
      "/projects/images/inkriot-transformation.jpg",
      "/projects/images/inkriot-leadership.jpg",
      "/projects/images/inkriot-recognition.jpg",
      "/projects/images/inkriot-momentum.jpg",
      "/projects/images/inkriot-innovation.jpg",
      "/projects/images/inkriot-connection-a.jpg",
      "/projects/images/inkriot-connection-b.jpg",
      "/projects/images/inkriot-growth.jpg",
      "/projects/images/inkriot-build-bigger.jpg",
      "/projects/images/inkriot-expansion.jpg",
      "/projects/images/inkriot-success-by-design.jpg",
    ],
  },
  {
    slug: "inkriot-streetwear",
    title: "INKRIOT — Streetwear Graphics",
    category: "Print Design",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-chaos-legends-tee.jpg",
    overview:
      "Apparel graphics for INKRIOT's streetwear line — hand-lettered, attitude-first designs built to live on oversized tees and read across a room.",
    challenge:
      "Translate the brand's rebellious voice into wearable graphics that hold up at print scale and feel authentic to street culture.",
    solution:
      "Custom graffiti-style lettering ('Chin Chan', 'Chaos Creates Legends') paired with the brand's black-and-yellow accent, presented on clean mockups for the store.",
    process: ["Lettering & concept", "Graphic refinement", "Print-ready prep", "Mockup & presentation"],
    tools: ["Illustrator", "Photoshop"],
    results: ["Two signature tee graphics", "Print-ready artwork", "Store-ready mockups"],
    gallery: [
      "/projects/images/inkriot-chaos-legends-tee.jpg",
      "/projects/images/inkriot-chaos-legends-graphic.jpg",
      "/projects/images/inkriot-chinchan-tee.jpg",
      "/projects/images/inkriot-chinchan-graphic.jpg",
    ],
  },
  {
    slug: "inkriot-world-bicycle-day",
    title: "INKRIOT — World Bicycle Day",
    category: "Social Media",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-world-bicycle-day.jpg",
    overview:
      "A campaign creative marking World Bicycle Day for INKRIOT — energetic graffiti typography, the brand mascot mid-ride, and a sustainability-forward message.",
    challenge:
      "Tie a global awareness day to the INKRIOT brand voice without losing the streetwear edge.",
    solution:
      "Bold hand-drawn 'World Bicycle Day' lettering, on-brand black-and-yellow styling, and photographic accents that ground the message in real riding.",
    process: ["Concept", "Typography & layout", "Compositing", "Final delivery"],
    tools: ["Photoshop", "Illustrator"],
    results: ["On-brand awareness creative", "Strong typographic centerpiece", "Shareable square format"],
    gallery: ["/projects/images/inkriot-world-bicycle-day.jpg"],
  },
  {
    slug: "inkriot-poster-art",
    title: "INKRIOT — Poster Art Series",
    category: "Social Media",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-riot.jpg",
    overview:
      "A series of cinematic poster artworks for INKRIOT — single-word, high-impact pieces that pair illustrated portraits with bold typography and the brand's signature black-and-yellow energy.",
    challenge:
      "Make each piece feel like a movie poster — instantly arresting, emotionally charged, and unmistakably INKRIOT — while standing strong on its own.",
    solution:
      "Dramatic lighting, hand-finished illustration, and oversized type anchor each poster on a single idea (RIOT, BUILD, HOPE, IMPACT), building a gallery of striking, collectible visuals.",
    process: ["Concept & word", "Illustration & grade", "Typography", "Final composite"],
    tools: ["Photoshop", "Illustrator"],
    results: ["11-piece poster collection", "Bold, gallery-worthy visuals", "Distinct brand art direction"],
    gallery: [
      "/projects/images/inkriot-riot.jpg",
      "/projects/images/inkriot-impact.jpg",
      "/projects/images/inkriot-motion.jpg",
      "/projects/images/inkriot-build.jpg",
      "/projects/images/inkriot-hope.jpg",
      "/projects/images/inkriot-new-dimension.jpg",
      "/projects/images/inkriot-2027-state-of-mind.jpg",
      "/projects/images/inkriot-ronin.jpg",
      "/projects/images/inkriot-no-signal.jpg",
      "/projects/images/inkriot-design-beyond-limits.jpg",
      "/projects/images/inkriot-friyed.jpg",
    ],
  },
  {
    slug: "inkriot-digital-services",
    title: "INKRIOT — Digital Services Campaign",
    category: "Social Media",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-digital-presence.jpg",
    overview:
      "A promotional campaign selling INKRIOT's digital services — web, SEO, branding, and strategy — through punchy, benefit-led posts that turn services into a confident brand story.",
    challenge:
      "Communicate a range of professional services clearly and persuasively without losing the streetwear attitude that defines the brand.",
    solution:
      "Each post leads with a single service and a clear promise ('Rank higher', 'Launch your website'), backed by supporting points and strong CTAs, unified by the brand system.",
    process: ["Messaging & offers", "Layout system", "Per-service art direction", "CTA & rollout"],
    tools: ["Photoshop", "Illustrator"],
    results: ["8-post service campaign", "Clear, conversion-focused messaging", "Consistent brand presentation"],
    gallery: [
      "/projects/images/inkriot-digital-presence.jpg",
      "/projects/images/inkriot-seo-growth.jpg",
      "/projects/images/inkriot-digital-doorway.jpg",
      "/projects/images/inkriot-foundation.jpg",
      "/projects/images/inkriot-spark.jpg",
      "/projects/images/inkriot-strategy.jpg",
      "/projects/images/inkriot-experience.jpg",
      "/projects/images/inkriot-identity.jpg",
    ],
  },
  {
    slug: "inkriot-brand-banner",
    title: "INKRIOT — Brand Banner",
    category: "Branding",
    year: "2025",
    client: "INKRIOT®",
    cover: "/projects/images/inkriot-dominate-banner.jpg",
    overview:
      "A wide-format brand banner for INKRIOT's social headers — 'Brands Built to Dominate' — pairing the brand mascots with bold type and hazard-stripe accents on a textured wall backdrop.",
    challenge:
      "Design a horizontal cover that reads instantly at banner scale and carries the brand's confident, rebellious tone.",
    solution:
      "A centered statement lockup flanked by illustrated brand characters, framed with industrial hazard accents — built specifically for the wide cover format.",
    process: ["Format & layout", "Character placement", "Type & accents", "Export for platforms"],
    tools: ["Photoshop", "Illustrator"],
    results: ["Platform-ready cover banner", "Strong horizontal brand statement", "Cohesive with the brand world"],
    gallery: ["/projects/images/inkriot-dominate-banner.jpg"],
  },
];

/** Featured slugs (strongest work first) for the homepage curation. */
export const FEATURED_SLUGS = [
  "inkriot-poster-art",
  "inkriot-the-series",
  "inkriot-digital-services",
  "inkriot-streetwear",
  "inkriot-brand-banner",
  "inkriot-world-bicycle-day",
];

/** Flat list of all gallery images across projects, for the media showcase wall. */
export const ALL_MEDIA: { src: string; project: string; slug: string }[] = PROJECTS.flatMap((p) =>
  p.gallery.map((src) => ({ src, project: p.title, slug: p.slug }))
);
