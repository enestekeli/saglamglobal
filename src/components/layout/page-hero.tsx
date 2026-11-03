import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * İç sayfaların koyu açılış bandı. Header şeffaf olduğundan her sayfa
 * bununla (ya da ana sayfadaki Hero ile) başlamalıdır.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  aside,
  children,
  className,
  compact = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  /** Sağ tarafta gösterilecek içerik (istatistik, kart vb.) */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "surface-ink grain relative overflow-hidden text-ivory",
        compact ? "pt-32 pb-14 lg:pt-40 lg:pb-20" : "pt-36 pb-20 lg:pt-48 lg:pb-28",
        className,
      )}
    >
      {/* ince ızgara çizgileri */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f6f2eb 1px, transparent 1px), linear-gradient(to bottom, #f6f2eb 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "radial-gradient(ellipse at 70% 0%, black, transparent 70%)",
        }}
      />
      <div className="container-x relative z-10">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Sayfa yolu" className="animate-fade-up mb-8 flex flex-wrap items-center gap-2 text-[0.8125rem] text-ivory/55">
            <Link href="/" className="hover:text-ivory">Ana sayfa</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="size-3.5" strokeWidth={1.5} aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="hover:text-ivory">{c.label}</Link>
                ) : (
                  <span className="text-ivory/85">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className={cn("grid gap-12", aside ? "lg:grid-cols-12 lg:items-end" : undefined)}>
          <div className={cn(aside ? "lg:col-span-7" : undefined)}>
            {eyebrow && (
              <span className="eyebrow-inverse animate-fade-up">
                <span className="h-px w-6 bg-gold-2" aria-hidden />
                {eyebrow}
              </span>
            )}
            <h1 className={cn("animate-fade-up delay-1 mt-5", compact ? "text-display-lg" : "text-display-xl")}>
              {title}
            </h1>
            {description && (
              <p className="animate-fade-up delay-2 mt-7 max-w-[58ch] text-lg leading-relaxed text-ivory/70">
                {description}
              </p>
            )}
            {children && <div className="animate-fade-up delay-3 mt-9">{children}</div>}
          </div>
          {aside && <div className="animate-fade-up delay-3 lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
