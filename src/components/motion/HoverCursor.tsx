"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A quiet contextual cursor: appears only over elements marked
 * [data-cursor="Label"] on fine-pointer devices. Elsewhere the native
 * cursor is untouched.
 */
export function HoverCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target ? target.dataset.cursor ?? null : null);
    };
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:block">
      <div
        className={`flex h-24 w-24 items-center justify-center rounded-full bg-ivory/95 text-ink backdrop-blur-sm transition-[opacity,scale] duration-500 ease-[var(--ease-arch)] ${label ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        <span className="eyebrow !text-[0.6rem]">{label}</span>
      </div>
    </div>
  );
}
