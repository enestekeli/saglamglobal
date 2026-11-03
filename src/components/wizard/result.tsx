"use client";

import type { ReactNode, RefObject } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatTRY } from "@/lib/utils";
import { RISK_LABELS, type AssessmentResult, type RiskLevel } from "@/lib/assessment";
import { Flag } from "@/components/ui/flag";

export type SubmissionState = "idle" | "pending" | "ok" | "error";

const LEVELS: readonly RiskLevel[] = ["low", "medium", "high"];

const RISK_BAR: Record<RiskLevel, string> = {
  low: "bg-success",
  medium: "bg-gold",
  high: "bg-danger",
};

const RISK_TEXT: Record<RiskLevel, string> = {
  low: "text-success",
  medium: "text-gold-3",
  high: "text-danger",
};

const EASE = [0.16, 1, 0.3, 1] as const;

function whatsappHref(number: string, result: AssessmentResult) {
  const text = [
    "Merhaba, Sağlam Global ön değerlendirmesini tamamladım.",
    `Ülke: ${result.country.name}`,
    `Amaç: ${result.purposeLabel}`,
    `Zaman: ${result.timingLabel}`,
    `Kişi: ${result.travelersLabel}`,
    `Risk: ${result.riskLabel}`,
    "Yol haritamı bir danışmanla görüşmek istiyorum.",
  ].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function ResultSection({ num, title, children }: { num: string; title: string; children: ReactNode }) {
  return (
    <section className="py-8 first:pt-0 last:pb-0">
      <h3 className="flex items-baseline gap-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted">
        <span className="index-num">{num}</span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function RiskGauge({ risk }: { risk: RiskLevel }) {
  const idx = LEVELS.indexOf(risk);
  return (
    <div role="img" aria-label={`Risk seviyesi: ${RISK_LABELS[risk]}`}>
      <div className="grid grid-cols-3 gap-1.5">
        {LEVELS.map((level, i) => (
          <div key={level} className="h-1.5 overflow-hidden rounded-full bg-ivory-3">
            <motion.div
              className={cn("h-full w-full origin-left rounded-full", RISK_BAR[risk])}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: i <= idx ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: EASE }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em]">
        {LEVELS.map((level) => (
          <span key={level} className={cn(level === risk ? "text-ink" : "text-muted-2")}>
            {RISK_LABELS[level]}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AssessmentResultView({
  result,
  submission,
  onRestart,
  whatsappNumber,
  responsePromise,
  headingRef,
}: {
  result: AssessmentResult;
  submission: SubmissionState;
  onRestart: () => void;
  /** Yalnızca rakamlardan oluşan WhatsApp numarası (wa.me formatı) */
  whatsappNumber: string;
  /** Örn. "Mesai saatlerinde 15 dakika içinde dönüş" */
  responsePromise: string;
  /** Görünür başlık; sihirbaz sonuç ekranı açılınca odağı buraya verir */
  headingRef?: RefObject<HTMLHeadingElement | null>;
}) {
  const { service, extraServices } = result;
  const remainingDocs = result.documentsTotal - result.documents.length;

  return (
    <div className="rounded-xl border border-line bg-paper p-6 lg:p-10">
      {/* Başlık */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold-3" aria-hidden />
            Ön değerlendirme sonucu
          </span>
          <h2 ref={headingRef} tabIndex={-1} className="text-display-md mt-4 focus-visible:outline-none">
            {result.country.name} için yol haritanız
          </h2>
          <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem] text-muted" aria-label="Özet">
            <li className="inline-flex items-center gap-2 text-ink">
              <span className="text-base leading-none" aria-hidden>
                <Flag code={result.country.flag} />
              </span>
              {result.country.name}
            </li>
            <li aria-hidden>·</li>
            <li>{result.purposeLabel}</li>
            <li aria-hidden>·</li>
            <li>{result.timingLabel}</li>
            <li aria-hidden>·</li>
            <li>{result.travelersLabel}</li>
          </ul>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="group inline-flex shrink-0 items-center gap-2 self-start text-[0.8125rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
        >
          <RotateCcw className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-rotate-45" strokeWidth={1.5} aria-hidden />
          Yeniden başla
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
        {/* Sol: risk */}
        <div className="min-w-0 lg:col-span-5">
          <h3 className="font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted">
            Risk göstergesi
          </h3>
          <p className="mt-3 flex items-baseline gap-3">
            <span className={cn("font-display text-4xl font-light tracking-[-0.02em]", RISK_TEXT[result.risk])}>
              {result.riskLabel}
            </span>
            <span className="text-[0.875rem] text-muted">risk</span>
          </p>
          <div className="mt-5">
            <RiskGauge risk={result.risk} />
          </div>
          <p className="mt-6 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted">{result.riskSummary}</p>

          <div className="mt-8 border-t border-line pt-6">
            <h4 className="font-display text-lg text-ink">Neden böyle düşünüyoruz</h4>
            <ul className="mt-4 space-y-3.5">
              {result.reasons.map((reason, i) => (
                <motion.li
                  key={reason}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: EASE }}
                  className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                >
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  <span>{reason}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sağ: plan */}
        <div className="min-w-0 divide-y divide-line lg:col-span-7 lg:border-l lg:border-line lg:pl-14">
          <ResultSection num="01" title="Önerilen hizmet">
            {service ? (
              <div>
                <Link
                  href={`/hizmetler/${service.slug}`}
                  className="group inline-flex items-center gap-2 font-display text-2xl text-ink transition-colors duration-300 hover:text-gold-3"
                >
                  {service.name}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </Link>
                <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
                  <div className="flex gap-2">
                    <dt className="text-muted">Ücret</dt>
                    <dd className="font-medium text-ink">
                      {service.priceFrom === 0 ? "Ücretsiz" : `${formatTRY(service.priceFrom)}'den`}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted">Süre</dt>
                    <dd className="font-medium text-ink">{service.duration}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="text-[0.9375rem] text-muted">Uygun hizmet görüşmede belirlenir.</p>
            )}
            {extraServices.length > 0 && (
              <ul className="mt-5 space-y-3">
                {extraServices.map(({ service: extra, note }) => (
                  <li key={extra.slug} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-gold-3" aria-hidden />
                    <span className="text-muted">
                      <Link href={`/hizmetler/${extra.slug}`} className="link-underline font-medium text-ink">
                        {extra.name}
                      </Link>{" "}
                      — {note}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </ResultSection>

          <ResultSection num="02" title="Tahmini süre">
            <dl className="divide-y divide-line">
              <div className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="text-[0.9375rem] text-muted">Başvuru hazırlığı</dt>
                <dd className="text-right text-[0.9375rem] font-medium text-ink">{result.duration.preparation}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="text-[0.9375rem] text-muted">
                  Konsolosluk değerlendirmesi
                  {result.duration.processingNote && (
                    <span className="mt-0.5 block text-[0.8125rem] text-muted-2">{result.duration.processingNote}</span>
                  )}
                </dt>
                <dd className="max-w-[22ch] text-right text-[0.9375rem] font-medium text-ink">
                  {result.duration.processing}
                </dd>
              </div>
            </dl>
          </ResultSection>

          <ResultSection num="03" title="Tahmini maliyet">
            <dl className="divide-y divide-line">
              {result.cost.map((line) => (
                <div key={line.label} className="flex items-baseline justify-between gap-6 py-2.5">
                  <dt className="text-[0.9375rem] text-muted">
                    {line.label}
                    {line.note && <span className="mt-0.5 block text-[0.8125rem] text-muted-2">{line.note}</span>}
                  </dt>
                  <dd className="max-w-[22ch] text-right text-[0.9375rem] font-medium text-ink">{line.value}</dd>
                </div>
              ))}
            </dl>
          </ResultSection>

          <ResultSection num="04" title="Belge listesi">
            <ol className="space-y-3">
              {result.documents.map((doc, i) => (
                <li key={doc} className="flex gap-4 text-[0.9375rem] leading-relaxed text-ink">
                  <span className="index-num mt-[0.3em] w-5 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[0.8125rem] text-muted-2">
              {remainingDocs > 0 ? `+${remainingDocs} belge daha · ` : ""}
              Tam liste ve size özel şablonlar danışmanınızla paylaşılır.
            </p>
          </ResultSection>
        </div>
      </div>

      {/* Eylemler */}
      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={whatsappHref(whatsappNumber, result)} target="_blank" rel="noopener" size="lg">
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden />
              Danışmana gönder
            </span>
          </Button>
          <Button href="/iletisim" variant="outline" size="lg">
            Görüşme planla
          </Button>
        </div>
        <p className="text-[0.8125rem] text-muted" aria-live="polite">
          {submission === "pending" && "Danışmanınıza iletiliyor…"}
          {submission === "ok" && `Danışmanınıza iletildi · ${responsePromise.toLocaleLowerCase("tr-TR")}`}
          {submission === "error" && "İletim tamamlanamadı; özeti WhatsApp ile gönderebilirsiniz."}
        </p>
      </div>

      <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted-2">
        Bu değerlendirme otomatik bir ön analizdir; nihai karar konsolosluğa aittir.
      </p>
    </div>
  );
}
