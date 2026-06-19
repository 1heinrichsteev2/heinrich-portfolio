import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/content";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ProjectGallery from "@/components/sections/ProjectGallery";
import VideoShowcase from "@/components/sections/VideoShowcase";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Heinrich Steev`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  // Related = other projects, prioritizing same category.
  const related = PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) => (b.category === project.category ? 1 : 0) - (a.category === project.category ? 1 : 0))
    .slice(0, 3);

  return (
    <main>
      <Navbar />

      {/* Hero banner — full-bleed band. object-cover is intentional here; position top
          so portrait covers keep their focal point. */}
      <section className="relative h-[68vh] min-h-[460px] w-full overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-16">
            <Link
              href="/#projects"
              className="mb-6 inline-flex items-center gap-2 font-poppins text-sm text-muted transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" /> Back to work
            </Link>
            <p className="font-poppins text-sm uppercase tracking-[0.3em] text-gold">
              {project.category} — {project.year}
            </p>
            <h1 className="mt-2 font-anton text-5xl text-white sm:text-7xl lg:text-8xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl font-poppins text-lg text-muted">{project.overview}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <Reveal>
            <div>
              <h2 className="mb-3 font-display text-2xl tracking-wide text-gold">The Challenge</h2>
              <p className="font-poppins text-muted">{project.challenge}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <h2 className="mb-3 font-display text-2xl tracking-wide text-gold">The Solution</h2>
              <p className="font-poppins text-muted">{project.solution}</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div>
              <h2 className="mb-3 font-display text-2xl tracking-wide text-gold">Client</h2>
              <p className="font-poppins text-muted">{project.client}</p>
              <h2 className="mb-3 mt-6 font-display text-2xl tracking-wide text-gold">Tools</h2>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-ink-soft/50 px-3 py-1 font-poppins text-xs text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-20">
            <h2 className="mb-8 font-anton text-3xl text-white sm:text-4xl">Design Process</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {project.process.map((step, i) => (
                <div key={step} className="glass rounded-2xl p-6">
                  <span className="font-anton text-4xl text-gradient-gold">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 font-poppins text-sm text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Aspect-aware gallery + lightbox */}
        <div className="mt-20">
          <h2 className="mb-8 font-anton text-3xl text-white sm:text-4xl">Gallery</h2>
          <ProjectGallery images={project.gallery} />
        </div>

        {/* Video gallery (renders only if the project has videos) */}
        {project.videos && project.videos.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8 font-anton text-3xl text-white sm:text-4xl">Video</h2>
            <VideoShowcase videos={project.videos} />
          </div>
        )}

        <Reveal>
          <div className="mt-20 rounded-3xl bg-ink-soft/40 p-10">
            <h2 className="mb-6 font-anton text-3xl text-white sm:text-4xl">Results</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-3 font-poppins text-muted">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gold" /> {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Related projects */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8 font-anton text-3xl text-white sm:text-4xl">Related Projects</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={r.cover}
                      alt={r.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                    <div className="absolute bottom-0 p-5">
                      <p className="font-poppins text-xs uppercase tracking-[0.25em] text-gold">{r.category}</p>
                      <p className="mt-1 font-anton text-2xl text-white">{r.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between rounded-3xl border border-white/10 p-10 transition-colors hover:border-gold/40"
        >
          <div>
            <p className="font-poppins text-xs uppercase tracking-[0.3em] text-muted">Next Project</p>
            <p className="mt-2 font-anton text-4xl text-white transition-colors group-hover:text-gold sm:text-5xl">
              {next.title}
            </p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold transition-all group-hover:bg-gold group-hover:text-ink">
            <ArrowRight className="h-6 w-6" />
          </span>
        </Link>
      </div>

      <Footer />
    </main>
  );
}
