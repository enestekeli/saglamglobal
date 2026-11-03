"use client";

import { useId, type ComponentProps, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Option } from "@/lib/assessment";

/**
 * Seçim ilkelleri: çip, radyo grubu, çoklu seçim grubu ve grup etiketi.
 * Tümü gerçek <button> kullanır; klavye ile seçilebilir, ok tuşlarıyla gezilebilir.
 */

/**
 * Radyo grubunda klavye ile gezinme (WAI-ARIA radiogroup deseni):
 * ok tuşları seçimi döngüsel taşır, Home ilk, End son seçeneğe gider; odak ilgili düğmeye verilir.
 */
export function handleRadioKey<T extends string>(
  e: KeyboardEvent<HTMLElement>,
  values: readonly T[],
  current: T | null,
  onChange: (value: T) => void,
) {
  if (values.length === 0) return;
  const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
  const backward = e.key === "ArrowLeft" || e.key === "ArrowUp";
  const home = e.key === "Home";
  const end = e.key === "End";
  if (!forward && !backward && !home && !end) return;
  e.preventDefault();
  const idx = current ? values.indexOf(current) : -1;
  let nextIdx: number;
  if (home) nextIdx = 0;
  else if (end) nextIdx = values.length - 1;
  else if (idx < 0) nextIdx = forward ? 0 : values.length - 1;
  else nextIdx = (idx + (forward ? 1 : -1) + values.length) % values.length;
  const value = values[nextIdx];
  onChange(value);
  const btn = e.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${value}"]`);
  btn?.focus();
}

/* ───────────── Chip ───────────── */

export function Chip({
  selected,
  className,
  children,
  ...rest
}: { selected: boolean; children: ReactNode } & Omit<ComponentProps<"button">, "children">) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[0.9375rem] leading-tight transition-all duration-500 ease-out-expo",
        selected
          ? "border-ink bg-ink text-ivory"
          : "border-line bg-transparent text-ink hover:-translate-y-0.5 hover:border-ink/50",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ───────────── Grup etiketi ───────────── */

export function GroupLabel({
  id,
  label,
  hint,
}: {
  id: string;
  label: string;
  hint?: string;
}) {
  return (
    <div>
      <h3 id={id} className="font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink">
        {label}
      </h3>
      {hint && <p className="mt-1 text-[0.875rem] leading-snug text-muted">{hint}</p>}
    </div>
  );
}

/* ───────────── Tek seçim ───────────── */

export function ChipRadioGroup<T extends string>({
  label,
  hint,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  hint?: string;
  options: readonly Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  className?: string;
}) {
  const id = useId();
  const values = options.map((o) => o.value);
  return (
    <div className={className}>
      <GroupLabel id={id} label={label} hint={hint} />
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="mt-3.5 flex flex-wrap gap-2.5"
        onKeyDown={(e) => handleRadioKey(e, values, value, onChange)}
      >
        {options.map((o, index) => {
          const selected = value === o.value;
          return (
            <Chip
              key={o.value}
              role="radio"
              aria-checked={selected}
              data-value={o.value}
              /* Roving tabindex: Tab yalnızca seçili (yoksa ilk) çipe düşer; gezinme ok tuşlarıyla. */
              tabIndex={selected || (!value && index === 0) ? 0 : -1}
              selected={selected}
              onClick={() => onChange(o.value)}
            >
              {o.label}
            </Chip>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Çoklu seçim ───────────── */

export function ChipMultiGroup<T extends string>({
  label,
  hint,
  options,
  value,
  onChange,
  /** Seçildiğinde diğerlerini temizleyen "hiçbiri" tipi seçenek */
  exclusive,
  className,
}: {
  label: string;
  hint?: string;
  options: readonly Option<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  exclusive?: T;
  className?: string;
}) {
  const id = useId();

  const toggle = (v: T) => {
    if (value.includes(v)) {
      onChange(value.filter((x) => x !== v));
      return;
    }
    if (exclusive !== undefined && v === exclusive) {
      onChange([v]);
      return;
    }
    onChange([...value.filter((x) => x !== exclusive), v]);
  };

  return (
    <div className={className}>
      <GroupLabel id={id} label={label} hint={hint} />
      <div role="group" aria-labelledby={id} className="mt-3.5 flex flex-wrap gap-2.5">
        {options.map((o) => {
          const selected = value.includes(o.value);
          return (
            <Chip key={o.value} aria-pressed={selected} selected={selected} onClick={() => toggle(o.value)}>
              {o.label}
            </Chip>
          );
        })}
      </div>
    </div>
  );
}
