"use client";

import { useId, type ComponentType } from "react";
import { Plane, Briefcase, GraduationCap, Building2, Users, Sun, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";
import { PURPOSE_OPTIONS, type Purpose } from "@/lib/assessment";
import { handleRadioKey } from "../choice";

const ICONS: Record<Purpose, ComponentType<LucideProps>> = {
  turistik: Plane,
  ticari: Briefcase,
  egitim: GraduationCap,
  calisma: Building2,
  aile: Users,
  wat: Sun,
};

export function PurposeStep({
  value,
  onChange,
}: {
  value: Purpose | null;
  onChange: (purpose: Purpose) => void;
}) {
  const id = useId();
  const values = PURPOSE_OPTIONS.map((o) => o.value);

  return (
    <div>
      <h3 id={id} className="sr-only">
        Seyahat amacı
      </h3>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="grid gap-3 sm:grid-cols-2"
        onKeyDown={(e) => handleRadioKey(e, values, value, onChange)}
      >
        {PURPOSE_OPTIONS.map((o, index) => {
          const Icon = ICONS[o.value];
          const selected = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={o.label}
              data-value={o.value}
              tabIndex={selected || (!value && index === 0) ? 0 : -1}
              onClick={() => onChange(o.value)}
              className={cn(
                "group flex items-start gap-4 rounded-lg border p-5 text-left transition-all duration-500 ease-out-expo",
                selected
                  ? "border-ink bg-ink text-ivory"
                  : "border-line bg-transparent text-ink hover:-translate-y-0.5 hover:border-ink/50",
              )}
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                  selected ? "border-line-inverse-strong text-gold-2" : "border-line text-gold-3 group-hover:border-line-strong",
                )}
                aria-hidden
              >
                <Icon className="size-5" strokeWidth={1.25} />
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[1rem] font-medium leading-snug">{o.label}</span>
                <span className={cn("text-[0.875rem] leading-snug", selected ? "text-ivory/65" : "text-muted")}>
                  {o.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
