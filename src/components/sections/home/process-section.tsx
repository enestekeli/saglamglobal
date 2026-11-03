import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";

/** Numara sütunu + içerik sütunu; adımlar ve kapanış notu aynı hizayı paylaşır. */
const timelineGrid =
  "grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5 lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:gap-x-8";

/**
 * Koyu süreç bölümü: solda başlık + tek altın CTA (xl'de yapışkan), sağda dikey zaman çizelgesi.
 * Büyük serif numaralar ince bir çizgiyle birbirine bağlanır; her adımın süresi çip olarak yazılıdır.
 * Her adım kendi görünürlüğüyle belirir; böylece uzun mobil listede sıralı beliriş korunur.
 */
export function ProcessSection() {
  const lastIndex = processSteps.length - 1;

  return (
    <section className="surface-ink grain relative py-24 text-ivory lg:py-32">
      <div className="container-x relative z-10 grid gap-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        {/* Sol: başlık + CTA (xl'de yapışkan; lg'de sticky blok görünür alanı aşabildiği için normal akış) */}
        <div className="lg:col-span-5 lg:self-start xl:sticky xl:top-32">
          <Reveal>
            <SectionHeading
              inverse
              eyebrow="Süreç"
              title={
                <>
                  Dört adımda <span className="accent-italic">net</span> bir yol haritası.
                </>
              }
              description="Belirsizlik yok: her adımın süresi baştan yazılı, hangi belgenin neden istendiği açık, dosyanızın hangi aşamada olduğu her an belli. Kararlar sizin; takvim, formlar ve takip bizim."
            />
            <div className="mt-10">
              <Button href="/on-degerlendirme" size="lg" arrow>
                Ön değerlendirmeye başlayın
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Sağ: zaman çizelgesi */}
        <div className="lg:col-span-7">
          <ol>
            {processSteps.map((step, i) => {
              const isLast = i === lastIndex;
              return (
                <Reveal
                  as="li"
                  key={step.num}
                  amount={0.3}
                  delay={i * 0.08}
                  className={timelineGrid}
                >
                  {/* Numara + bağlayıcı çizgi */}
                  <div className="flex flex-col items-center">
                    <span
                      aria-hidden
                      className="font-display text-5xl font-light leading-none tracking-[-0.03em] text-gold-2 tabular-nums lg:text-6xl"
                    >
                      {step.num}
                    </span>
                    <span aria-hidden className="mt-5 w-px flex-1 bg-line-inverse" />
                  </div>

                  {/* İçerik */}
                  <div className={cn("pt-1 lg:pt-2", isLast ? "pb-8" : "pb-14 lg:pb-16")}>
                    <h3 className="text-display-sm text-ivory">{step.title}</h3>
                    <p className="mt-3 max-w-[50ch] text-[0.9375rem] leading-relaxed text-ivory/70 lg:text-base">
                      {step.text}
                    </p>
                    <div className="mt-5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-line-inverse-strong px-3 py-1 text-xs font-medium tracking-[0.04em] text-ivory/75 tabular-nums">
                        <span className="size-1 rounded-full bg-gold-2" aria-hidden />
                        <span className="sr-only">Süre: </span>
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>

          {/* Kapanış notu: çizgi altın noktayla biter */}
          <Reveal amount={0.1} className={cn(timelineGrid, "items-start")}>
            <div className="flex flex-col items-center">
              <span aria-hidden className="h-4 w-px bg-line-inverse" />
              <span aria-hidden className="size-1.5 rounded-full bg-gold-2" />
            </div>
            <p className="pt-2.5 text-sm leading-relaxed text-ivory/60">
              Her adımda yazılı bilgilendirme alırsınız.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
