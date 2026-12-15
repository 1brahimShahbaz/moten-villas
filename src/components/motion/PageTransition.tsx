"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { nav } from "@/lib/content";
import { ARCH_EASE } from "@/lib/ease";

/**
 * PAGE TRANSITIONS
 * ────────────────
 * Two transitions, both intercepting ordinary internal <a> clicks, so no
 * special link component is needed anywhere:
 *
 *  1. Column curtain (default) — five stone-dark columns rise in sequence,
 *     the destination's name is set in the centre, then the columns lift away
 *     from the new page. (Ref: Osmo "animated grid overlay"; Arboresens page
 *     transition on details.so.)
 *
 *  2. Image handoff — links marked [data-handoff] (project cards) grow their
 *     own photograph from its on-page position to full-bleed, which becomes the
 *     hero of the next page. (Ref: Annnimate "Image Handoff".)
 *
 * Reduced motion: navigation is instant; nothing is intercepted.
 */
const COLS = 5;
const EASE = ARCH_EASE; // long, architectural in-out (a CustomEase, not a CSS string)

function labelFor(href: string) {
  const path = href.split("#")[0].split("?")[0];
  if (path === "/") return "Home";
  const hit = nav.find((n) => n.href !== "/" && path.startsWith(n.href));
  return hit?.label ?? "Moten Villas";
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const handoff = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pending = useRef<"columns" | "handoff" | null>(null);

  // Intercept clicks
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onClick = (e: MouseEvent) => {
      if (reduce.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page / hash links scroll normally
      // Capture phase on window: we take over before next/link's own handler
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      const dest = url.pathname + url.search + url.hash;

      const img = a.hasAttribute("data-handoff") ? a.querySelector("img") : null;
      if (img) runHandoff(img, dest);
      else runColumns(dest);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function runColumns(dest: string) {
    pending.current = "columns";
    const cols = overlay.current!.querySelectorAll<HTMLElement>("[data-col]");
    if (label.current) label.current.textContent = labelFor(dest);
    gsap.set(overlay.current, { visibility: "visible" });
    gsap
      .timeline({ onComplete: () => router.push(dest, { scroll: false }) })
      .fromTo(cols, { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: EASE, stagger: 0.06 })
      .fromTo(label.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, "-=0.35");
  }

  function runHandoff(img: HTMLImageElement, dest: string) {
    pending.current = "handoff";
    const r = img.getBoundingClientRect();
    const box = handoff.current!;
    const clone = box.querySelector("img")!;
    clone.src = img.currentSrc || img.src;
    clone.style.objectPosition = img.style.objectPosition;
    gsap.set(box, { visibility: "visible", top: r.top, left: r.left, width: r.width, height: r.height });
    gsap
      .timeline({ onComplete: () => router.push(dest, { scroll: false }) })
      .to(box, { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, duration: 1.05, ease: EASE });
  }

  // Reveal after the new route has rendered
  useEffect(() => {
    const kind = pending.current;
    if (!kind) return;
    pending.current = null;
    const done = () => {
      busy.current = false;
    };
    // allow the new page one frame to paint before lifting the curtain
    const id = requestAnimationFrame(() => {
      if (kind === "columns") {
        const cols = overlay.current!.querySelectorAll<HTMLElement>("[data-col]");
        gsap
          .timeline({ onComplete: () => (gsap.set(overlay.current, { visibility: "hidden" }), done()) })
          .to(label.current, { autoAlpha: 0, y: -20, duration: 0.35, ease: "power2.in" })
          .to(cols, { yPercent: -100, duration: 0.85, ease: EASE, stagger: 0.06 }, "-=0.05");
      } else {
        gsap.to(handoff.current, {
          autoAlpha: 0,
          duration: 0.6,
          delay: 0.25,
          ease: "power1.out",
          onComplete: () => (gsap.set(handoff.current, { visibility: "hidden", opacity: 1 }), done()),
        });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <div ref={overlay} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[80] flex">
        {Array.from({ length: COLS }).map((_, i) => (
          // No inline transform: GSAP would read it as an extra offset on top of
          // yPercent. The overlay is invisible until runColumns sets yPercent.
          <div key={i} data-col className="h-full flex-1 bg-soot" style={{ marginLeft: i ? -1 : 0 }} />
        ))}
        <p ref={label} className="display absolute inset-x-0 top-[46%] text-center text-[clamp(2.5rem,6vw,6rem)] text-ivory opacity-0" />
      </div>
      <div ref={handoff} aria-hidden className="pointer-events-none invisible fixed z-[80] overflow-hidden bg-soot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="h-full w-full object-cover" style={{ filter: "saturate(0.86) contrast(1.02)" }} />
      </div>
    </>
  );
}
