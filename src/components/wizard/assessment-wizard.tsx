"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  assess,
  optionLabel,
  EMPLOYMENT_OPTIONS,
  INCOME_OPTIONS,
  PURPOSE_OPTIONS,
  TIMING_OPTIONS,
  TRAVELERS_OPTIONS,
  type AssessmentInput,
  type AssessmentLead,
  type AssessmentResult,
  type WizardCountry,
  type WizardService,
} from "@/lib/assessment";
import { submitAssessment } from "@/lib/assessment-actions";
import { MobileProgress, StepRail, type StepMeta } from "./progress";
import { AssessmentResultView, type SubmissionState } from "./result";
import { CountryStep } from "./steps/country-step";
import { PurposeStep } from "./steps/purpose-step";
import { ProfileStep, type ProfileValue } from "./steps/profile-step";
import { TimingStep } from "./steps/timing-step";
import { ContactStep, type ContactField, type ContactValue } from "./steps/contact-step";

/* ───────────────────────── Sabitler ───────────────────────── */

const STORAGE_KEY = "saglamglobal:assessment";
const STORAGE_VERSION = 2;
const EASE = [0.16, 1, 0.3, 1] as const;

/* Adım geçiş varyantları: isimli olduğu için onAnimationComplete hangi animasyonun bittiğini ayırt edebilir. */
const STEP_VARIANTS = {
  enter: (direction: 1 | -1) => ({ opacity: 0, x: 24 * direction }),
  center: { opacity: 1, x: 0 },
  exit: (direction: 1 | -1) => ({ opacity: 0, x: -16 * direction }),
};

interface StepDef extends StepMeta {
  question: string;
  hint: string;
}

const STEPS: readonly StepDef[] = [
  {
    id: "country",
    num: "01",
    title: "Hedef ülke",
    question: "Hangi ülkeye başvurmayı planlıyorsunuz?",
    hint: "Bölgeyi daraltın, ardından ülkeyi işaretleyin. Tek ülke seçebilirsiniz.",
  },
  {
    id: "purpose",
    num: "02",
    title: "Amaç",
    question: "Seyahatinizin amacı nedir?",
    hint: "Amaç; vize türünü, belge setini ve süreyi belirler.",
  },
  {
    id: "profile",
    num: "03",
    title: "Profil",
    question: "Profilinizi tanıyalım.",
    hint: "Konsoloslukların en çok baktığı beş başlık. Yanıtlar yalnızca değerlendirme için kullanılır.",
  },
  {
    id: "timing",
    num: "04",
    title: "Zaman",
    question: "Zamanlama ve kişi sayısı",
    hint: "Randevu takvimini ve hazırlık süresini buna göre planlarız.",
  },
  {
    id: "contact",
    num: "05",
    title: "İletişim",
    question: "Yol haritanızı kime hazırlayalım?",
    hint: "Sonucu hemen ekranda görürsünüz; danışmanınız ayrıca yazılı olarak iletir.",
  },
];

/* ───────────────────────── Taslak durumu ───────────────────────── */

interface Draft extends ProfileValue, ContactValue {
  countrySlug: string | null;
  purpose: AssessmentInput["purpose"] | null;
  timing: AssessmentInput["timing"] | null;
  travelers: AssessmentInput["travelers"] | null;
}

const EMPTY_DRAFT: Draft = {
  countrySlug: null,
  purpose: null,
  employment: null,
  income: null,
  priorVisas: [],
  refusal: null,
  passport: null,
  timing: null,
  travelers: null,
  name: "",
  phone: "",
  email: "",
  kvkk: false,
};

