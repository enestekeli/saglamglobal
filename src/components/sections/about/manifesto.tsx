import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { numberWord } from "./number-words";

const principles = [
  {
    num: "01",
    title: "Şeffaflık",
    text: "Ücreti, süreyi ve riski ilk görüşmede yazılı olarak söyleriz. Konsolosluk harcını danışmanlık ücretiyle karıştırmaz, onay oranını nasıl hesapladığımızı saklamayız. Bizimle çalışırken sürpriz yoktur.",
  },
  {
    num: "02",
    title: "Titizlik",
    text: "Her dosya, teslimden önce ikinci bir danışman tarafından satır satır denetlenir. Tarihler, tutarlar ve beyanlar birbirini tutmadan dosya ilerlemez; çünkü retlerin çoğu büyük hatalardan değil, küçük tutarsızlıklardan doğar.",
  },
  {
    num: "03",
    title: "Yazılı taahhüt",
    text: "Ne yapacağımızı, ne zaman yapacağımızı ve ret hâlinde ne olacağını sözleşmeye yazarız. Ret durumunda yeniden başvuru danışmanlığı ücretsizdir; bu bir jest değil, imzaladığımız metnin bir maddesidir.",
  },
];

/** Üç ilke: büyük serif numara, başlık, iki-üç cümle. Masaüstünde çizgiyle ayrılmış üç kolon. */
export function Manifesto() {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="manifesto-title">
      <div className="container-x">
        <Reveal className="flex flex-col gap-5 border-b border-line pb-12 md:flex-row md:items-end md:justify-between lg:pb-16">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-gold-3" aria-hidden />
              Üç ilke
            </span>
            <h2 id="manifesto-title" className="text-display-lg mt-5 max-w-[16ch]">
              Her dosyada aynı üç ilke.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1.0625rem] leading-relaxed text-muted md:text-right">
            Reklam cümlesi değil, çalışma biçimi. {numberWord(site.stats.years)} yıldır tek bir dosyada bile vazgeçmediğimiz üç kural.
          </p>
        </Reveal>

        <RevealGroup className="grid lg:grid-cols-3" stagger={0.12}>
          {principles.map((p, i) => (
            <RevealItem
              key={p.num}
              as="article"
              className={cn(
                "flex flex-col pt-10 lg:pt-16",
                i > 0 && "border-t border-line lg:border-t-0 lg:border-l lg:pl-10 xl:pl-14",
                i < principles.length - 1 && "pb-10 lg:pb-0 lg:pr-10 xl:pr-14",
              )}
            >
              <span className="font-display text-5xl font-light leading-none tracking-[-0.02em] text-gold-3" aria-hidden>
                {p.num}
              </span>
              <h3 className="text-display-sm mt-8">{p.title}</h3>
              <p className="mt-4 max-w-[44ch] text-[0.9875rem] leading-relaxed text-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
