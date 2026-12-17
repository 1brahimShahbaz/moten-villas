"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Global motion layer.
 *  • Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and
 *    any future scroll-scrubbed video (Scroll Craft) share one clock.
 *  • Declarative reveals via data attributes, re-scanned on every route:
 *      [data-reveal]        fade + rise
 *      [data-lines]         masked line-by-line headline reveal
 *      [data-reveal-mask]   clip-path wipe for images
 *      [data-parallax="n"]  scroll-linked vertical drift (n = strength, %)
 *      [data-scale-in]      image settles from 1.12 → 1 as it enters
 *  • Respects prefers-reduced-motion: nothing is hidden or moved.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Smooth scroll — once per app lifetime
  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("js-motion");

    const lenis = new Lenis({ anchors: { offset: -40 }, duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Reveals — on every route
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    // Honour #hash targets on arrival (e.g. /contact#inquiry)
    const hashTimer = window.setTimeout(() => {
      const target = location.hash && document.querySelector<HTMLElement>(location.hash);
      if (!target) return;
      const y = target.getBoundingClientRect().top + window.scrollY - 96;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.4, force: true });
      else window.scrollTo(0, y);
    }, 1100);
    if (prefersReducedMotion()) return () => clearTimeout(hashTimer);

    let ctx: gsap.Context | undefined;
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "expo.out",
            delay: parseFloat(el.dataset.delay ?? "0"),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
          gsap.to(el.querySelectorAll(".line-mask > span"), {
            y: 0,
            duration: 1.35,
            ease: "expo.out",
            stagger: 0.09,
            delay: parseFloat(el.dataset.delay ?? "0"),
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-mask]").forEach((el) => {
          gsap.to(el, {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scale-in]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.14 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const strength = parseFloat(el.dataset.parallax || "10");
          gsap.fromTo(
            el,
            { yPercent: -strength / 2 },
            { yPercent: strength / 2, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
      ScrollTrigger.refresh();
    });

    // Re-measure once fonts/images settle
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);

    return () => {
      clearTimeout(hashTimer);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      ctx?.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
