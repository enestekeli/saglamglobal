import { groupUnderline } from "./group-underline";

export interface SectionNavItem {
  id: string;
  label: string;
}

/**
 * Ülke sayfası sol sütunundaki bölüm içi menü. Geniş ekranda yapışkan ve
 * içerik sütunuyla aynı hizada başlar; mobilde içeriğin üstünde yatay sarılan
 * küçük etiketler, altında tek bir ince çizgi.
 */
export function SectionNav({ items }: { items: SectionNavItem[] }) {
  return (
    <nav
      aria-label="Sayfa içi bölümler"
      className="border-b border-line pb-6 lg:sticky lg:top-32 lg:border-b-0 lg:pb-0"
    >
      <span className="eyebrow">
        <span className="h-px w-6 bg-gold-3" aria-hidden />
        Bu sayfada
      </span>
      <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-0 lg:border-t lg:border-line">
        {items.map((it, i) => (
          <li key={it.id} className="lg:border-b lg:border-line">
            <a
              href={`#${it.id}`}
              className="group flex items-center gap-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ink lg:py-3.5"
            >
              <span className="index-num tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className={groupUnderline}>{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
