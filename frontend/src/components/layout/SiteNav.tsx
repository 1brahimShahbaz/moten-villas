"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, nav } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/lib/images";

/** Each menu destination previews a room of the house (ref: PDA fullscreen menu). */
const menuImages: ImageKey[] = ["heroDusk", "entrance", "doubleHeight", "facadeStoneDusk", "stairIvory", "pergolaNight"];

/**
 * Navigation behaviour
 *  • Transparent with ivory type while it sits over a dark hero
 *    (any element marked [data-hero-dark]).
 *  • Becomes a softly blurred paper bar once the hero has scrolled away.
 *  • Tucks away when scrolling down, returns when scrolling up.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    // Distance travelled in the current direction. Lenis eases out with tiny
    // per-frame deltas, so direction is only trusted after a real movement;
    // otherwise the bar flickers between hidden and shown mid-scroll.
    let travel = 0;
    const update = () => {
      const y = window.scrollY;
      const delta = y - last;
      const hero = document.querySelector<HTMLElement>("[data-hero-dark]");
      const heroEnd = hero ? hero.offsetTop + hero.offsetHeight - 80 : 0;
      const pinned = hero?.querySelector<HTMLElement>("[data-hero-pin]");
      // For pinned (tall) heroes only the first viewport is truly "dark"
      const darkUntil = pinned ? Math.min(heroEnd, hero!.offsetTop + window.innerHeight * 0.75) : heroEnd;
      setOverDark(!!hero && y < darkUntil);
      setSolid(y > 24 && !(hero && y < darkUntil));
      if (delta !== 0) {
        if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
        travel += delta;
      }
      if (y < 240) setHidden(false);
      else if (travel > 16) setHidden(true);
      else if (travel < -16) setHidden(false);
      last = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const light = overDark && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color,color,border-color] duration-700 ease-[var(--ease-arch)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-paper/85 backdrop-blur-md border-b border-ink/10" : "bg-transparent border-b border-transparent"} ${
          light ? "text-ivory" : open ? "text-ivory" : "text-ink"
        }`}
      >
        <div className="frame flex h-[var(--nav-h)] items-center justify-between">
          <Link href="/" aria-label="Moten Villas — home" className="relative z-10">
            <Logo tone={light || open ? "light" : "dark"} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href || pathname.startsWith(item.href + "/") ? "page" : undefined}
                    className="link-line text-[0.78rem] tracking-[0.14em] uppercase"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/contact#inquiry"
              className={`hidden sm:inline-flex items-center gap-3 border px-5 py-3 text-[0.72rem] tracking-[0.18em] uppercase transition-colors duration-500 ${
                light || open ? "border-ivory/50 hover:bg-ivory hover:text-ink" : "border-ink/30 hover:bg-ink hover:text-ivory"
              }`}
            >
              Start a project
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-10 flex h-10 w-10 flex-col items-end justify-center gap-[7px] lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className={`block h-px bg-current transition-all duration-500 ${open ? "w-7 translate-y-[4px] rotate-45" : "w-7"}`} />
              <span className={`block h-px bg-current transition-all duration-500 ${open ? "w-7 -translate-y-[4px] -rotate-45" : "w-5"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-soot text-ivory transition-[clip-path] duration-[900ms] ease-[var(--ease-curtain)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="frame flex h-full flex-col justify-between pt-[calc(var(--nav-h)+2rem)] pb-10">
          <ul className="focus-list space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className={`flex items-baseline gap-5 py-1 transition-transform duration-[900ms] ease-[var(--ease-arch)] ${open ? "translate-y-0" : "translate-y-full"}`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                >
                  <span className="eyebrow text-stone tabular-nums">0{i + 1}</span>
                  <span className="display text-[clamp(2.6rem,11vw,4.5rem)]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden className={`absolute right-[var(--gutter)] bottom-10 hidden aspect-[4/5] w-[26vw] max-w-xs overflow-hidden transition-[opacity,clip-path] duration-[900ms] ease-[var(--ease-curtain)] md:block ${open ? "opacity-100 [clip-path:inset(0)] delay-300" : "opacity-0 [clip-path:inset(100%_0_0_0)]"}`}>
            {menuImages.map((img, i) => (
              <div key={img} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-[var(--ease-arch)] ${hover === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}>
                <Photo image={img} sizes="320px" className="h-full w-full" />
              </div>
            ))}
          </div>
          <div className={`grid gap-6 text-sm text-ivory/70 sm:grid-cols-2 md:max-w-[50%] transition-opacity duration-700 ${open ? "opacity-100 delay-500" : "opacity-0"}`}>
            <div>
              <p className="eyebrow mb-3 text-stone">Studio</p>
              {company.address.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <div>
              <p className="eyebrow mb-3 text-stone">Enquiries</p>
              <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1} className="block">
                {company.email}
              </a>
              <a href={company.whatsappHref} tabIndex={open ? 0 : -1} className="block">
                WhatsApp {company.whatsapp}
              </a>
              <Link href="/contact#inquiry" tabIndex={open ? 0 : -1} className="mt-6 inline-flex items-center gap-3 border border-ivory/40 px-5 py-3 text-[0.72rem] tracking-[0.18em] text-ivory uppercase sm:hidden">
                Start a project →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
