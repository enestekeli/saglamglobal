import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Ülke sayfasındaki her içerik bölümü için ortak kabuk:
 * üstte ince çizgi (ilk bölümde yok; sol sütunla aynı hizada başlar),
 * orta boy editoryal başlık, altında içerik.
 *
 * Yalnızca başlık tek parça belirir; listeler kendi içlerinde
 * RevealGroup/RevealItem ile sıralı (stagger) belirir.
 */
export function CountrySection({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-32 border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-14",
        className,
      )}
    >
      <Reveal amount={0.3}>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} size="md" />
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
