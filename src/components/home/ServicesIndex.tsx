import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { services } from "@/lib/content";

/**
 * SECTION 04 — OUR SERVICES
 * A typographic schedule — like the drawing register of an architectural
 * set. Hovering a row draws its image open beside the title.
 */
export function ServicesIndex() {
  return (
    <section id="services" aria-label="Our services" className="relative bg-paper py-28 md:py-44">
      <div className="frame">
        <div className="mb-16 flex flex-col gap-10 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index="04">Our services</Eyebrow>
            <h2 className="display mt-10 text-[clamp(3rem,7vw,8rem)]">
              What we <em>build.</em>
            </h2>
          </div>
          <div data-reveal>
            <ArrowLink href="/services">All services</ArrowLink>
          </div>
        </div>

        <ul className="border-t border-ink/20">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-ink/20">
              <Link
                href={`/services#${s.slug}`}
                className="group relative grid grid-cols-[3rem_1fr] items-center gap-x-4 py-8 md:grid-cols-[6rem_minmax(0,1.3fr)_minmax(0,1fr)_3rem] md:gap-x-8 md:py-10"
              >
                <span className="eyebrow tabular-nums text-taupe">{s.n}</span>
                <span className="flex items-center gap-6">
                  <span
                    aria-hidden
                    className="hidden h-20 w-0 shrink-0 overflow-hidden transition-[width] duration-700 ease-[var(--ease-arch)] group-hover:w-28 md:block"
                  >
                    <Photo image={s.image} sizes="120px" className="h-20 w-28" />
                  </span>
                  <span className="display text-[clamp(2rem,4vw,4.25rem)] transition-transform duration-700 ease-[var(--ease-arch)]">{s.title}</span>
                </span>
                <span className="col-start-2 mt-3 max-w-[38ch] text-[0.98rem] leading-relaxed text-ink/60 md:col-start-auto md:mt-0">{s.summary}</span>
                <span aria-hidden className="hidden justify-self-end transition-transform duration-500 group-hover:translate-x-1 md:block">
                  <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
                    <path d="M0 6h26M21 1l5 5-5 5" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