interface StepError {
  message: string;
  field?: ContactField;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateStep(step: number, d: Draft): StepError | null {
  switch (step) {
    case 0:
      return d.countrySlug ? null : { message: "Devam etmek için bir ülke seçin." };
    case 1:
      return d.purpose ? null : { message: "Seyahat amacınızı seçin." };
    case 2:
      if (!d.employment) return { message: "Meslek durumunuzu seçin." };
      if (!d.income) return { message: "Aylık net gelir aralığınızı seçin." };
      if (d.priorVisas.length === 0) return { message: "Önceki vize durumunuzu işaretleyin; hiç almadıysanız “Hiç yok” seçin." };
      if (!d.refusal) return { message: "Daha önce ret alıp almadığınızı belirtin." };
      if (!d.passport) return { message: "Pasaport durumunuzu seçin." };
      return null;
    case 3:
      if (!d.timing) return { message: "Planlanan seyahat zamanını seçin." };
      if (!d.travelers) return { message: "Kaç kişi başvuracağını seçin." };
      return null;
    case 4:
      if (d.name.trim().length < 3) return { message: "Lütfen adınızı ve soyadınızı yazın.", field: "name" };
      if (d.phone.replace(/\D/g, "").length < 10) return { message: "Geçerli bir telefon numarası girin.", field: "phone" };
      if (!EMAIL_RE.test(d.email.trim())) return { message: "Geçerli bir e-posta adresi girin.", field: "email" };
      if (!d.kvkk) return { message: "Devam etmek için KVKK aydınlatma metnini onaylamanız gerekir.", field: "kvkk" };
      return null;
    default:
      return null;
  }
}

/** Taslak eksiksizse tip güvenli girdiye dönüştürür. */
function toInput(d: Draft): AssessmentInput | null {
  if (!d.countrySlug || !d.purpose || !d.employment || !d.income || !d.refusal || !d.passport || !d.timing || !d.travelers) {
    return null;
  }
  return {
    countrySlug: d.countrySlug,
    purpose: d.purpose,
    employment: d.employment,
    income: d.income,
    priorVisas: d.priorVisas,
    refusal: d.refusal,
    passport: d.passport,
    timing: d.timing,
    travelers: d.travelers,
    contact: { name: d.name.trim(), phone: d.phone.trim(), email: d.email.trim(), kvkk: d.kvkk },
  };
}

/* ───────────────────────── Kalıcılık ───────────────────────── */

interface StoredAssessment {
  v: number;
  savedAt: string;
  input: AssessmentInput;
  result: AssessmentResult;
  /** Lead sunucuya başarıyla iletildi mi? (geri yüklenen sonuçta durum satırı buna göre gösterilir) */
  submitted: boolean;
}

function readStored(countries: readonly WizardCountry[]): StoredAssessment | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const s = parsed as Partial<StoredAssessment>;
    if (
      s.v !== STORAGE_VERSION ||
      !s.result ||
      !s.input ||
      typeof s.savedAt !== "string" ||
      typeof s.submitted !== "boolean"
    ) {
      return null;
    }
    if (!countries.some((c) => c.slug === s.result?.country?.slug)) return null;
    return s as StoredAssessment;
  } catch {
    return null;
  }
}

/* Hydration bayrağı: sunucuda false, istemcide true (useSyncExternalStore). */
const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function writeStored(data: StoredAssessment) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* özel pencere / dolu depolama: sessizce geç */
  }
}

/* ───────────────────────── Bileşen ───────────────────────── */

