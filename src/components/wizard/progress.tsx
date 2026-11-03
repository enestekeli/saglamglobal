"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepMeta {
  id: string;
  num: string;
  title: string;
}

/**
 * Masaüstü: dikey adım rayı (sol kolon, sticky).
 * Tamamlanan adımlara geri dönülebilir; aktif adım altın nokta ile işaretlenir.
 */
export function StepRail({
  steps,
  current,
  summaries,
  onSelect,
}: {
  steps: readonly StepMeta[];
  current: number;
  /** Her adım için seçilen değerin kısa özeti (yoksa null) */
  summaries: (string | null)[];
  onSelect: (index: number) => void;
}) {
  return (
    <nav aria-label="Değerlendirme adımları" className="hidden lg:block">
      <ol>
        {steps.map((s, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";
          const summary = summaries[i];
          const isLast = i === steps.length - 1;
          return (
            <li
              key={s.id}
              className="relative flex gap-5 pb-9 last:pb-0"
              aria-current={state === "active" ? "step" : undefined}
            >
              {!isLast && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-[11px] top-7 w-px transition-colors duration-700",
                    "h-[calc(100%-1.25rem)]",
                    state === "done" ? "bg-ink" : "bg-line",
                  )}
                />
              )}
              <span
                className={cn(
                  "relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo",
                  state === "done" && "border-ink bg-ink text-ivory",
                  state === "active" && "border-gold bg-paper",
                  state === "todo" && "border-line-strong bg-transparent",
                )}
                aria-hidden
              >
                {state === "done" && <Check className="size-3.5" strokeWidth={2.25} />}
                {state === "active" && <span className="size-2 rounded-full bg-gold" />}
              </span>

              <div className="flex min-w-0 flex-col gap-0.5">
                <span className={cn("index-num", state === "todo" && "text-muted-2")}>{s.num}</span>
                {state === "done" ? (
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    className="link-underline w-fit text-left font-display text-[1.25rem] leading-tight text-ink/75 transition-colors duration-300 hover:text-ink"
                  >
                    {s.title}
                  </button>
                ) : (
                  <span
                    className={cn(
                      "font-display text-[1.25rem] leading-tight transition-colors duration-500",
                      state === "active" ? "text-ink" : "text-muted-2",
                    )}
                  >
                    {s.title}
                  </span>
                )}
                {summary && state === "done" && (
                  <span className="mt-0.5 truncate text-[0.875rem] text-muted">{summary}</span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Mobil: üstte ince yatay ilerleme çubuğu. */
export function MobileProgress({ steps, current }: { steps: readonly StepMeta[]; current: number }) {
  const pct = ((current + 1) / steps.length) * 100;
  const step = steps[current];
  return (
    <div className="lg:hidden" aria-live="polite">
      <div className="flex items-baseline justify-between gap-4">
        <span className="index-num tabular-nums">
          Adım {current + 1} / {steps.length}
        </span>
        <span className="font-display text-lg leading-none text-ink">{step?.title}</span>
      </div>
      <div
        className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-ivory-3"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={current + 1}
        aria-label="İlerleme"
      >
        <motion.div
          className="h-full rounded-full bg-gold"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
