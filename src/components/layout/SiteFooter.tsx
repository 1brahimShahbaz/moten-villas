import Link from "next/link";
import { company, nav } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative bg-soot text-ivory">
      <div className="frame pt-24 pb-10 md:pt-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-stone mb-6">Studio</p>
            <address className="not-italic text-ivory/80 leading-relaxed">
              {company.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-6 font-mono text-[0.7rem] tracking-wider text-ivory/40">24.8138° N &nbsp; 67.0353° E</p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-stone mb-6">Enquiries</p>
            <ul className="space-y-2 text-ivory/80">
              <li>
                <a className="link-line" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </li>
              <li>
                <a className="link-line" href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp {company.whatsapp}
                </a>
              </li>
            </ul>
            <ul className="mt-8 flex gap-6 text-[0.72rem] tracking-[0.16em] uppercase text-ivory/60">
              {company.social.map((s) => (
                <li key={s.label}>
                  <a className="link-line hover:text-ivory transition-colors" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-4 md:justify-self-end">
            <p className="eyebrow text-stone mb-6">Index</p>
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 text-ivory/80">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link className="link-line" href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-24 select-none overflow-hidden md:mt-32" aria-hidden>
          <p className="display whitespace-nowrap -ml-[0.04em] text-[25.4vw] leading-[0.78] tracking-[-0.05em] text-ivory/[0.92]">
            Moten Villas
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[0.7rem] tracking-[0.12em] uppercase text-ivory/40 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Moten Villas · {company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
