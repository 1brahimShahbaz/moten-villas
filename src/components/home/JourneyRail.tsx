"use client";

import { useEffect, useState } from "react";
import { chapters } from "@/lib/content";

/**
 * A quiet wayfinding rail for the homepage journey — like room numbers
 * on a plan. Ticks on the right edge; the current room is named.
 */
export function JourneyRail() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(chapters.findIndex((c) => c.id === e.target.id));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Hidden over the journey (it has its own room counter, and a blended
    // overlay on top of the moving frames costs smoothness); shown after it.
    // Also hidden over any [data-rail-hide] stage that has its own index.
    const journey = document.getElementById("journey");
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      const past = journey ? journey.getBoundingClientRect().bottom < mid : window.scrollY > window.innerHeight * 0.4;
      const covered = Array.from(document.querySelectorAll("[data-rail-hide]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < mid && r.bottom > mid;
      });
      setVisible(past && !covered);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Homepage chapters"
      className={`fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 text-ivory mix-blend-difference transition-opacity duration-700 xl:block ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ol className="flex flex-col items-end gap-3">
        {chapters.map((c, i) => (
          <li key={c.id}>
            <button type="button" onClick={() => go(c.id)} className="group flex items-center gap-3 py-0.5" aria-current={active === i ? "step" : undefined}>
              <span className="eyebrow !text-[0.58rem] whitespace-nowrap">
                <span className={`inline-block tabular-nums transition-opacity duration-500 opacity-0 group-hover:opacity-70`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ml-2 hidden opacity-0 transition-opacity duration-300 group-hover:inline group-hover:opacity-80">{c.label}</span>
              </span>
              <span className={`block h-px bg-current transition-all duration-500 ${active === i ? "w-8" : "w-3 opacity-50"}`} />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
