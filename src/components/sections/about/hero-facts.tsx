import { team } from "@/data/content";
import { site } from "@/data/site";
import { formatNumber } from "@/lib/utils";

/** PageHero sağ kolonu: dört kısa gerçek, çizgiyle ayrılmış. */
export function HeroFacts() {
  const facts = [
    { value: String(site.founded), label: "Kuruluş yılı" },
    { value: `${formatNumber(site.stats.applications)}+`, label: "Tamamlanan başvuru" },
    { value: String(team.length), label: "Uzman danışman" },
    { value: String(site.stats.countries), label: "Ülke" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-8 border-t border-line-inverse lg:ml-auto lg:max-w-sm">
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col gap-1 border-b border-line-inverse py-5">
          <dt className="order-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ivory/50">{f.label}</dt>
          <dd className="order-1 font-display text-3xl font-light tracking-[-0.02em] text-ivory">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
