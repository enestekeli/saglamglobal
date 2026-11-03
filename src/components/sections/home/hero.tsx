import { Button } from "@/components/ui/button";
import { MeridianGlobe } from "@/components/brand/meridian-globe";
import { Marquee } from "@/components/ui/marquee";
import { countries } from "@/data/countries";
import { primaryCta, site } from "@/data/site";
import { formatNumber } from "@/lib/utils";
import { Flag } from "@/components/ui/flag";

const chips = [
  { label: "Schengen", value: "15 gün", pos: "left-[4%] top-[18%]", delay: "0s" },
  { label: "İngiltere", value: "3 hafta", pos: "right-[2%] top-[30%]", delay: "1.6s" },
  { label: "ABD", value: "10 yıl geçerli", pos: "left-[10%] bottom-[14%]", delay: "3.1s" },
];

export function Hero() {
  const stats = [
    { value: `%${site.stats.approvalRate}`, label: "Onay oranı", note: "son 12 ay" },
    { value: `${formatNumber(site.stats.applications)}+`, label: "Tamamlanan başvuru" },
    { value: `${site.stats.countries}`, label: "Ülke" },
    { value: `${site.stats.years} yıl`, label: "Deneyim" },
  ];

  return (
    <section className="surface-ink grain relative overflow-hidden text-ivory">
      {/* arka plan ızgarası */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f6f2eb 1px, transparent 1px), linear-gradient(to bottom, #f6f2eb 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 75%)",
        }}
      />

      <div className="container-x relative z-10 grid min-h-svh items-center gap-14 pb-20 pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-32 lg:pt-36">
        {/* Metin */}
        <div className="lg:col-span-7">
          <span className="eyebrow-inverse animate-fade-up">
            <span className="h-px w-6 shrink-0 bg-gold-2" aria-hidden />
            <span>
              Vize & yurt dışı eğitim danışmanlığı
              <span className="hidden sm:inline"> · İstanbul</span>
            </span>
          </span>

          <h1 className="text-display-xl animate-fade-up delay-1 mt-7">
            Dünya sizi bekliyor.
            <br />
            <span className="accent-italic">Yolu biz açıyoruz.</span>
          </h1>

          <p className="animate-fade-up delay-2 mt-8 max-w-[52ch] text-lg leading-relaxed text-ivory/72 md:text-xl">
            Schengen&apos;den Amerika&apos;ya, dil okulundan yüksek lisansa; başvurunuzu baştan sona
            titizlikle ve <em className="not-italic text-ivory">yazılı taahhütle</em> yönetiyoruz.
            Ücretsiz ön değerlendirmeyle dört dakikada başlayın.
          </p>

          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={primaryCta.href} size="lg" arrow>
              {primaryCta.label}
            </Button>
            <Button href="/hizmetler" variant="ghost-inverse" size="lg" className="link-underline px-2">
              Hizmetleri keşfedin
            </Button>
          </div>

          {/* İstatistik şeridi */}
          <dl className="animate-fade-up delay-5 mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line-inverse pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory/50">
                  {s.label}
                  {s.note && <span className="ml-1 normal-case tracking-normal text-ivory/35">· {s.note}</span>}
                </dt>
                <dd className="order-1 font-display text-3xl font-light tracking-[-0.02em] text-ivory md:text-4xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Küre */}
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5 lg:max-w-none">
          <div className="animate-fade-in delay-2 relative aspect-square">
            <MeridianGlobe className="absolute inset-0" />
            {chips.map((c) => (
              <div
                key={c.label}
                className={`animate-float absolute ${c.pos} flex items-center gap-3 rounded-full border border-line-inverse-strong bg-ink/70 px-4 py-2.5 backdrop-blur-md shadow-lift`}
                style={{ animationDelay: c.delay }}
              >
                <span className="size-1.5 rounded-full bg-gold-2" aria-hidden />
                <span className="text-[0.8125rem] font-medium text-ivory">{c.label}</span>
                <span className="h-3 w-px bg-line-inverse-strong" aria-hidden />
                <span className="text-[0.8125rem] text-ivory/70">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ülke şeridi */}
      <div className="relative z-10 border-t border-line-inverse">
        <Marquee speed="slow" className="py-5">
          {countries.map((c) => (
            <span key={c.slug} className="flex items-center gap-3 px-7 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory/60">
              <Flag code={c.flag} className="text-[0.8125rem] opacity-80" />
              {c.name}
              <span className="ml-4 size-1 rounded-full bg-gold/60" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
