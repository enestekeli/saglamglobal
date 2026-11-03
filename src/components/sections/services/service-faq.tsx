import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import type { Service } from "@/data/types";

/** Hizmet detayı — hizmete özel sık sorulan sorular. SSS yoksa hiç render edilmez. */
export function ServiceFaq({ service }: { service: Service }) {
  if (service.faqs.length === 0) return null;

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Sık sorulanlar"
            title="Merak edilenler"
            description={`Burada yanıtını bulamadığınız her soru için ön değerlendirme formu ve telefon hattımız açık; ${site.responsePromise.toLocaleLowerCase("tr-TR")} alırsınız.`}
          />
          <Link
            href="/iletisim"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-gold-3"
          >
            <span className="link-underline">Bize sorun</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </Link>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <Accordion items={service.faqs} />
        </Reveal>
      </div>
    </section>
  );
}
