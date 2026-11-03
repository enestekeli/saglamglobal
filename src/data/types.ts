export type ServiceSlug =
  | "turistik-vize"
  | "ticari-vize"
  | "ogrenci-vizesi"
  | "yurt-disi-egitim"
  | "calisma-ve-oturum"
  | "aile-birlesimi"
  | "work-and-travel"
  | "vize-reddi-itiraz";

export interface Service {
  slug: ServiceSlug;
  name: string;
  short: string;
  /** Kısa, tek cümlelik vaat */
  promise: string;
  description: string;
  /** Lucide ikon adı (components/ui/icon.tsx üzerinden çözülür) */
  icon: "plane" | "briefcase" | "graduation-cap" | "book-open" | "building-2" | "users" | "sun" | "shield-check";
  highlights: string[];
  /** Süreç adımları */
  steps: { title: string; text: string }[];
  /** Kimler için uygun */
  audience: string[];
  /** Başlangıç ücreti (TL) — şeffaf fiyatlandırma */
  priceFrom: number;
  priceNote: string;
  /** Ortalama süre */
  duration: string;
  faqs: { q: string; a: string }[];
  relatedCountries: string[];
}

export type Region = "schengen" | "uk-ireland" | "north-america" | "oceania";

export interface VisaType {
  name: string;
  /** Örn. "15 takvim günü" */
  processing: string;
  /** Örn. "90 €" */
  fee: string;
  validity: string;
  note?: string;
}

export interface Country {
  slug: string;
  name: string;
  nameEn: string;
  /** ISO 3166-1 alpha-2 */
  code: string;
  region: Region;
  regionLabel: string;
  capital: string;
  flag: string;
  /** Kısa pazarlama cümlesi */
  tagline: string;
  intro: string;
  visaTypes: VisaType[];
  documents: string[];
  tips: string[];
  /** Ret sebepleri (şeffaf) */
  rejectionReasons: string[];
  education?: {
    languages: string[];
    popularPrograms: string[];
    tuitionRange: string;
    livingCost: string;
    workRights: string;
    postStudy: string;
  };
  /** Sıralama/öne çıkarma */
  popular: boolean;
  /** Bilgilerin son güncellenme tarihi (ISO) */
  updatedAt: string;
}

export interface Testimonial {
  name: string;
  role: string;
  country: string;
  quote: string;
  service: string;
  rating: 5;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  languages: string[];
  years: number;
  initials: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  /** Basit markdown benzeri bloklar */
  body: ArticleBlock[];
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface ProcessStep {
  num: string;
  title: string;
  text: string;
  duration: string;
}

export interface Faq {
  q: string;
  a: string;
  category: "genel" | "vize" | "egitim" | "ucret";
}
