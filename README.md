# Heinrich Steev — Portfolio

An immersive, cinematic portfolio for **Heinrich Steev** — Graphic Designer & Video Editor.
Design philosophy: *Minimal Interface. Maximum Emotion.*

Built with Next.js 15, React 18, TypeScript, Tailwind, Framer Motion, GSAP, and Lenis smooth scroll.

---

## Run it (2 steps, nothing else)

```bash
npm install
npm run dev
```

Then open the link it prints (usually **http://localhost:3000**).

> The first time you open the page in dev mode, it compiles for ~30 seconds.
> That's normal — wait for it, then refresh once. After that it's instant.

**No internet is required after `npm install`.** All fonts are bundled inside the
project, so nothing is downloaded at runtime.

### Build for production

```bash
npm run build
npm start
```

---

## Tech stack (all pinned to compatible versions)

| Package | Version |
|---|---|
| next | 15.5.19 |
| react / react-dom | 18.3.1 |
| framer-motion | 11.18.2 |
| gsap | 3.13.0 |
| lenis | 1.1.18 |
| typescript | 5.6.3 |

A single React copy is enforced via `overrides` in `package.json`.
No backend, no Firebase, no CMS. Fully static.

---

## Hero particles — stable Canvas 2D (no WebGL / Three.js)

The animated particle universe in the hero is drawn with the browser's native
**Canvas 2D API** (`src/components/sections/ParticleCanvas.tsx`). It is:

- Mouse-reactive — particles glow and scatter near the cursor, with connecting lines.
- Dependency-free — Three.js and React Three Fiber were removed entirely because
  they caused the `ReactCurrentOwner` runtime crash. The Canvas 2D version has no
  such compatibility surface.
- Client-only (`ssr: false`) so it can never cause a hydration mismatch.
- Reduced-motion aware — renders one static frame instead of animating.
- Self-cleaning — cancels its animation frame and event listeners on unmount.

---

## No hydration warnings

Every server/client mismatch source was fixed:

- **Fonts** are self-hosted via `next/font/local` (no async font swap).
- **The year in the footer** renders a fixed value on the server, then updates
  after mount via `useEffect`.
- **All `Math.random()`** runs only inside `useEffect` (after mount), never during
  render.
- **The particle canvas** is `ssr: false`, so it's absent from server HTML.
- **The custom cursor** returns `null` until mounted.

---

## Fonts — self-hosted

Fonts live in `src/app/fonts/` as `.woff2` files, loaded with `next/font/local`.
No request to Google Fonts ever happens, so the site works offline and behind
firewalls with no font errors.

---

## Where to edit your content

**Everything is in one file: `src/data/content.ts`.**
Personal info, stats, skills, services, experience, education, interests, projects.

- **Add a project:** append an object to `PROJECTS`. It auto-creates a full
  case-study page at `/projects/<slug>`.
- **Your resume:** put a PDF at `public/resume/Heinrich-Steev-Resume.pdf`.
- **Your photo:** replace `public/projects/portrait.svg`.
- **Project images:** drop files in `public/projects/` and point `cover` /
  `gallery` at them.

---

## Project structure

```
src/
  app/
    layout.tsx              # self-hosted fonts, SEO, providers
    page.tsx                # home (preloader-gated)
    globals.css
    fonts/                  # bundled .woff2 files
    sitemap.ts
    projects/[slug]/page.tsx# case-study pages (auto-generated)
  components/
    providers/SmoothScroll.tsx
    sections/
      Preloader, Navbar, Hero, ParticleCanvas, About, Experience,
      Skills, Services, Projects, EducationInterests, Contact,
      Footer, WhatsAppButton
    ui/ Cursor, Magnetic, Reveal
  hooks/ useCountUp
  data/content.ts           # ALL your content
public/
  projects/*.svg            # placeholder visuals
  resume/                   # your PDF goes here
  robots.txt
```

---

## Deploy

### Vercel (recommended)
1. Push this folder to a GitHub repo.
2. vercel.com → New Project → import the repo → **Deploy**.
   (Framework auto-detected. No settings, no env vars.)

### Netlify
`netlify.toml` is already included. Import the repo on Netlify and deploy —
the Next.js plugin is configured.

After deploying, optionally update the domain in `src/app/layout.tsx`
(`metadataBase`) and `src/app/sitemap.ts`.

---

Designed and Crafted by Heinrich Steev.

---

## Content & UX cleanup (latest)

**Real content only.** All demo/template projects (Aurora, Pulse, Atlas, Nova, Echo, Monolith) were removed. The portfolio now contains only real INKRIOT® work, organized into 3 projects:
- **INKRIOT — The Series** (Social Media) — 14-piece "The ___" campaign
- **INKRIOT — Streetwear Graphics** (Print Design) — Chin Chan & Chaos Creates Legends tees
- **INKRIOT — World Bicycle Day** (Social Media) — awareness campaign creative

**Aspect-ratio-aware images (no stretching).** `src/data/content.ts` holds an `IMAGE_DIMENSIONS` map with the true pixel size of every asset. Galleries use a CSS masonry layout that preserves each image's natural ratio. When you add a new image, add its dimensions to that map (any ratio works — portrait, landscape, square).

**Navigation fixed across pages.** The navbar is route-aware: section links work as smooth-scroll on the homepage and as `/#section` links from project pages. The logo always returns home. Arriving at `/#about` from a project page skips the preloader and scrolls to the section.

**Premium gallery.** Project galleries now open a fullscreen **lightbox** (`src/components/ui/Lightbox.tsx`) with keyboard navigation (← → arrows, Esc to close) and aspect-preserving `object-contain` display.

**Media showcase.** A new infinite-scrolling **Media Wall** section (`src/components/sections/MediaShowcase.tsx`) lets visitors browse all work at a glance; pauses on hover, respects reduced-motion, opens the lightbox on click.

**Video support.** Add videos to a project via the `videos` field in `content.ts` (`{ src, poster, label }`). They render in a lazy-loaded `VideoShowcase` (`preload="none"`, poster thumbnail, play-on-demand). Put video files in `public/projects/videos/`.

### Adding new assets later
1. Drop images in `public/projects/images/` (or videos in `public/projects/videos/`).
2. Add each image's path + dimensions to `IMAGE_DIMENSIONS` in `src/data/content.ts`.
3. Reference them in a project's `gallery` (or `videos`) array.
