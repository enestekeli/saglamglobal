import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/data/content";
import { site } from "@/data/site";

/** Sık sorulan sorular: solda yapışkan başlık + WhatsApp, sağda ilk yedi soru. */
export function FaqSection() {
  const items = faqs.slice(0, 7).map(({ q, a }) => ({ q, a }));

  return (
    <section className="surface-paper relative py-24 lg:py-32">
      <div aria-hidden className="hairline absolute left-0 right-0 top-0" />

      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionHeading
              eyebrow="Sık sorulanlar"
              title={
                <>
                  Sorularınız <span className="accent-italic">cevapsız</span> kalmasın.
                </>
              }
            />

            <div className="mt-10 max-w-[36ch] border-t border-line pt-6">
              <p className="font-medium text-ink">Başka bir sorunuz mu var?</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {`${site.responsePromise} yapıyoruz; dilerseniz görüşmeyi online da planlarız.`}
              </p>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline group mt-4 inline-flex items-center gap-1.5 font-medium text-gold-3"
              >
                WhatsApp&apos;tan yazın
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.1} amount={0.1}>
            <Accordion items={items} />
            <Link
              href="/hizmetler"
              className="link-underline group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-gold-3"
            >
              Hizmetler ve başlangıç ücretleri
              <ArrowRight
                className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
