import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { Country } from "@/data/types";
import { groupUnderline } from "./group-underline";

type EducationData = NonNullable<Country["education"]>;

/** Eğitim imkânları: ince çizgilerle bölünmüş altı hücreli ızgara. */
export function Education({ data }: { data: EducationData }) {
  const cells = [
    { label: "Diller", value: data.languages.join(" · ") },
    { label: "Popüler programlar", value: data.popularPrograms.join(" · ") },
    { label: "Eğitim ücreti", value: data.tuitionRange },
    { label: "Yaşam maliyeti", value: data.livingCost },
    { label: "Çalışma hakkı", value: data.workRights },
    { label: "Mezuniyet sonrası", value: data.postStudy },
  ];

  return (
    <div>
      <RevealGroup as="div" className="overflow-hidden rounded-lg border border-line bg-line">
        <dl className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {cells.map((c) => (
            <RevealItem key={c.label} as="div" className="bg-paper p-6">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
                {c.label}
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink">{c.value}</dd>
            </RevealItem>
          ))}
        </dl>
      </RevealGroup>

      <p className="mt-6 text-sm text-muted">
        Okul seçimi, başvuru ve kabul sürecini{" "}
        <Link
          href="/hizmetler/yurt-disi-egitim"
          className="group inline-flex items-center gap-1.5 font-medium text-ink transition-colors duration-300 hover:text-gold-3"
        >
          <span className={groupUnderline}>ücretsiz yönetiyoruz</span>
          <ArrowUpRight
            className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden
          />
        </Link>
        .
      </p>
    </div>
  );
}
