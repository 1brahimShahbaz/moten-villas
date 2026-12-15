import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CommissionBand } from "@/components/layout/CommissionBand";
import { Odometer } from "@/components/motion/Odometer";
import { ClientVoices } from "@/components/about/ClientVoices";
import { ScrollStatement } from "@/components/about/ScrollStatement";
import { PhilosophyStage } from "@/components/about/PhilosophyStage";
import { company, aboutIntro } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

const principles = [
  {
    t: "Shaped around people",
    b: "We start with how the family lives: their mornings, their guests, their need for privacy. The plan follows from that, not from a template.",
  },
  {
    t: "Supervised, not subcontracted",
    b: "Experienced professionals supervise every stage on site. One team stays accountable for the whole house.",
  },
  {
    t: "Built to last a lifetime",
    b: "We choose materials and methods for how they will perform in thirty years, not how they look on handover day.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Moten Villas"
        lines={[
          "Builders of",
          <>
            <em>considered</em> homes.
          </>,
        ]}
        intro={
          <p>
            Moten Villas is a residential construction company based in Phase 6, DHA Karachi. We build homes, and the occasional workplace, that are designed
            with care, built with precision and made to last.
          </p>
        }
        image="facadeSandstone"
      />

      {/* 01: scroll-lit statement + register */}
      <section className="bg-paper py-28 md:py-44">
        <div className="frame">
          <div className="flex items-baseline justify-between gap-6">
            <Eyebrow index="01">{aboutIntro.eyebrow}</Eyebrow>
            <p className="eyebrow hidden text-taupe md:block">{aboutIntro.place}</p>
          </div>
          <ScrollStatement
            runs={aboutIntro.statement}
            className="display mt-14 text-[clamp(2.1rem,4.7vw,5.4rem)] !leading-[1.02] md:mt-24 md:indent-[25%]"
          />

          <div className="mt-24 grid grid-cols-2 border-t border-ink/15 md:mt-40 md:grid-cols-12">
            <div className="col-span-2 pt-8 md:col-span-5 md:pt-10" data-reveal>
              <p className="display text-[clamp(7rem,15vw,15rem)] !leading-[0.8] text-walnut">
                <Odometer value={company.experience} />
              </p>
              <p className="eyebrow mt-6 text-taupe">{aboutIntro.experienceLabel}</p>
            </div>
            {aboutIntro.register.map((r, i) => (
              <div
                key={r.label}
                className="mt-10 border-t border-ink/15 pt-8 md:col-span-2 md:mt-0 md:border-t-0 md:border-l md:pt-10 md:pl-8"
                data-reveal
                data-delay={String(0.1 + i * 0.1)}
              >
                <p className="eyebrow text-taupe">{r.label}</p>
                <ul className="mt-6 space-y-2 font-serif text-[1.3rem] leading-tight md:text-[1.45rem]">
                  {r.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div
              className="col-span-2 mt-10 border-t border-ink/15 pt-8 md:col-span-3 md:mt-0 md:border-t-0 md:border-l md:pt-10 md:pl-8"
              data-reveal
              data-delay="0.3"
            >
              <p className="eyebrow text-taupe">{aboutIntro.onSite.label}</p>
              <p className="mt-6 max-w-[30ch] leading-[1.75] text-ink/70">{aboutIntro.onSite.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02: the frame opens to full bleed under the philosophy line */}
      <PhilosophyStage index="02" />

      {/* Principles */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="frame">
          <div className="mb-16 grid gap-10 md:mb-24 md:grid-cols-12">
            <div className="md:col-span-3">
              <Eyebrow index="03">Our approach</Eyebrow>
            </div>
            <h2 className="display text-[clamp(2.6rem,5.5vw,6rem)] md:col-span-9">
              Three principles, <em>every house.</em>
            </h2>
          </div>
          <ol className="grid gap-px bg-ink/15 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.t} className="bg-ivory p-0 py-10 md:px-10 md:py-14 first:md:pl-0" data-reveal data-delay={String(i * 0.1)}>
                <span className="display text-[5rem] leading-none text-stone">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-serif text-[2rem] leading-tight">{p.t}</h3>
                <p className="mt-4 max-w-[36ch] leading-[1.75] text-ink/65">{p.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Twin halves (ref: Daniel Boddam via maxibestof) */}
      <section aria-label="Design and construction" className="grid bg-soot text-ivory md:grid-cols-2">
        {[
          { img: "cantilever" as const, label: "Design", note: "Coordinated with architects and engineers from day one." },
          { img: "colonnade" as const, label: "Construction", note: "Executed on site under professional supervision." },
        ].map((h) => (
          <div key={h.label} className="group relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-[100svh]">
            <Photo image={h.img} sizes="50vw" className="h-full w-full" imgClassName="transition-transform duration-[1600ms] ease-[var(--ease-arch)] group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-soot/45 transition-colors duration-700 group-hover:bg-soot/25" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <p className="eyebrow !text-[0.9rem] !tracking-[0.4em]">{h.label}</p>
              <p className="mt-4 max-w-[30ch] text-sm text-ivory/0 transition-colors duration-700 group-hover:text-ivory/80">{h.note}</p>
            </div>
          </div>
        ))}
      </section>

      {/* From the existing site */}
      <section className="bg-paper py-28 md:py-40">
        <div className="frame">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow index="04">On site</Eyebrow>
              <h2 className="display mt-8 text-[clamp(2.4rem,4.5vw,4.75rem)]">
                Built in <em>Karachi.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/55" data-reveal>
              Houses we have built in Karachi, photographed on site.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7" data-reveal>
              <Photo image="motenCorner" sizes="60vw" className="aspect-[4/3] w-full" />
            </div>
            <div className="md:col-span-5 md:mt-32" data-reveal>
              <Photo image="motenStreet" sizes="40vw" className="aspect-[4/3] w-full" />
            </div>
          </div>
        </div>
      </section>

      <ClientVoices index="05" />

      <CommissionBand image="doubleHeight" />
    </>
  );
}
