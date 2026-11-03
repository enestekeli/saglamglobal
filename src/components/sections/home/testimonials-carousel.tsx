"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/data/types";
import { cn } from "@/lib/utils";

/** Otomatik geçiş aralığı (ms). Hover/odak sırasında duraklar. */
const AUTOPLAY_MS = 7000;

const variants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 32, filter: "blur(6px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: (direction: number) => ({ opacity: 0, x: direction * -24, filter: "blur(6px)" }),
};

/** Alıntı + imza; hem görünen figürde hem yükseklik rezerve eden hayalet kopyalarda kullanılır. */
function QuoteBody({ item }: { item: Testimonial }) {
  return (
    <>
      <blockquote className="max-w-[34ch] font-display text-2xl font-light italic leading-snug text-ivory lg:text-[2rem]">
        <p>{item.quote}</p>
      </blockquote>

      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-ivory">{item.name}</span>
          <span className="text-sm text-ivory/60">
            {item.role} · {item.country}
          </span>
        </div>
        <span className="h-4 w-px bg-line-inverse-strong max-sm:hidden" aria-hidden />
        <span className="rounded-full border border-line-inverse-strong px-3 py-1 text-xs tracking-[0.02em] text-ivory/80">
          {item.service}
        </span>
      </figcaption>
    </>
  );
}

/**
 * Tek alıntı gösteren editoryal yorum slayt gösterisi (WAI-ARIA "tabbed carousel" deseni).
 * - 7 sn'de bir otomatik geçer; fare üzerindeyken ya da içinde odak varken durur.
 * - Ok tuşları (← →) ile gezilebilir; noktalar sekme (tab) olarak klavyeyle erişilebilir.
 * - Otomatik dönerken canlı bölge kapalı, kullanıcı gezinirken "polite".
 * - Yükseklik, tüm alıntıların görünmez kopyalarıyla rezerve edilir; geçişlerde sayfa zıplamaz.
 */
export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = items.length;

  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = `${baseId}-panel`;

  const go = useCallback(
    (delta: number) => {
      setDirection(delta < 0 ? -1 : 1);
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  const goTo = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  // `index` bağımlılığı bilinçli: kullanıcı elle geçince sayaç sıfırdan başlar.
  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, count, index, go]);

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (e.key === "ArrowRight") next = (index + 1) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next === null) return;

    e.preventDefault();
    goTo(next);
    // Odak sekmelerden birindeyse yeni etkin sekmeye taşı (roving tabindex).
    if (tabRefs.current.includes(e.target as HTMLButtonElement)) tabRefs.current[next]?.focus();
  };

  const current = items[index];
  if (!current) return null;

  const userDriven = paused || Boolean(reduceMotion);

  return (
    <div
      role="region"
      aria-roledescription="slayt gösterisi"
      aria-label="Müşteri yorumları"
      className="relative"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {/* Dekoratif tırnak */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-2 -top-10 select-none font-display text-[8rem] leading-none text-gold/30 lg:-left-4 lg:-top-12"
      >
        “
      </span>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(index)}
        aria-live={userDriven ? "polite" : "off"}
        aria-atomic="true"
        className="relative grid pt-14 lg:pt-16"
      >
        {/* Yükseklik rezervi: en uzun alıntı kadar yer tutar, hiçbir zaman görünmez. */}
        {items.map((item) => (
          <div
            key={item.name}
            aria-hidden
            className="invisible pointer-events-none col-start-1 row-start-1 flex flex-col justify-between gap-8"
          >
            <QuoteBody item={item} />
          </div>
        ))}

        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.figure
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-1 row-start-1 flex flex-col justify-between gap-8"
          >
            <QuoteBody item={current} />
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Kontroller */}
      <div className="mt-10 flex items-center justify-between gap-6 border-t border-line-inverse pt-6">
        <div className="flex items-center gap-5">
          <div role="tablist" aria-label="Yorum seçimi" className="flex items-center gap-1">
            {items.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(i)}
                  aria-selected={active}
                  aria-controls={panelId}
                  aria-label={`${i + 1}. yorum: ${item.name}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => goTo(i)}
                  className="group/dot flex h-8 min-w-6 items-center justify-center px-1.5"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-500 ease-out-expo",
                      active ? "w-6 bg-gold-2" : "w-1.5 bg-ivory/30 group-hover/dot:bg-ivory/60",
                    )}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-display text-sm tabular-nums text-ivory/45">
            <span className="text-ivory">{String(index + 1).padStart(2, "0")}</span>
            {" / "}
            {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Önceki yorum"
            className="flex size-11 items-center justify-center rounded-full border border-line-inverse-strong text-ivory transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-ivory hover:text-ink"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Sonraki yorum"
            className="flex size-11 items-center justify-center rounded-full border border-line-inverse-strong text-ivory transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-ivory hover:text-ink"
          >
            <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
