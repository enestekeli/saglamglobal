import type { ArticleBlock } from "@/data/types";
import { cn } from "@/lib/utils";
import { headingId } from "./article-body";

type Heading = Extract<ArticleBlock, { type: "h2" }>;

/** Makalenin h2 başlıklarından üretilen numaralı "Bu yazıda" listesi. */
export function ArticleToc({ blocks, className }: { blocks: ArticleBlock[]; className?: string }) {
  const headings = blocks.filter((b): b is Heading => b.type === "h2");
  if (headings.length < 2) return null;

  return (
    <nav aria-label="İçindekiler" className={cn("rounded-lg border border-line p-6", className)}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-gold-3" aria-hidden />
        Bu yazıda
      </span>
      <ol className="mt-4 flex flex-col gap-2.5">
        {headings.map((h, i) => (
          <li key={i}>
            <a
              href={`#${headingId(i)}`}
              className="flex gap-3 text-[0.875rem] leading-snug text-muted transition-colors duration-300 hover:text-ink"
            >
              <span className="index-num mt-0.5 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span>{h.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
