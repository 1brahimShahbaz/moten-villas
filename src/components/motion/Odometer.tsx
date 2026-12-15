"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Number odometer — each digit rolls through 0–9 to its value when the
 * number scrolls into view. (Ref: Osmo "Number Odometer".)
 * Non-digit characters (e.g. "+") are rendered as-is.
 */
export function Odometer({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.6 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`inline-flex overflow-hidden leading-none ${className}`} aria-label={value}>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden className="relative inline-block h-[1.12em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-[2200ms] ease-[cubic-bezier(0.625,0.05,0,1)]"
              style={{ transform: `translateY(${on ? -(Number(ch) + 10) * 1.12 : 0}em)`, transitionDelay: `${i * 120}ms` }}
            >
              {Array.from({ length: 20 }).map((_, n) => (
                <span key={n} className="block h-[1.12em] leading-[1.12em]">
                  {n % 10}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden className="leading-[1.12em]">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
