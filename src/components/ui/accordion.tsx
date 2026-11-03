"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  q: string;
  a: string;
}

/**
 * Editoryal akordeon: ince çizgiler, artı ikonu 45° döner, yükseklik animasyonu.
 */
export function Accordion({
  items,
  inverse = false,
  className,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  inverse?: boolean;
  className?: string;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("divide-y", inverse ? "divide-line-inverse border-line-inverse" : "divide-line border-line", "border-y", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div key={item.q}>
            <h3 className="font-sans">
              <button
                id={buttonId}
                aria-controls={panelId}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300",
                  inverse ? "text-ivory hover:text-gold-2" : "text-ink hover:text-gold-3",
                )}
              >
                <span className="flex gap-5">
                  <span className="index-num mt-1.5 shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.0625rem] font-medium leading-snug md:text-lg">{item.q}</span>
                </span>
                <span
                  className={cn(
                    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo",
                    inverse ? "border-line-inverse-strong" : "border-line-strong",
                    isOpen && (inverse ? "rotate-45 bg-ivory text-ink" : "rotate-45 bg-ink text-ivory"),
                  )}
                  aria-hidden
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "pb-7 pl-[calc(2.75rem)] pr-14 text-[0.9875rem] leading-relaxed md:text-base",
                      inverse ? "text-ivory/70" : "text-muted",
                    )}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
