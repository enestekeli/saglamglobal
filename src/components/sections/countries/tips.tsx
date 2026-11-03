import { RevealGroup, RevealItem } from "@/components/ui/reveal";

/** Konsolosluk ipuçları: sol kenarı altın çizgili sakin kartlar. */
export function Tips({ items }: { items: string[] }) {
  return (
    <RevealGroup as="ul" className="grid gap-4">
      {items.map((tip, i) => (
        <RevealItem key={tip} as="li" className="rounded-lg border-l-2 border-gold bg-paper p-5 md:p-6">
          <div className="flex gap-4">
            <span className="index-num mt-1 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-[0.9375rem] leading-relaxed text-ink">{tip}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
