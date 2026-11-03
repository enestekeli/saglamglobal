"use client";

import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Region } from "@/data/types";
import { Flag } from "@/components/ui/flag";

/** Kart için gereken, sunucuda sadeleştirilmiş ülke verisi. */
export interface CountryCardData {
  slug: string;
  name: string;
  flag: string;
  region: Region;
  regionLabel: string;
  tagline: string;
  /** İlk vize türünün kısaltılmış işlem süresi */
  processing: string;
  /** İlk vize türünün kısaltılmış harcı */
  fee: string;
  hasEducation: boolean;
}

export interface RegionOption {
  key: Region;
  label: string;
}

type RegionFilter = "all" | Region;

const pillBase =
  "inline-flex h-10 items-center gap-2.5 rounded-full border px-4 text-[0.8125rem] font-medium whitespace-nowrap transition-all duration-500 ease-out-expo";

/**
 * Bölge sekmeleri + "Eğitim imkânı olanlar" anahtarı ile filtrelenen ülke ızgarası.
 * Veri sunucudan prop olarak gelir; bu bileşen hiçbir veri dosyası içe aktarmaz.
 */
export function CountryFilter({
  countries,
  regions,
}: {
  countries: CountryCardData[];
  regions: RegionOption[];
}) {
  const [region, setRegion] = useState<RegionFilter>("all");
  const [educationOnly, setEducationOnly] = useState(false);
  const resultsId = useId();

  const counts = useMemo(() => {
    const map = new Map<RegionFilter, number>([["all", countries.length]]);
    for (const c of countries) map.set(c.region, (map.get(c.region) ?? 0) + 1);
    return map;
  }, [countries]);

  const visible = useMemo(
    () =>
      countries.filter(
        (c) => (region === "all" || c.region === region) && (!educationOnly || c.hasEducation),
      ),
    [countries, region, educationOnly],
  );

  const tabs: { key: RegionFilter; label: string }[] = [{ key: "all", label: "Tümü" }, ...regions];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /** Radyo grubu: ok tuşları seçimi taşır, odak seçili düğmede kalır. */
  function onTabsKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const current = tabs.findIndex((t) => t.key === region);
    let next = current;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    const target = tabs[next];
    if (!target) return;
    setRegion(target.key);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      {/* Filtre çubuğu */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="radiogroup"
          aria-label="Bölgeye göre filtrele"
          onKeyDown={onTabsKeyDown}
          className="flex flex-wrap gap-2"
        >
          {tabs.map((t, i) => {
            const active = region === t.key;
            return (
              <button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setRegion(t.key)}
                className={cn(
                  pillBase,
                  active
                    ? "border-ink bg-ink text-ivory"
                    : "border-line bg-transparent text-ink hover:border-ink",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "text-[0.6875rem] tabular-nums",
                    active ? "text-ivory/60" : "text-muted",
                  )}
                >
                  {counts.get(t.key) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={educationOnly}
          onClick={() => setEducationOnly((v) => !v)}
          className={cn(
            pillBase,
            "self-start lg:self-auto",
            educationOnly ? "border-ink text-ink" : "border-line text-ink hover:border-ink",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "flex size-4 items-center justify-center rounded-sm border transition-colors duration-300",
              educationOnly ? "border-ink bg-ink text-ivory" : "border-line-strong bg-transparent",
            )}
          >
            {educationOnly && <Check className="size-3" strokeWidth={2.5} />}
          </span>
          Eğitim imkânı olanlar
        </button>
      </div>

      {/* Sonuç sayısı */}
      <p id={resultsId} aria-live="polite" className="mt-7 text-sm text-muted">
        <span className="font-medium tabular-nums text-ink">{visible.length}</span> ülke gösteriliyor
      </p>

      {/* Izgara */}
      <motion.ul
        layout
        aria-describedby={resultsId}
        className="relative mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <CountryCard country={c} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong px-6 py-14 text-center">
          <p className="font-display text-xl text-ink">Bu seçimle eşleşen ülke yok.</p>
          <p className="mt-2 text-sm text-muted">Bölgeyi değiştirin ya da eğitim filtresini kaldırın.</p>
        </div>
      )}
    </div>
  );
}

function CountryCard({ country: c }: { country: CountryCardData }) {
  return (
    <Link
      href={`/ulkeler/${c.slug}`}
      className="group flex h-full min-h-[260px] flex-col gap-5 rounded-xl border border-line bg-paper p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-ink"
    >
      {/* Üst satır: bayrak çipi + bölge */}
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-ivory text-lg leading-none"
        >
          <Flag code={c.flag} className="text-base" />
        </span>
        <span className="eyebrow">
          {c.regionLabel}
          <span className="h-px w-6 bg-gold-3" aria-hidden />
        </span>
      </div>

      {/* Ad + slogan */}
      <div>
        <h3 className="text-display-sm text-ink">{c.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{c.tagline}</p>
      </div>

      {/* Alt bilgi */}
      <div className="mt-auto border-t border-line pt-5">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
              İşlem süresi
            </dt>
            <dd className="mt-1 text-sm leading-snug text-ink">{c.processing}</dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
              Harç
            </dt>
            <dd className="mt-1 text-sm leading-snug text-ink">{c.fee}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-4">
          {c.hasEducation && (
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-3 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-3">
              <span className="size-1 rounded-full bg-gold-3" aria-hidden />
              Eğitim
            </span>
          )}
          <span
            aria-hidden
            className="ml-auto flex size-9 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
          >
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
