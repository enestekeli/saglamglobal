import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { VisaType } from "@/data/types";

/** Ülke sayfası: her vize türü için bir satır; ad, not ve üç bilgi hücresi. */
export function VisaTypes({ items }: { items: VisaType[] }) {
  return (
    <RevealGroup as="ol" className="divide-y divide-line border-b border-line">
      {items.map((v, i) => (
        <RevealItem key={v.name} as="li" className="py-8 first:pt-0">
          <div className="grid gap-3 md:grid-cols-[1fr_auto] md:gap-x-10">
            <span className="index-num tabular-nums md:order-last md:pt-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-xl font-normal leading-snug text-ink md:text-[1.375rem]">
                {v.name}
              </h3>
              {v.note && <p className="mt-2 text-sm italic leading-relaxed text-muted">{v.note}</p>}
            </div>
          </div>

          <dl className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-x-8">
            <Cell label="İşlem süresi" value={v.processing} />
            <Cell label="Harç" value={v.fee} />
            <Cell label="Geçerlilik" value={v.validity} />
          </dl>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{value}</dd>
    </div>
  );
}
