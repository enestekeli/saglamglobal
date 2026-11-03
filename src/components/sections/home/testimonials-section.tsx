import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/data/content";
import { TestimonialsCarousel } from "./testimonials-carousel";

/**
 * Toplu değerlendirme rakamı.
 * NOT (data sahibine): `site.stats` içine `reviewScore` / `reviewCount` eklenince buradan okunmalı;
 * site.ts bu paketin kapsamı dışında olduğu için geçici olarak burada tutuluyor.
 */
const REVIEW = { score: "4,9", count: 300 } as const;

/** Koyu zeminde tek alıntılık yorum döngüsü: solda başlık ve puan, sağda alıntı. */
export function TestimonialsSection() {
  return (
    <section className="surface-ink grain relative overflow-hidden py-24 text-ivory lg:py-32">
      <div className="container-x relative z-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <SectionHeading
            inverse
            eyebrow="Müşteri sesi"
            title={
              <>
                İsimli, <span className="accent-italic">gerçek</span> hikâyeler.
              </>
            }
          />

          <div className="mt-8 flex flex-col gap-3">
            <div aria-hidden className="flex items-center gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-gold-2 text-gold-2" strokeWidth={1} />
              ))}
            </div>
            <p className="text-sm text-ivory/60">
              {REVIEW.score} / 5 · {REVIEW.count}&apos;den fazla değerlendirme
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-8 lg:pl-6">
          <TestimonialsCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
