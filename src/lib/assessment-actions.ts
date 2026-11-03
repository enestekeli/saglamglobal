"use server";

import { getCountry } from "@/data/countries";
import { services } from "@/data/services";
import {
  assess,
  toWizardCountry,
  toWizardService,
  EMPLOYMENT_OPTIONS,
  INCOME_OPTIONS,
  PASSPORT_OPTIONS,
  PRIOR_VISA_OPTIONS,
  PURPOSE_OPTIONS,
  REFUSAL_OPTIONS,
  TIMING_OPTIONS,
  TRAVELERS_OPTIONS,
  type AssessmentInput,
  type AssessmentLead,
  type Option,
} from "@/lib/assessment";

/** Değer, seçenek listesindeki geçerli bir value mı? (tip daraltır) */
function isOption<T extends string>(options: readonly Option<T>[], value: unknown): value is T {
  return typeof value === "string" && options.some((o) => o.value === value);
}

/** İstemciden gelen ham girdiyi doğrular; geçerliyse tip güvenli girdiyi döndürür. */
function validateInput(raw: unknown): AssessmentInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const contact = r.contact;
  if (!contact || typeof contact !== "object") return null;
  const c = contact as Record<string, unknown>;

  if (typeof r.countrySlug !== "string") return null;
  if (!isOption(PURPOSE_OPTIONS, r.purpose)) return null;
  if (!isOption(EMPLOYMENT_OPTIONS, r.employment)) return null;
  if (!isOption(INCOME_OPTIONS, r.income)) return null;
  if (!isOption(REFUSAL_OPTIONS, r.refusal)) return null;
  if (!isOption(PASSPORT_OPTIONS, r.passport)) return null;
  if (!isOption(TIMING_OPTIONS, r.timing)) return null;
  if (!isOption(TRAVELERS_OPTIONS, r.travelers)) return null;
  if (!Array.isArray(r.priorVisas)) return null;
  const priorVisas = r.priorVisas.filter((v) => isOption(PRIOR_VISA_OPTIONS, v));
  if (priorVisas.length !== r.priorVisas.length) return null;

  const name = typeof c.name === "string" ? c.name.trim() : "";
  const phone = typeof c.phone === "string" ? c.phone.trim() : "";
  const email = typeof c.email === "string" ? c.email.trim() : "";
  if (name.length < 3 || phone.replace(/\D/g, "").length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return null;
  }
  if (c.kvkk !== true) return null;

  return {
    countrySlug: r.countrySlug,
    purpose: r.purpose,
    employment: r.employment,
    income: r.income,
    priorVisas,
    refusal: r.refusal,
    passport: r.passport,
    timing: r.timing,
    travelers: r.travelers,
    contact: { name, phone, email, kvkk: true },
  };
}

/**
 * Ön değerlendirme lead'ini alır. Girdi sunucuda doğrulanır; risk, puan ve
 * hizmet önerisi istemciden alınmaz, aynı motorla sunucuda yeniden türetilir.
 * Şimdilik yalnızca sunucu günlüğüne yazar; CRM / e-posta entegrasyonu buraya
 * eklenir. İstemci, bu çağrı başarısız olsa bile sonucu gösterir.
 */
export async function submitAssessment(lead: AssessmentLead): Promise<{ ok: boolean }> {
  if (!lead || typeof lead !== "object") return { ok: false };

  const input = validateInput(lead.input);
  if (!input) return { ok: false };

  const country = getCountry(input.countrySlug);
  if (!country) return { ok: false };

  const submittedAt = typeof lead.submittedAt === "string" && !Number.isNaN(Date.parse(lead.submittedAt))
    ? lead.submittedAt
    : null;
  if (!submittedAt) return { ok: false };

  const result = assess(input, toWizardCountry(country), services.map(toWizardService));

  console.log(
    "[saglamglobal] Yeni ön değerlendirme talebi",
    JSON.stringify(
      {
        submittedAt,
        country: country.name,
        countrySlug: country.slug,
        purpose: input.purpose,
        risk: result.risk,
        score: result.score,
        serviceSlug: result.service?.slug ?? null,
        timing: input.timing,
        travelers: input.travelers,
        profile: {
          employment: input.employment,
          income: input.income,
          priorVisas: input.priorVisas,
          refusal: input.refusal,
          passport: input.passport,
        },
        contact: input.contact,
      },
      null,
      2,
    ),
  );

  return { ok: true };
}
