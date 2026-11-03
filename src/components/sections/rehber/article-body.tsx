import type { ArticleBlock } from "@/data/types";
import { cn } from "@/lib/utils";

/** Makale içindeki h2 başlıklara verilen çapa kimliği (İçindekiler ile paylaşılır). */
export function headingId(index: number) {
  return `bolum-${index + 1}`;
}

/**
 * ArticleBlock dizisini editoryal makale gövdesine çevirir:
 * paragraf, h2, altın noktalı liste ve koyu "not" kutusu.
 */
export function ArticleBody({ blocks, className }: { blocks: ArticleBlock[]; className?: string }) {
  /* Her h2 bloğunun sırası (çapa kimliği için); render sırasında değişken mutasyonu yok. */
  const headingOrder = blocks.map((b, i) => (b.type === "h2" ? blocks.slice(0, i).filter((x) => x.type === "h2").length : -1));

  return (
    <div className={cn("max-w-[68ch]", className)}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p": {
            // Drop-cap yalnızca gerçek açılış paragrafına (gövde bir paragrafla başlıyorsa);
            // 375px'te dar sütunda harfin altı boş kaldığından md+ ekranlara sınırlıdır.
            const isLead = i === 0;
            return (
              <p
                key={i}
                className={cn(
                  "text-[1.0625rem] leading-relaxed text-ink/85",
                  i > 0 && "mt-5",
                  isLead &&
                    "md:first-letter:float-left md:first-letter:mr-3 md:first-letter:mt-1 md:first-letter:font-display md:first-letter:text-[3.5rem] md:first-letter:font-light md:first-letter:leading-[0.82] md:first-letter:text-ink",
                )}
              >
                {block.text}
              </p>
            );
          }
          case "h2": {
            const id = headingId(headingOrder[i]);
            return (
              <h2 key={i} id={id} className="text-display-sm mb-4 mt-12 scroll-mt-32 text-ink">
                {block.text}
              </h2>
            );
          }
          case "ul":
            return (
              <ul key={i} className="mt-5 flex flex-col gap-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-4 text-[1.0625rem] leading-relaxed text-ink/85">
                    <span className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-gold-3" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "callout":
            return (
              <aside key={i} className="mt-10 rounded-xl border-l-2 border-gold bg-ink p-7 text-ivory">
                <span className="eyebrow-inverse">
                  <span className="h-px w-6 bg-gold-2" aria-hidden />
                  {block.title}
                </span>
                <p className="mt-4 font-display text-lg font-light leading-snug text-ivory/90 md:text-xl">{block.text}</p>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
