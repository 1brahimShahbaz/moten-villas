import type { Metadata } from "next";
import { SplitLines } from "@/components/ui/SplitLines";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

/** VERIFIED address, without the office number (which confuses geocoding). */
const mapQuery = "43c, Lane 12, Bukhari Commercial Area, Phase 6, DHA, Karachi 75500, Pakistan";
const mapsHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
/** Keyless Google Maps embed. Swap for a Maps Embed API URL if a key is added later. */
const mapEmbed = "https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&z=16&output=embed";

export default function ContactPage() {
  return (
    <>
      <section className="bg-paper pt-[calc(var(--nav-h)+5rem)] pb-24 md:pt-[calc(var(--nav-h)+8rem)] md:pb-36">
        <div className="frame grid gap-20 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5">
            <p className="eyebrow flex items-center gap-4" data-reveal>
              <span>C</span>
              <span aria-hidden className="h-px w-10 bg-current opacity-40" />
              <span>Contact</span>
            </p>
            <SplitLines
              as="h1"
              className="display mt-10 text-[clamp(3.2rem,7vw,7.5rem)]"
              lines={[
                "Let’s talk",
                <>
                  about <em>home.</em>
                </>,
              ]}
            />
            <div className="mt-16 space-y-10" data-reveal>
              <div>
                <p className="eyebrow mb-3 text-taupe">Studio</p>
                <address className="not-italic leading-relaxed text-ink/80">
                  {company.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3 text-taupe">Email</p>
                  <a className="link-line" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </div>
                <div>
                  <p className="eyebrow mb-3 text-taupe">WhatsApp</p>
                  <a className="link-line" href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
                    {company.whatsapp}
                  </a>
                </div>
                {company.phone && (
                  <div>
                    <p className="eyebrow mb-3 text-taupe">Office phone</p>
                    <a className="link-line" href={`tel:${company.phone.replace(/\s/g, "")}`}>
                      {company.phone}
                    </a>
                  </div>
                )}
                {company.hours && (
                  <div>
                    <p className="eyebrow mb-3 text-taupe">Hours</p>
                    <p className="text-ink/80">{company.hours}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div id="inquiry" className="scroll-mt-28 md:col-span-6 md:col-start-7 md:pt-24">
            <p className="eyebrow mb-2 text-taupe">Project inquiry</p>
            <p className="mb-6 max-w-md text-ink/60">A few details help us prepare for the first conversation. Only your name and number are required.</p>
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* Location */}
      <section aria-label="Location" className="bg-charcoal py-24 text-ivory md:py-32">
        <div className="frame grid gap-14 md:grid-cols-12 md:gap-x-10">
          <div className="flex flex-col justify-between gap-12 md:col-span-4">
            <div>
              <p className="eyebrow flex items-center gap-4 text-stone" data-reveal>
                <span aria-hidden className="h-2 w-2 rounded-full bg-bronze" />
                Find the studio
              </p>
              <p className="display mt-10 text-[clamp(2.4rem,4.4vw,4.75rem)]" data-reveal>
                Phase 6, <em className="text-stone">DHA Karachi</em>
              </p>
              <address className="mt-10 border-t border-ivory/15 pt-6 not-italic leading-relaxed text-ivory/70" data-reveal>
                {company.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 self-start border border-ivory/40 px-7 py-4 text-[0.8rem] tracking-[0.16em] uppercase transition-colors duration-500 hover:bg-ivory hover:text-ink"
              data-reveal
            >
              Directions in Google Maps
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">↗</span>
            </a>
          </div>

          <div className="md:col-span-8" data-reveal-mask>
            <div className="relative aspect-[4/5] overflow-hidden bg-soot sm:aspect-[4/3] md:aspect-auto md:h-[72svh] md:min-h-[30rem]">
              <iframe
                src={mapEmbed}
                title="Map showing the Moten Villas studio in Bukhari Commercial Area, Phase 6, DHA Karachi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_sepia(0.18)_contrast(0.92)_brightness(0.98)] transition-[filter] duration-700 hover:[filter:none]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
