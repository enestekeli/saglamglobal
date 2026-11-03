import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { CountUp } from "./count-up";

const commitments = [
  "Ret durumunda yeniden başvuru danışmanlığı ücretsiz",
  "Her teklif yazılı ve kalem kalem",
  "Mesai saatlerinde 15 dakikada dönüş",
];

/**
 * Ana sayfa — Rakamlarla Sağlam Global: 5/7 asimetrik düzen.
 * Solda başlık + metodoloji bağlantısı, sağda 2×2 animasyonlu rakam ızgarası
 * ve üç taahhüt satırı.
 */
export function StatsSection() {
  const figures = [
    {
      value: site.stats.approvalRate,
      prefix: "%",
      label: "Onay oranı",
      note: "son 12 ay",
      text: "Dosyasını bizimle tamamlayan başvurularda olumlu karar oranı.",
    },
    {
      value: site.stats.applications,
      suffix: "+",
      label: "Tamamlanan başvuru",
      text: `${site.founded}'den bu yana baştan sona yürütülen dosya.`,
    },
    {
      value: site.stats.countries,
      label: "Ülke",
      note: "aktif başvuru deneyimi",
      text: "Konsolosluk pratiğini yakından izlediğimiz ülke sayısı.",
    },
    {
      value: site.stats.years,
      label: "Yıl",
      text: "Aynı ekip, aynı titizlik; kurulduğumuz günden beri.",
    },
  ];

  return (
    <section className="surface-paper relative py-24 lg:py-32">
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />

      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Sol: başlık + metodoloji */}
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Rakamlarla Sağlam Global"
            title={
              <>
                Sayılar <span className="accent-italic">söz</span> verir; biz tutarız.
              </>
            }
            description="Onay oranı, son 12 ayda dosyasını bizimle tamamlayan ve sonucu bildirilen başvuruların olumlu sonuçlananlara oranıdır. Ön değerlendirmede riskli bulduğumuz ve başvurmamasını önerdiğimiz profiller orana dahil edilmez; rakam, birlikte yürüttüğümüz dosyaları yansıtır."
          >
            <Link
              href="/hakkimizda#metodoloji"
              className="link-underline group mt-2 inline-flex items-center gap-2 self-start text-[0.9375rem] font-medium text-gold-3"
            >
              Metodolojiyi okuyun
              <ArrowRight
                className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden
              />
            </Link>
          </SectionHeading>
        </Reveal>

        {/* Sağ: rakamlar + taahhütler */}
        <div className="lg:col-span-7">
          <RevealGroup className="grid grid-cols-1 gap-x-8 gap-y-10 xs:grid-cols-2 lg:gap-x-12">
            {/* DOM sırası: başlık → rakam → açıklama (ekran okuyucu önce bağlamı duyar);
                görsel sıra `order-*` ile: büyük rakam üstte, etiket altında. */}
            {figures.map((f) => (
              <RevealItem key={f.label} className="flex flex-col border-t border-line pt-6">
                <h3 className="order-2 mt-5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  {f.label}
                  {f.note && (
                    <span className="ml-1.5 normal-case tracking-normal text-muted-2">· {f.note}</span>
                  )}
                </h3>
                <p className="order-1 font-display text-5xl font-light leading-none tracking-[-0.03em] text-ink lg:text-6xl xl:text-7xl">
                  <CountUp value={f.value} prefix={f.prefix} suffix={f.suffix} />
                </p>
                <p className="order-3 mt-2 max-w-[32ch] text-sm leading-relaxed text-muted">{f.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.25} className="mt-14">
            <ul className="divide-y divide-line border-y border-line">
              {commitments.map((c, i) => (
                <li key={c} className="flex items-center gap-4 py-4">
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-gold-3"
                    aria-hidden
                  >
                    <Check className="size-3.5" strokeWidth={2} />
                  </span>
                  <span className="text-[0.9375rem] text-ink">{c}</span>
                  <span className="index-num ml-auto hidden tabular-nums sm:block" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
