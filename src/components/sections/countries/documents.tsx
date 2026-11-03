import { RevealGroup, RevealItem } from "@/components/ui/reveal";

/**
 * Gerekli belgeler: numaralı, iki sütunlu liste. Numaralar sütun sırasıyla
 * ilerler (01…05 solda, 06…10 sağda) ki göz doğal akışı izlesin.
 * Satırlar sırayla belirir; stagger grup düzeyinde, sütunlar arası ortaktır.
 */
export function Documents({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <RevealGroup as="div" stagger={0.06} className="grid md:grid-cols-2 md:gap-x-12">
      {columns.map((col, ci) => (
        <ol key={ci} start={ci * half + 1} className="border-t border-line">
          {col.map((doc, i) => {
            const n = ci * half + i + 1;
            return (
              <RevealItem key={`${n}-${doc}`} as="li" className="flex gap-4 border-b border-line py-4">
                <span className="index-num mt-1 shrink-0 tabular-nums">{String(n).padStart(2, "0")}</span>
                <span className="text-[0.9375rem] leading-relaxed text-ink">{doc}</span>
              </RevealItem>
            );
          })}
        </ol>
      ))}
    </RevealGroup>
  );
}
