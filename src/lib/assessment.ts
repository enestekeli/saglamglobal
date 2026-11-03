import type { Country, Region, Service } from "@/data/types";
import { formatTRY } from "@/lib/utils";

/**
 * Ön değerlendirme motoru — saf (pure) fonksiyonlar ve tipler.
 * Hem sunucuda (sayfa, server action) hem istemcide (sihirbaz) kullanılır;
 * bu yüzden burada React, DOM ya da tarih/rastgelelik yoktur.
 */

/* ───────────────────────── Seçenek tipleri ───────────────────────── */

export type Purpose = "turistik" | "ticari" | "egitim" | "calisma" | "aile" | "wat";
export type Employment = "calisan" | "sirket" | "ogrenci" | "emekli" | "calismiyor";
export type Income = "lt30" | "30-60" | "60-120" | "gt120";
export type PriorVisa = "schengen" | "uk" | "us-ca" | "none";
export type Refusal = "none" | "recent" | "old";
export type Passport = "valid" | "expiring" | "none";
export type Timing = "1m" | "1-3m" | "3-6m" | "6m+";
export type Travelers = "1" | "2" | "family";
export type RiskLevel = "low" | "medium" | "high";

export interface Option<T extends string> {
  value: T;
  label: string;
  /** Tek satırlık açıklama (kart tipi seçeneklerde) */
  hint?: string;
}

export const PURPOSE_OPTIONS: readonly Option<Purpose>[] = [
  { value: "turistik", label: "Turistik / Ziyaret", hint: "Tatil, aile ve arkadaş ziyareti, etkinlik ve konser" },
  { value: "ticari", label: "Ticari / Fuar", hint: "Fuar, toplantı, müşteri ve tedarikçi ziyareti" },
  { value: "egitim", label: "Eğitim", hint: "Dil okulu, lisans, yüksek lisans ve doktora" },
  { value: "calisma", label: "Çalışma / Oturum", hint: "İş teklifi, Mavi Kart, dijital göçebe, yatırımcı" },
  { value: "aile", label: "Aile birleşimi", hint: "Eş, çocuk ve ebeveyn vizeleri" },
  { value: "wat", label: "Work & Travel / Au Pair", hint: "Yaz programları, staj ve kültürel değişim" },
];

export const EMPLOYMENT_OPTIONS: readonly Option<Employment>[] = [
  { value: "calisan", label: "Çalışan (SGK'lı)" },
  { value: "sirket", label: "Şirket sahibi / serbest" },
  { value: "ogrenci", label: "Öğrenci" },
  { value: "emekli", label: "Emekli" },
  { value: "calismiyor", label: "Çalışmıyor" },
];

export const INCOME_OPTIONS: readonly Option<Income>[] = [
  { value: "lt30", label: "30.000 ₺ altı" },
  { value: "30-60", label: "30 – 60 bin ₺" },
  { value: "60-120", label: "60 – 120 bin ₺" },
  { value: "gt120", label: "120 bin ₺ üzeri" },
];

export const PRIOR_VISA_OPTIONS: readonly Option<PriorVisa>[] = [
  { value: "schengen", label: "Schengen" },
  { value: "uk", label: "İngiltere" },
  { value: "us-ca", label: "ABD / Kanada" },
  { value: "none", label: "Hiç yok" },
];

export const REFUSAL_OPTIONS: readonly Option<Refusal>[] = [
  { value: "none", label: "Hayır" },
  { value: "recent", label: "Evet (son 2 yılda)" },
  { value: "old", label: "Evet (daha eski)" },
];

export const PASSPORT_OPTIONS: readonly Option<Passport>[] = [
  { value: "valid", label: "Geçerli (6+ ay)" },
  { value: "expiring", label: "Süresi yakında doluyor" },
  { value: "none", label: "Pasaportum yok" },
];

export const TIMING_OPTIONS: readonly Option<Timing>[] = [
  { value: "1m", label: "1 ay içinde" },
  { value: "1-3m", label: "1 – 3 ay" },
  { value: "3-6m", label: "3 – 6 ay" },
  { value: "6m+", label: "6 ay+ / henüz belirsiz" },
];

export const TRAVELERS_OPTIONS: readonly Option<Travelers>[] = [
  { value: "1", label: "1 kişi" },
  { value: "2", label: "2 kişi" },
  { value: "family", label: "Aile (3+)" },
];

export const RISK_LABELS: Record<RiskLevel, string> = {
  low: "Düşük",
  medium: "Orta",
  high: "Yüksek",
};

export function optionLabel<T extends string>(options: readonly Option<T>[], value: T | null | undefined) {
  if (!value) return null;
  return options.find((o) => o.value === value)?.label ?? null;
}

