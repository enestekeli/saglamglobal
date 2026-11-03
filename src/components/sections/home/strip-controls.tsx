"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonClass =
  "flex size-9 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-out-expo hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30";

/**
 * Yatay kart şeridi için önceki/sonraki ok düğmeleri (klavye ve fare kullanıcıları için).
 * Şeridi `targetId` ile bulur; her tıklamada görünür genişliğin ~%80'i kadar kaydırır.
 * Uçlara gelince ilgili düğme devre dışı kalır.
 */
export function StripControls({
  targetId,
  prevLabel = "Önceki ülkeler",
  nextLabel = "Sonraki ülkeler",
  className,
}: {
  targetId: string;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}) {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft >= max - 1);
    };
    update();

    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [targetId]);

  const scrollBy = useCallback(
    (direction: -1 | 1) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
    },
    [targetId],
  );

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        className={buttonClass}
        aria-label={prevLabel}
        aria-controls={targetId}
        disabled={atStart}
        onClick={() => scrollBy(-1)}
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
      <button
        type="button"
        className={buttonClass}
        aria-label={nextLabel}
        aria-controls={targetId}
        disabled={atEnd}
        onClick={() => scrollBy(1)}
      >
        <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  );
}
