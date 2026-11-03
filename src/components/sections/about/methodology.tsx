import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { site } from "@/data/site";

const rules = [
  {
    title: "Payda: başvuran herkes",
    text: "Son 12 ayda dosyasını tamamlayıp konsolosluğa başvuran tüm müşteriler hesaba girer. Yarım kalan ya da müşteri tarafından iptal edilen dosyalar sayılmaz; onlar hakkında bir karar da yoktur.",
  },
  {
    title: "Vazgeçirdiklerimiz sayılmaz; oranı da şişirmez",
    text: "Ön değerlendirmede “başvurmayın” dediğimiz profiller orana dahil değildir. Bu rakamı şişirmez: o profillerden ücret almayız ve başvuru yapmadıkları için ortada bir sonuç da bulunmaz.",
  },
  {
    title: "Her çeyrek güncellenir",
    text: "Rakam üç ayda bir yeniden hesaplanır. Talep eden müşteriye ülke ve vize türü kırılımında anonim bir döküm sunarız; sormaktan çekinmeyin.",
  },
];

const LAST_UPDATED = "Ekim 2026";

/** Onay oranı metodolojisi: üç numaralı kural, yanında büyük rakam. */
export function Methodology() {
  return (
    <section
      id="metodoloji"
      className="surface-paper relative scroll-mt-24 py-24 lg:py-32"
      aria-labelledby="methodology-title"
    >
      <div aria-hidden className="hairline absolute left-0 right-0 top-0" />
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              eyebrow="Metodoloji"
              title={
                <span id="methodology-title">
                  Onay oranını nasıl <span className="accent-italic">hesaplıyoruz</span>?
                </span>
              }
              description="Sektörde en çok suistimal edilen rakam onay oranıdır. Bizimkinin arkasında üç kural var; üçü de yazılı."
            />
          </Reveal>

          <RevealGroup as="ol" className="mt-12 border-t border-line" stagger={0.1}>
            {rules.map((r, i) => (
              <RevealItem key={r.title} as="li" className="grid gap-4 border-b border-line py-8 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="index-num pt-1.5 tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-medium leading-snug text-ink">{r.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-[0.9875rem] leading-relaxed text-muted">{r.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          <div className="flex h-full flex-col justify-between border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold-3" aria-hidden />
                Onay oranı · son 12 ay
              </span>
              <p className="mt-4 font-display text-[clamp(5.5rem,14vw,9.5rem)] font-light leading-[0.9] tracking-[-0.04em] text-ink">
                <span className="text-gold-3">%</span>
                {site.stats.approvalRate}
              </p>
              <p className="mt-6 text-[0.8125rem] uppercase tracking-[0.16em] text-muted">
                Son güncelleme: <span className="text-ink">{LAST_UPDATED}</span>
              </p>
            </div>

            <Button href="/iletisim" variant="ghost" arrow className="mt-12 h-auto self-start px-0">
              Anonim dökümü talep edin
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
