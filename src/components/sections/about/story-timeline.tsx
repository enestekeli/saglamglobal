import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { team } from "@/data/content";
import { site } from "@/data/site";
import { formatNumber } from "@/lib/utils";
import { numberWordCapital } from "./number-words";

const milestones = [
  {
    year: "2011",
    title: "Kuruluş",
    text: "Levent'te iki kişilik bir ofis ve tek bir odak: Schengen. İlk yıl yüz kırk dosya; her biri bugün hâlâ kullandığımız kontrol listesinin ilk satırlarını yazdı.",
  },
  {
    year: "2014",
    title: "Yurt dışı eğitim birimi",
    text: "Dil okulu ve üniversite yerleştirme için ayrı bir ekip kuruldu. İngiltere ve İrlanda ile başlayan partner okul ağı, ilk yılında seksen öğrenciyi yurt dışına uğurladı.",
  },
  {
    year: "2018",
    title: "Kurumsal portföy hizmeti",
    text: "Fuar ve iş seyahati yoğun şirketler için çalışan portföyü yönetimi. Vize bitiş tarihlerini tek takvimde tutan, şirketten önce hatırlatan sistem bu yıl devreye girdi.",
  },
  {
    year: "2022",
    title: "Online belge portalı ve uzaktan danışmanlık",
    text: "Görüşmeler online, belgeler şifreli portal üzerinden. Müşterilerimizin yarısından fazlası artık İstanbul dışında; konsolosluğa yalnızca biyometri için gidiyorlar.",
  },
  {
    year: String(site.copyrightYear),
    title: "Bugün",
    text: `${site.stats.countries} ülke, ${team.length} uzman ve ${formatNumber(site.stats.applications)}'ün üzerinde tamamlanmış başvuru. Hâlâ aynı soruyla başlıyoruz: Bu dosya en güçlü hâlinde mi?`,
  },
];

/** Koyu zemin: solda yapışkan başlık, sağda dikey zaman çizelgesi. */
export function StoryTimeline() {
  return (
    <section className="surface-ink grain relative overflow-clip py-24 text-ivory lg:py-32" aria-labelledby="story-title">
      <div className="container-x relative z-10 grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading
              inverse
              eyebrow="Hikâyemiz"
              title={
                <span id="story-title">
                  Küçük bir ofisten <span className="accent-italic">kıtalararası</span> bir ekibe.
                </span>
              }
              description={`${numberWordCapital(site.stats.years)} yılda ofis büyüdü, ekip büyüdü, ülke listesi uzadı. Değişmeyen tek şey, her dosyaya ilk gün sorduğumuz soru.`}
            />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <RevealGroup as="ol" className="relative border-l border-line-inverse" stagger={0.1}>
            {milestones.map((m, i) => (
              <RevealItem
                key={m.year}
                as="li"
                className={i < milestones.length - 1 ? "relative pb-14 pl-8 sm:pl-12 lg:pb-16" : "relative pl-8 sm:pl-12"}
              >
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-4 size-[9px] rounded-full bg-gold-2 ring-4 ring-ink"
                />
                <time
                  dateTime={m.year}
                  className="block font-display text-4xl font-light leading-none tracking-[-0.02em] text-gold-2 md:text-5xl"
                >
                  {m.year}
                </time>
                <h3 className="mt-5 font-sans text-xl font-medium leading-snug text-ivory md:text-2xl">{m.title}</h3>
                <p className="mt-3 max-w-[50ch] text-[0.9875rem] leading-relaxed text-ivory/65">{m.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
