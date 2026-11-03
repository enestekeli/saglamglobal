import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { primaryCta } from "@/data/site";

/** Sayfa sonu çağrı bandı: fildişi zemin üzerinde büyük serif + iki düğme. */
export function CtaBand() {
  return (
    <section className="surface-paper relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="hairline absolute left-0 right-0 top-0" />
      <div className="container-x">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="eyebrow">
            <span className="h-px w-6 shrink-0 bg-gold-3" aria-hidden />
            Ücretsiz · Taahhütsüz · 15 dakikada dönüş
          </span>
          <h2 className="text-display-lg mt-6">
            Başvurunuzun <span className="accent-italic">gerçek</span> şansını öğrenin.
          </h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
            Dört dakikalık ön değerlendirme sonunda size yazılı bir yol haritası, belge listesi ve
            net fiyat teklifi gönderiyoruz. Devam etmek sizin kararınız.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={primaryCta.href} size="lg" arrow>
              {primaryCta.label}
            </Button>
            <Button href="/iletisim" variant="outline" size="lg">
              Görüşme planlayın
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
