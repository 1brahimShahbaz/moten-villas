import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo, ParallaxPhoto } from "@/components/ui/Photo";
import { SplitLines } from "@/components/ui/SplitLines";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CommissionBand } from "@/components/layout/CommissionBand";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { getVideo } from "@/lib/videos";
import { projectDetails as details, projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? p.title : "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const [g1, g2, g3, g4, g5] = p.gallery;

  const facts = [
    { label: "Category", value: p.category },
    { label: "Location", value: p.location },
    { label: "Year", value: p.year },
    { label: "Plot", value: p.plot },
    { label: "Scope", value: "Design coordination, construction, finishes" },
    { label: "Status", value: p.status },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  return (
    <>
      {/* Full-bleed hero — receives the image handed off from the project card */}
      <section data-hero-dark className="relative isolate h-[100svh] overflow-hidden bg-soot text-ivory">
        <Photo image={p.image} priority className="!absolute inset-0 -z-10 h-full w-full" imgProps={{ "data-scale-in": true }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-soot/85 via-soot/10 to-soot/40" />
        <div className="frame flex h-full flex-col justify-end pb-14 md:pb-20">
          <div className="mb-8 flex flex-wrap items-center gap-4" data-reveal>
            <Link href="/projects" className="eyebrow link-line text-ivory/75">
              ← All projects
            </Link>
          </div>
          <SplitLines as="h1" className="display text-[clamp(3.2rem,9vw,10rem)]" lines={[p.title]} />
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2 text-ivory/70" data-reveal>
            <span className="eyebrow">{p.category}</span>
            <span className="eyebrow">{p.location}</span>
            {p.year && <span className="eyebrow">{p.year}</span>}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-paper py-24 md:py-40">
        <div className="frame grid gap-16 md:grid-cols-12 md:gap-x-6 lg:gap-x-16">
          <div className="md:col-span-3">
            <Eyebrow index="01">Overview</Eyebrow>
          </div>
          <div className="md:col-span-5">
            <p className="display text-[clamp(1.9rem,2.8vw,2.9rem)] leading-[1.12]" data-reveal>
              {p.summary}
            </p>
          </div>
          <dl className="self-start border-t border-ink/15 md:col-span-3 md:col-start-10" data-reveal>
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ink/15 py-4 text-sm">
                <dt className="eyebrow pt-0.5 text-taupe">{f.label}</dt>
                <dd className="text-ink/80">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Gallery — editorial sequence */}
      <section aria-label="Gallery" className="bg-paper pb-24 md:pb-40">
        <div className="frame space-y-8 md:space-y-10">
          <div data-reveal-mask className="aspect-[16/9] overflow-hidden">
            <Photo image={g1} sizes="100vw" className="h-full w-full" imgProps={{ "data-scale-in": true }} />
          </div>
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <ParallaxPhoto image={g2} className="aspect-[4/5] md:col-span-5" sizes="45vw" strength={10} />
            <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
              <ParallaxPhoto image={g3} className="aspect-[4/3]" sizes="50vw" strength={14} />
            </div>
          </div>
        </div>
      </section>

      {/* Walkthrough film */}
      {p.film && (
        <section aria-label="Walkthrough film" className="bg-paper pb-24 md:pb-40">
          <div className="frame grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <Eyebrow index="02">Walkthrough</Eyebrow>
              <p className="mt-6 max-w-[28ch] text-sm leading-relaxed text-ink/55" data-reveal>
                A walk through a finished Moten Villas house, from our YouTube channel.
              </p>
            </div>
            <figure className="md:col-span-9" data-reveal>
              <VideoEmbed video={p.film} />
              <figcaption className="mt-4 flex flex-wrap justify-between gap-4 border-t border-ink/15 pt-4">
                <span className="font-serif text-xl">{getVideo(p.film).title}</span>
                <span className="eyebrow pt-1.5 text-taupe">{getVideo(p.film).meta}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* Design & construction details */}
      <section className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="frame grid gap-16 md:grid-cols-12 md:gap-x-6 lg:gap-x-16">
          <div className="md:col-span-4">
            <Eyebrow index={p.film ? "03" : "02"} className="text-stone">
              Design &amp; construction
            </Eyebrow>
            <h2 className="display mt-10 text-[clamp(2.4rem,4vw,4.25rem)]">
              The details <em className="text-stone">that matter.</em>
            </h2>
          </div>
          <ul className="grid gap-px self-end bg-ivory/10 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            {details.map((d, n) => (
              <li key={d.title} className="bg-charcoal py-8 sm:p-8" data-reveal data-delay={String(n * 0.08)}>
                <p className="eyebrow text-stone">0{n + 1}</p>
                <p className="mt-4 font-serif text-2xl">{d.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-10">
        <div className="frame grid gap-8 md:grid-cols-2 md:gap-10">
          <ParallaxPhoto image={g4} className="aspect-[4/3]" sizes="50vw" strength={10} />
          <ParallaxPhoto image={g5} className="aspect-[4/3] md:mt-24" sizes="50vw" strength={16} />
        </div>
      </section>

      {/* Next project */}
      <section className="bg-paper pt-24 pb-10 md:pt-36">
        <div className="frame">
          <p className="eyebrow mb-8 text-taupe">Next project</p>
          <Link href={`/projects/${next.slug}`} data-handoff data-cursor="Next" className="group grid items-end gap-8 md:grid-cols-12">
            <span className="display text-[clamp(3rem,8vw,9rem)] transition-transform duration-700 ease-[var(--ease-arch)] group-hover:translate-x-4 md:col-span-7">
              {next.title}
            </span>
            <span className="md:col-span-5">
              <Photo image={next.image} sizes="40vw" className="aspect-[16/10] w-full" imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-arch)] group-hover:scale-105" />
            </span>
          </Link>
        </div>
      </section>

      <div className="h-24 bg-paper" />
      <CommissionBand image="pergolaNight" />
    </>
  );
}
