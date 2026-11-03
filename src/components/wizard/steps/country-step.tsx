"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { WizardCountry } from "@/lib/assessment";
import { Chip, handleRadioKey } from "../choice";
import { Flag } from "@/components/ui/flag";

const ALL = "all";

export function CountryStep({
  countries,
  value,
  onChange,
}: {
  countries: readonly WizardCountry[];
  value: string | null;
  onChange: (slug: string) => void;
}) {
  const groupId = useId();

  /* Bölge sekmeleri: region anahtarına göre grupla, etiketleri birleştir (ör. "Birleşik Krallık & İrlanda"). */
  const tabs = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const c of countries) {
      const labels = map.get(c.region) ?? [];
      if (!labels.includes(c.regionLabel)) labels.push(c.regionLabel);
      map.set(c.region, labels);
    }
    return [
      { key: ALL, label: "Tümü" },
      ...Array.from(map, ([key, labels]) => ({ key, label: labels.join(" & ") })),
    ];
  }, [countries]);

  const [tab, setTab] = useState<string>(() => {
    const selected = countries.find((c) => c.slug === value);
    return selected ? selected.region : ALL;
  });

  const visible = tab === ALL ? countries : countries.filter((c) => c.region === tab);
  const values = visible.map((c) => c.slug);
  const selected = countries.find((c) => c.slug === value) ?? null;

  return (
    <div>
      {/* Bölge filtresi */}
      <div
        role="group"
        aria-label="Bölge filtresi"
        className="no-scrollbar -mx-6 flex gap-1 overflow-x-auto border-b border-line px-6 lg:-mx-10 lg:px-10"
      >
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={active}
              onClick={() => setTab(t.key)}
              className={cn(
                "relative shrink-0 whitespace-nowrap px-3.5 py-3 text-[0.875rem] font-medium transition-colors duration-300",
                "after:absolute after:inset-x-3.5 after:-bottom-px after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 after:ease-out-expo",
                active ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Ülke çipleri */}
      <h3 id={groupId} className="sr-only">
        Hedef ülke
      </h3>
      <div
        role="radiogroup"
        aria-labelledby={groupId}
        className="mt-6 flex flex-wrap gap-2.5"
        onKeyDown={(e) => handleRadioKey(e, values, value, onChange)}
      >
        {visible.map((c) => {
          const isSelected = value === c.slug;
          return (
            <Chip
              key={c.slug}
              role="radio"
              aria-checked={isSelected}
              data-value={c.slug}
              selected={isSelected}
              onClick={() => onChange(c.slug)}
              className="pl-3"
            >
              <span className="text-base leading-none" aria-hidden>
                <Flag code={c.flag} />
              </span>
              {c.name}
            </Chip>
          );
        })}
      </div>

      {/* Seçim onayı */}
      <AnimatePresence mode="wait" initial={false}>
        {selected && (
          <motion.p
            key={selected.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-5 text-[0.875rem] text-muted"
          >
            <span className="size-1.5 rounded-full bg-gold-3" aria-hidden />
            <span className="font-medium text-ink">{selected.name}</span>
            <span aria-hidden>·</span>
            <span>{selected.regionLabel}</span>
            <span aria-hidden>·</span>
            <span>{selected.visaTypes.length} vize türü değerlendirilecek</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