/* ───────────────────────── Veri tipleri (daraltılmış) ───────────────────────── */

export interface WizardVisaType {
  name: string;
  processing: string;
  fee: string;
}

/** Sunucudan istemciye geçen, serileştirilebilir ülke özeti. */
export interface WizardCountry {
  slug: string;
  name: string;
  flag: string;
  region: Region;
  regionLabel: string;
  visaTypes: WizardVisaType[];
  documents: string[];
}

/** Sunucudan istemciye geçen hizmet özeti. */
export interface WizardService {
  slug: string;
  name: string;
  priceFrom: number;
  duration: string;
}

/** Tam ülke kaydını, istemciye geçen serileştirilebilir özete indirger. */
export function toWizardCountry(c: Country): WizardCountry {
  return {
    slug: c.slug,
    name: c.name,
    flag: c.flag,
    region: c.region,
    regionLabel: c.regionLabel,
    visaTypes: c.visaTypes.map((v) => ({ name: v.name, processing: v.processing, fee: v.fee })),
    documents: c.documents,
  };
}

/** Tam hizmet kaydını, istemciye geçen özete indirger. */
export function toWizardService(s: Service): WizardService {
  return { slug: s.slug, name: s.name, priceFrom: s.priceFrom, duration: s.duration };
}

/* ───────────────────────── Girdi / çıktı ───────────────────────── */

export interface AssessmentContact {
  name: string;
  phone: string;
  email: string;
  kvkk: boolean;
}

export interface AssessmentInput {
  countrySlug: string;
  purpose: Purpose;
  employment: Employment;
  income: Income;
  priorVisas: PriorVisa[];
  refusal: Refusal;
  passport: Passport;
  timing: Timing;
  travelers: Travelers;
  contact: AssessmentContact;
}

export interface CostLine {
  label: string;
  value: string;
  note?: string;
}

export interface AssessmentResult {
  country: { slug: string; name: string; flag: string };
  purpose: Purpose;
  purposeLabel: string;
  timing: Timing;
  timingLabel: string;
  travelersLabel: string;
  score: number;
  risk: RiskLevel;
  riskLabel: string;
  riskSummary: string;
  /** "Neden böyle düşünüyoruz" maddeleri (3–5) */
  reasons: string[];
  service: WizardService | null;
  extraServices: { service: WizardService; note: string }[];
  visaType: WizardVisaType | null;
  duration: { preparation: string; processing: string; processingNote?: string };
  cost: CostLine[];
  /** İlk 8 belge */
  documents: string[];
  documentsTotal: number;
}

/** Server action'a giden lead paketi. */
export interface AssessmentLead {
  input: AssessmentInput;
  countryName: string;
  risk: RiskLevel;
  score: number;
  serviceSlug: string | null;
  submittedAt: string;
}

/* ───────────────────────── Eşlemeler ───────────────────────── */

const PURPOSE_SERVICE: Record<Purpose, string> = {
  turistik: "turistik-vize",
  ticari: "ticari-vize",
  egitim: "yurt-disi-egitim",
  calisma: "calisma-ve-oturum",
  aile: "aile-birlesimi",
  wat: "work-and-travel",
};

/** Amaca göre ülkenin vize türleri içinden en uygun olanı bulmak için anahtar kelimeler. */
const VISA_KEYWORDS: Record<Purpose, RegExp> = {
  turistik: /turistik|ziyaret|visitor|b1\/b2|schengen|kısa süreli/i,
  ticari: /ticari|b1\/b2|ziyaret|schengen|kısa süreli/i,
  egitim: /öğrenci|student|dil okulu|dil programı|f-1|study/i,
  calisma:
    /çalış|worker|mavi kart|fırsat|göçebe|göçmen|hsm|skilled|talent|express|d7|d8|employment|kırmızı|yatırımcı|golden|seçmeli|elective|graduate|485/i,
  aile: /aile/i,
  wat: /j-1|work & travel|au pair/i,
};

const RISK_SUMMARY: Record<RiskLevel, string> = {
  low: "Profiliniz konsolosluk beklentileriyle büyük ölçüde örtüşüyor. Doğru belge setiyle onay olasılığı yüksek.",
  medium: "Dosyanızda güçlendirilmesi gereken birkaç nokta var. Doğru strateji ve eksiksiz evrakla onay olasılığı yüksek.",
  high: "Başvuru öncesi hazırlık kritik. Acele etmeden, aşağıdaki gerekçeleri tek tek gidererek ilerlemeliyiz.",
};

function pickVisaType(country: WizardCountry, purpose: Purpose): WizardVisaType | null {
  const re = VISA_KEYWORDS[purpose];
  return country.visaTypes.find((v) => re.test(v.name)) ?? null;
}

