import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { ParallaxPhoto } from "@/components/ui/Photo";
import { SplitLines } from "@/components/ui/SplitLines";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CommissionBand } from "@/components/layout/CommissionBand";
import { services } from "@/lib/content";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { getVideo, interiorFilms } from "@/lib/videos";

/** Asymmetric placement for the interior films strip. */
const filmLayout = ["md:col-span-3 md:col-start-4", "md:col-span-3 md:col-start-7 md:mt-24", "md:col-span-3 md:col-start-10 md:mt-10"];

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="image"
        image="stoneHearth"
        eyebrow="Services"
        lines={[
          "From foundation",
          <>
            to <em>final finish.</em>
          </>,
        ]}
        intro={<p>Six services, one team. Use any one of them, or let us manage your home from the first site visit to the day you move in.</p>}
        meta={[
          { label: "Disciplines", value: "06" },
          { label: "Based in", value: "DHA Karachi" },
          { label: "Experience", value: "17+ years" },
        ]}
      />

      {/* Index strip */}
      <nav aria-label="Services" className="sticky top-0 z-20 hidden border-b border-ink/10 bg-paper/90 backdrop-blur-md lg:block">
        <ul className="frame focus-list flex h-14 items-center justify-between">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="eyebrow flex gap-3">
                <span className="text-taupe">{s.n}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => {
        const flip = i % 2 === 1;
        const dark = i === 2 || i === 5;
        return (
          <section
            key={s.slug}
            id={s.slug}
            aria-label={s.title}
            className={`scroll-mt-20 py-24 md:py-36 ${dark ? "bg-charcoal text-ivory" : i % 2 ? "bg-ivory" : "bg-paper"}`}
          >
            <div className="frame grid items-center gap-14 md:grid-cols-12 md:gap-x-10">
              <div className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                <ParallaxPhoto image={s.image} className="aspect-[4/5] md:aspect-[5/6]" sizes="(min-width:768px) 50vw, 100vw" strength={12} />
              </div>
              <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                <p className={`display text-[clamp(5rem,10vw,10rem)] leading-[0.8] ${dark ? "text-ivory/15" : "text-stone/70"}`} data-reveal>
                  {s.n}
                </p>
                <SplitLines as="h2" className="display mt-6 text-[clamp(2.6rem,4.6vw,4.75rem)]" lines={[s.title]} />
                <p className={`mt-4 font-serif text-2xl italic ${dark ? "text-stone" : "text-walnut"}`} data-reveal>
                  {s.summary}
                </p>
                <p className={`mt-8 max-w-[46ch] leading-[1.8] ${dark ? "text-ivory/65" : "text-ink/70"}`} data-reveal>
                  {s.detail}
                </p>
                <ul className={`mt-10 border-t ${dark ? "border-ivory/15" : "border-ink/15"}`} data-reveal>
                  {s.includes.map((inc) => (
                    <li key={inc} className={`flex items-center justify-between border-b py-4 text-[0.95rem] ${dark ? "border-ivory/15" : "border-ink/15"}`}>
                      {inc}
                      <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-current opacity-40" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {s.slug === "interior-design" && (
              <div className="frame mt-24 grid gap-x-8 gap-y-12 md:mt-36 md:grid-cols-12">
                <div className="md:col-span-3 md:col-start-1" data-reveal>
                  <p className="eyebrow text-stone">Interiors on film</p>
                  <p className="mt-6 max-w-[28ch] text-sm leading-relaxed text-ivory/55">
                    Bathrooms in Moten Villas homes in DHA Phase 6: stone, fittings and finishes, filmed for our YouTube channel.
                  </p>
                </div>
                {interiorFilms.map((key, n) => (
                  <figure key={key} className={`w-[70%] sm:w-1/2 md:w-auto ${filmLayout[n]}`} data-reveal data-delay={String(n * 0.1)}>
                    <VideoEmbed video={key} />
                    <figcaption className="eyebrow mt-4 border-t border-ivory/15 pt-4 text-ivory/60">{getVideo(key).title}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <section className="bg-sand py-24 md:py-32">
        <div className="frame flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <h2 className="display max-w-[20ch] text-[clamp(2.4rem,4.5vw,4.5rem)]">
            Curious how a project <em>moves from plan to keys?</em>
          </h2>
          <ArrowLink href="/process" variant="solid">
            See our process
          </ArrowLink>
        </div>
      </section>

      <CommissionBand image="poolVilla" />
    </>
  );
}