export function AssessmentWizard({
  countries,
  services,
  whatsappNumber,
  responsePromise,
}: {
  countries: WizardCountry[];
  services: WizardService[];
  /** Yalnızca rakamlardan oluşan WhatsApp numarası (wa.me formatı) */
  whatsappNumber: string;
  /** Dönüş vaadi metni (ör. "Mesai saatlerinde 15 dakika içinde dönüş") */
  responsePromise: string;
}) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [error, setError] = useState<StepError | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [submission, setSubmission] = useState<SubmissionState>("idle");
  /* Önceki sonuç yalnızca istemcide, hydration tamamlandıktan sonra okunur. */
  const hydrated = useSyncExternalStore(subscribeNoop, getClientSnapshot, getServerSnapshot);
  const initialStored = useMemo(() => (hydrated ? readStored(countries) : null), [hydrated, countries]);
  const [storedOverride, setStored] = useState<StoredAssessment | null>(null);
  const stored = storedOverride ?? initialStored;

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mountedRef = useRef(false);

  /* Adım değişince: kart görünür alanın dışındaysa yukarı kaydır.
     Odak, yeni adım mount olup giriş animasyonu bitince verilir (focusHeading);
     AnimatePresence mode="wait" nedeniyle burada yeni başlık henüz DOM'da değildir. */
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 72) {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, result]);

  const focusHeading = () => headingRef.current?.focus({ preventScroll: true });

  const patch = (p: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...p }));
    setError(null);
  };

  const summaries = useMemo<(string | null)[]>(() => {
    const country = countries.find((c) => c.slug === draft.countrySlug);
    const employment = optionLabel(EMPLOYMENT_OPTIONS, draft.employment);
    const income = optionLabel(INCOME_OPTIONS, draft.income);
    const timing = optionLabel(TIMING_OPTIONS, draft.timing);
    const travelers = optionLabel(TRAVELERS_OPTIONS, draft.travelers);
    return [
      country ? country.name : null,
      optionLabel(PURPOSE_OPTIONS, draft.purpose),
      employment ? [employment, income].filter(Boolean).join(" · ") : null,
      timing ? [timing, travelers].filter(Boolean).join(" · ") : null,
      draft.name.trim() || null,
    ];
  }, [countries, draft]);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    setError(null);
  };

  const finish = () => {
    const input = toInput(draft);
    const country = countries.find((c) => c.slug === draft.countrySlug);
    if (!input || !country) {
      setError({ message: "Bazı adımlar eksik görünüyor; lütfen geri dönüp kontrol edin." });
      return;
    }

    /* 1) Sonucu istemcide hesapla ve hemen göster. */
    const computed = assess(input, country, services);
    setResult(computed);
    setSubmission("pending");

    /* 2) Kaydet (olay işleyicisi içinde olduğumuz için new Date() güvenli). */
    const savedAt = new Date().toISOString();
    const record: StoredAssessment = { v: STORAGE_VERSION, savedAt, input, result: computed, submitted: false };
    writeStored(record);
    setStored(record);

    const markSubmitted = (submitted: boolean) => {
      const updated: StoredAssessment = { ...record, submitted };
      writeStored(updated);
      setStored(updated);
      setSubmission(submitted ? "ok" : "error");
    };

    /* 3) Lead'i sunucuya ilet; hata olsa bile sonuç ekranda kalır. */
    const lead: AssessmentLead = {
      input,
      countryName: country.name,
      risk: computed.risk,
      score: computed.score,
      serviceSlug: computed.service?.slug ?? null,
      submittedAt: savedAt,
    };
    submitAssessment(lead)
      .then((r) => markSubmitted(r.ok))
      .catch(() => markSubmitted(false));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validateStep(step, draft);
    if (err) {
      setError(err);
      return;
    }
    if (step < STEPS.length - 1) {
      goTo(step + 1);
    } else {
      finish();
    }
  };

  const restart = () => {
    setResult(null);
    setSubmission("idle");
    setDraft(EMPTY_DRAFT);
    setDirection(-1);
    setStep(0);
    setError(null);
  };

  const restoreStored = () => {
    if (!stored) return;
    setResult(stored.result);
    /* Önceki oturumda iletim başarısız olduysa yanlış güvence vermeyelim. */
    setSubmission(stored.submitted ? "ok" : "error");
  };

  /* ───────── Sonuç görünümü ───────── */
  if (result) {
    return (
      <motion.div
        key="result"
        ref={cardRef}
        className="scroll-mt-28"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        onAnimationComplete={focusHeading}
      >
        <AssessmentResultView
          result={result}
          submission={submission}
          onRestart={restart}
          whatsappNumber={whatsappNumber}
          responsePromise={responsePromise}
          headingRef={headingRef}
        />
      </motion.div>
    );
  }

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Sol: adım rayı */}
      <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
        <MobileProgress steps={STEPS} current={step} />
        <div className="hidden lg:block">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold-3" aria-hidden />
            Beş adım · Dört dakika
          </span>
          <div className="mt-8">
            <StepRail steps={STEPS} current={step} summaries={summaries} onSelect={goTo} />
          </div>
        </div>

        {stored && (
          <div className="mt-6 flex items-start gap-3 border-t border-line pt-5 text-[0.875rem] text-muted lg:mt-12">
            <History className="mt-0.5 size-4 shrink-0 text-gold-3" strokeWidth={1.5} aria-hidden />
            <p>
              Daha önce bir değerlendirme yaptınız.{" "}
              <button type="button" onClick={restoreStored} className="link-underline font-medium text-ink">
                Önceki sonucunuza dönün
              </button>
            </p>
          </div>
        )}
      </aside>

      {/* Sağ: adım kartı */}
      <div ref={cardRef} className="min-w-0 scroll-mt-28 lg:col-span-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-[520px] flex-col rounded-xl border border-line bg-paper p-6 lg:p-10"
        >
          <div className="flex-1">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={STEP_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: EASE }}
                /* Yalnızca giriş animasyonu bitince (çıkan adımda değil) yeni başlığa odaklan. */
                onAnimationComplete={(definition) => {
                  if (definition === "center") focusHeading();
                }}
              >
                <header>
                  <span className="index-num tabular-nums">
                    {current.num} / {String(STEPS.length).padStart(2, "0")}
                  </span>
                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="text-display-sm mt-3 text-ink focus-visible:outline-none"
                  >
                    {current.question}
                  </h2>
                  <p className="mt-2.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">{current.hint}</p>
                </header>

                <div className="mt-8">
                  {step === 0 && (
                    <CountryStep
                      countries={countries}
                      value={draft.countrySlug}
                      onChange={(countrySlug) => patch({ countrySlug })}
                    />
                  )}
                  {step === 1 && <PurposeStep value={draft.purpose} onChange={(purpose) => patch({ purpose })} />}
                  {step === 2 && (
                    <ProfileStep
                      value={{
                        employment: draft.employment,
                        income: draft.income,
                        priorVisas: draft.priorVisas,
                        refusal: draft.refusal,
                        passport: draft.passport,
                      }}
                      onChange={patch}
                    />
                  )}
                  {step === 3 && (
                    <TimingStep timing={draft.timing} travelers={draft.travelers} onChange={patch} />
                  )}
                  {step === 4 && (
                    <ContactStep
                      value={{ name: draft.name, phone: draft.phone, email: draft.email, kvkk: draft.kvkk }}
                      onChange={patch}
                      invalidField={error?.field ?? null}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Alt çubuk */}
          <div className="mt-10 border-t border-line pt-6">
            <AnimatePresence initial={false}>
              {error && (
                <motion.p
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden text-[0.875rem] text-danger"
                >
                  <span className="block pb-4">{error.message}</span>
                </motion.p>
              )}
            </AnimatePresence>
            <div className="flex items-center justify-between gap-4">
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                className={cn("group/back -ml-3 px-3", step === 0 && "invisible")}
              >
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft
                    className="size-4 transition-transform duration-500 ease-out-expo group-hover/back:-translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  Geri
                </span>
              </Button>
              <Button type="submit" size="md" arrow={!isLast} className={cn(isLast && "px-8")}>
                {isLast ? (
                  <span className="inline-flex items-center gap-2">
                    Yol haritamı oluştur
                    <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                  </span>
                ) : (
                  "Devam"
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
