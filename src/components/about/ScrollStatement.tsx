"use client";

import { useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { StatementRun } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A large statement whose words light up one after another as it scrolls
 * through the viewport (dim → ink, `em` runs in walnut italics).
 *
 * One scrubbed tween drives `--p` (0 → 1) on the paragraph; each word's
 * opacity is derived from it in CSS (`.mv-words` in globals.css), so nothing
 * re-renders while scrolling. Words are only dimmed while `data-lit` is set,
 * which happens inside the reduced-motion guard: without JS or with reduced
 * motion the statement is simply shown in full.
 */
export function ScrollStatement({ runs, className = "" }: { runs: StatementRun[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = runs.flatMap((r) => r.t.split(/\s+/).filter(Boolean).map((w) => ({ w, em: !!r.em })));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.setAttribute("data-lit", "");
        gsap.fromTo(
          el,
          { "--p": 0 },
          { "--p": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: 0.5 } },
        );
        return () => el.removeAttribute("data-lit");
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={`mv-words ${className}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map(({ w, em }, i) => {
        const style = { "--i": i } as CSSProperties;
        return (
          <span key={i}>
            {em ? (
              <em className="mv-word text-walnut" style={style}>
                {w}
              </em>
            ) : (
              <span className="mv-word" style={style}>
                {w}
              </span>
            )}{" "}
          </span>
        );
      })}
    </p>
  );
}