function riskLevel(score: number): RiskLevel {
  if (score <= 2) return "low";
  if (score <= 5) return "medium";
  return "high";
}

/* ───────────────────────── Değerlendirme ───────────────────────── */

/**
 * Puanlama: 0'dan başlar; her risk etkeni puan ekler ve bir gerekçe cümlesi üretir.
 * 0–2 düşük, 3–5 orta, 6+ yüksek.
 */
export function assess(
  input: AssessmentInput,
  country: WizardCountry,
  services: readonly WizardService[],
): AssessmentResult {
  let score = 0;
  const risks: string[] = [];
  const notes: string[] = [];
  const strengths: string[] = [];

  const strictCountry = country.region === "north-america" || country.slug === "ingiltere";
  const hasRefusal = input.refusal !== "none";

  /* Ret geçmişi */
  if (input.refusal === "recent") {
    score += 3;
    risks.push(
      "Son 2 yılda ret: itiraz ya da yeniden başvuru stratejisi gerekir; ret gerekçesi giderilmeden aynı dosya yeniden sunulmamalı.",
    );
  } else if (input.refusal === "old") {
    score += 1;
    risks.push(
      "Geçmişte alınmış ret: konsolosluk kayıtlarında görünür; o günden bu yana profilinizdeki olumlu değişimi dosyada açıkça gösteririz.",
    );
  } else {
    strengths.push("Ret geçmişinizin olmaması, dosyanızın temiz bir sayfadan değerlendirilmesini sağlar.");
  }

  /* Seyahat geçmişi */
  const noVisa = input.priorVisas.length === 0 || input.priorVisas.includes("none");
  if (noVisa) {
    score += strictCountry ? 3 : 2;
    risks.push(
      strictCountry
        ? `Seyahat geçmişi yok: ${country.name} konsolosluğu ilk kez başvuranlarda ülkeye bağlılık kanıtını daha sıkı inceler; iş, aile ve mülk belgeleri öne çıkarılmalı.`
        : "Seyahat geçmişi yok: ilk başvuruda seyahat planı, konaklama ve mali kanıt birbiriyle tam tutarlı olmalı; ilk vizede kısa süreli tek giriş beklenebilir.",
    );
  } else {
    const labels = input.priorVisas
      .filter((v) => v !== "none")
      .map((v) => optionLabel(PRIOR_VISA_OPTIONS, v))
      .filter((l): l is string => Boolean(l));
    strengths.push(
      `Önceki vizeleriniz (${labels.join(", ")}) güvenilir bir seyahat geçmişi oluşturur; uzun süreli çoklu giriş talep edebiliriz.`,
    );
  }

  /* Gelir */
  if (input.income === "lt30") {
    score += 2;
    risks.push(
      "Gelir seviyesi: seyahat bütçesinin gelirle orantılı görünmesi için sponsor desteği ya da birikim kanıtı planlanmalı.",
    );
  } else if (input.income === "30-60") {
    score += 1;
    risks.push(
      "Gelir seviyesi orta: son 3 ayda düzenli banka hareketi ve seyahat bütçesini karşılayan bakiye ile dosya güçlendirilmeli.",
    );
  } else {
    strengths.push("Gelir düzeyiniz, seyahat bütçesini rahatça karşıladığınızı gösterir; mali kanıt tarafı güçlü.");
  }

  /* Meslek durumu */
  switch (input.employment) {
    case "calismiyor":
      score += 3;
      risks.push(
        "Çalışma durumu: ülkeye bağlılığı gösteren alternatif kanıtlar (mülk, aile bağı, sponsor taahhüdü) dosyanın merkezine alınmalı.",
      );
      break;
    case "ogrenci":
      if (input.purpose !== "egitim") {
        score += 1;
        risks.push(
          "Öğrenci statüsü: okul yazısı ve sponsor belgesiyle seyahatin eğitimi aksatmayacağı ve dönüş niyeti gösterilmeli.",
        );
      } else {
        strengths.push(
          "Öğrenci profiliniz eğitim amacıyla tutarlı; kabul belgesi ve mali plan dosyanın omurgasını oluşturacak.",
        );
      }
      break;
    case "calisan":
      strengths.push("SGK'lı çalışma, ülkeye bağlılığın en güçlü kanıtlarından biridir; işveren yazısı ve bordrolar yeterli olur.");
      break;
    case "sirket":
      strengths.push("Şirket sahipliği; ticari sicil, vergi levhası ve faaliyet belgeleriyle güçlü bir bağlılık kanıtı sunar.");
      break;
    case "emekli":
      strengths.push("Emekli maaşı düzenli gelir olarak kabul edilir ve dönüş niyetini destekler.");
      break;
  }

  /* Pasaport */
  if (input.passport === "none") {
    score += 1;
    risks.push("Pasaport: başvurudan önce pasaport çıkarılmalı; bu adımı takvimin başına ekliyoruz.");
  } else if (input.passport === "expiring") {
    notes.push(
      "Pasaport süresi: çoğu konsolosluk dönüş tarihinden sonra en az 6 ay geçerlilik ister; yenileme önce planlanmalı.",
    );
  }

  /* Zamanlama */
  if (input.timing === "1m") {
    score += 1;
    risks.push(
      "Süre riski: 1 ay içinde seyahat için randevu ve belge hazırlığı sıkışık; öncelikli randevu seçenekleri değerlendirilmeli.",
    );
  } else if (input.timing === "1-3m") {
    strengths.push("Zamanlama uygun: belge hazırlığı ve randevu için yeterli süre var.");
  } else {
    strengths.push("Zamanlama rahat: randevu takvimini ve belge toplamayı acele etmeden planlayabiliriz.");
  }

  /* Aile */
  if (input.travelers === "family") {
    notes.push("Aile başvurusu: çocuklar için muvafakatname ve okul yazısı gibi ek belgeler listeye eklenir.");
  }

  const risk = riskLevel(score);

  /* Gerekçeler: önce riskler ve notlar, sonra güçlü yönlerle 3–5 maddeye tamamla. */
  const reasons = [...risks, ...notes];
  for (const s of strengths) {
    if (reasons.length >= 5) break;
    reasons.push(s);
  }
  const limitedReasons = reasons.slice(0, 5);

  /* Hizmet önerisi */
  const findService = (slug: string) => services.find((s) => s.slug === slug) ?? null;
  const service = findService(PURPOSE_SERVICE[input.purpose]);
  const extraServices: AssessmentResult["extraServices"] = [];
  if (input.purpose === "egitim") {
    const student = findService("ogrenci-vizesi");
    if (student) {
      extraServices.push({
        service: student,
        note: "Okul kaydınız Sağlam Global üzerinden yapılırsa öğrenci vizesi danışmanlığı ücretsizdir.",
      });
    }
  }
  if (hasRefusal) {
    const appeal = findService("vize-reddi-itiraz");
    if (appeal) {
      extraServices.push({
        service: appeal,
        note: "Ret analizi görüşmesi ücretsizdir; itiraz mı, yeniden başvuru mu birlikte karar veririz.",
      });
    }
  }

  /* Vize türü, süre ve maliyet */
  const visaType = pickVisaType(country, input.purpose);
  const processing = visaType?.processing ?? service?.duration ?? "Ülkeye ve programa göre değişir";
  const processingNote = visaType ? visaType.name : service ? "Hizmet ortalaması; vize türü görüşmede netleşir" : undefined;

  const cost: CostLine[] = [
    {
      label: "Danışmanlık ücreti",
      value: service ? (service.priceFrom === 0 ? "Ücretsiz" : `${formatTRY(service.priceFrom)}'den başlayan`) : "Görüşmede belirlenir",
      note: service
        ? service.priceFrom === 0
          ? "Partner okul yerleştirmelerinde ücret alınmaz"
          : "Kesin teklif, dosya kapsamına göre yazılı verilir"
        : undefined,
    },
    {
      label: "Konsolosluk harcı",
      value: visaType?.fee ?? "Konsolosluğa göre değişir",
      note: input.travelers === "1" ? "Konsolosluğa doğrudan ödenir" : "Kişi başı uygulanır; konsolosluğa doğrudan ödenir",
    },
  ];
  if (hasRefusal) {
    cost.push({ label: "Ret analizi görüşmesi", value: "Ücretsiz" });
  }

  return {
    country: { slug: country.slug, name: country.name, flag: country.flag },
    purpose: input.purpose,
    purposeLabel: optionLabel(PURPOSE_OPTIONS, input.purpose) ?? input.purpose,
    timing: input.timing,
    timingLabel: optionLabel(TIMING_OPTIONS, input.timing) ?? input.timing,
    travelersLabel: optionLabel(TRAVELERS_OPTIONS, input.travelers) ?? input.travelers,
    score,
    risk,
    riskLabel: RISK_LABELS[risk],
    riskSummary: RISK_SUMMARY[risk],
    reasons: limitedReasons,
    service,
    extraServices,
    visaType,
    duration: { preparation: "1 – 2 hafta", processing, processingNote },
    cost,
    documents: country.documents.slice(0, 8),
    documentsTotal: country.documents.length,
  };
}
