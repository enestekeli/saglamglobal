# Sağlam Global — Tasarım Sözleşmesi

Bu belge, sitenin her sayfasında aynı "editoryal lüks" hissini korumak için bağlayıcıdır.
Referans his: özel bankacılık + butik hukuk bürosu + lüks seyahat dergisi. Asla "şablon site", asla "mor gradyan".

## Teknoloji
- Next.js 16 (App Router, `cacheComponents: true`), React 19, Tailwind v4, `motion/react` (v14), `lucide-react`.
- Sayfalar **Server Component**; yalnızca etkileşimli parçalar `"use client"`.
- Dinamik rotalarda `generateStaticParams` zorunlu (`src/data/*` içinden), `params` bir Promise'dir: `const { slug } = await params`.
- Sayfa props tipini açık yazın: `{ params: Promise<{ slug: string }> }` (global `PageProps` tipine güvenmeyin; tsc'de bulunmayabilir).
- `lucide-react` marka ikonu (Instagram vb.) içermez; sosyal ikonlar `@/components/brand/social-icons` içindedir.
- **Prerender kuralı:** Server Component içinde argümansız `new Date()`, `Math.random()`, `cookies()`/`headers()` kullanmayın — build kırılır. Yıl için `site.copyrightYear`; tarih biçimlendirme için sabit ISO string ile `formatDate(iso)` güvenlidir. Rastgelelik gerekiyorsa `"use client"` bileşende.
- Metadata: her sayfa `export const metadata` ya da `generateMetadata` ile başlık + açıklama verir (Türkçe).
- Dil: tüm metinler **Türkçe**, doğru karakterlerle (İ, ı, ş, ğ, ü, ö, ç). Yazım hatası kabul edilmez.

## Renk (globals.css → Tailwind sınıfları)
| Token | Sınıf | Kullanım |
|---|---|---|
| `--ink` #0b0f1a | `bg-ink`, `text-ink` | Koyu zeminler, başlıklar |
| `--ink-2/3` | `bg-ink-2`, `bg-ink-3` | Koyu zemin üstü kartlar |
| `--ivory` #f6f2eb | `bg-ivory`, `text-ivory` | Ana açık zemin, koyu zemin üstü metin |
| `--ivory-2/3` | `bg-ivory-2`, `bg-ivory-3` | Açık zemin üstü kartlar, ayırıcılar |
| `--paper` #fbf9f5 | `bg-paper` | Daha açık kart yüzeyi |
| `--gold` #c8a464 | `bg-gold`, `text-gold` | Birincil vurgu, CTA |
| `--gold-2` | `text-gold-2` | Koyu zemin üstü altın metin/ikon |
| `--gold-3` | `text-gold-3` | Açık zemin üstü altın metin (kontrast için) |
| `--muted` | `text-muted` | Açık zemin üstü ikincil metin |
| `--line` / `--line-strong` | `border-line`, `border-line-strong` | Açık zemin çizgileri |
| `--line-inverse(-strong)` | `border-line-inverse` | Koyu zemin çizgileri |

Kural: **Altın asla büyük yüzey olmaz** — çizgi, nokta, italik vurgu kelimesi, tek CTA düğmesi. Her ekranda en fazla bir altın düğme.

## Tipografi
- Display: **Fraunces** (`font-display`), gövde: **Hanken Grotesk** (`font-sans`). Başka font yok.
- Hazır ölçekler: `text-display-xl` (hero), `text-display-lg` (bölüm başlığı), `text-display-md`, `text-display-sm`.
- Başlık içinde bir kelimeyi `<span className="accent-italic">` ile italik-altın vurgula (sayfada 1–2 kez, fazlası ucuzlaştırır).
- Eyebrow (küçük büyük-harfli etiket): `eyebrow` (açık zemin) / `eyebrow-inverse` (koyu zemin), önüne `<span className="h-px w-6 bg-gold-3" />` çizgisi. `SectionHeading` bileşeni bunu zaten yapar.
- Numaralandırma: `index-num` sınıfı ("01", "02"…). Listeler ve adımlar numaralıdır.
- Gövde metni 0.9375–1.0625rem, `leading-relaxed`, `text-muted` (açık) / `text-ivory/70` (koyu). Satır uzunluğu ≤ 60ch.

## Yüzeyler ve ritim
- Her sayfa **koyu** başlar (`PageHero` ya da ana sayfa `Hero`), çünkü header şeffaftır. Sonra fildişi bölümler; sayfa koyu footer ile kapanır.
- Bölüm dikey boşluğu: `py-24 lg:py-32`. Konteyner: `container-x`.
- Yüzey sınıfları: `surface-ink` (vignette'li koyu), `surface-paper` (sıcak açık), `grain` (film dokusu; `relative` kapsayıcıya ekleyin).
- Ayırıcılar: `hairline` (altın), `hairline-ink` (ince koyu). Kartlar çoğunlukla **çizgi ile** ayrılır, gölge ile değil. Gölge yalnızca "yüzen" ögelerde (`shadow-soft`, `shadow-lift`).
- Köşeler: kartlar `rounded-lg` (20px) / `rounded-xl` (28px); düğmeler ve çipler `rounded-full`.
- Asimetri tercih edilir: 12 kolon ızgarada 5/7, 4/8 bölünmeler; başlık solda, içerik sağda kayık; büyük negatif boşluk.

## Hareket
- Sayfa yüklemesi: CSS `animate-fade-up` + `delay-1…8` (hero'da).
- Scroll ile: `Reveal`, `RevealGroup`/`RevealItem` (`@/components/ui/reveal`).
- Hover: 500ms `ease-out-expo`, küçük yükselme (`-translate-y-0.5`), ok ikonunun çaprazlamasına kayması, `link-underline`.
- Süreklilik: `Marquee`, `animate-float`, `animate-spin-slow`. Her bölümde en fazla bir "sürekli" hareket.
- `prefers-reduced-motion` globals.css'te ele alınır; ek önlem gerekmez.

## Hazır bileşenler (yeniden yazma)
- `Button` (`@/components/ui/button`): `variant` = gold | ink | ivory | outline | outline-inverse | ghost | ghost-inverse; `size` = sm | md | lg; `arrow`. `href` verilirse Link olur.
- `SectionHeading` (`eyebrow`, `title`, `description`, `align`, `inverse`, `size`).
- `Accordion` (`items: {q,a}[]`, `inverse`).
- `Marquee`, `Reveal`, `RevealGroup`, `RevealItem`, `ServiceIcon` (`name` = Service["icon"]).
- `PageHero` (`@/components/layout/page-hero`): `eyebrow`, `title`, `description`, `crumbs`, `aside`, `compact`.
- `MeridianGlobe`, `Logo`, `LogoMark` (`@/components/brand/*`).
- Yardımcılar: `cn`, `formatTRY`, `formatNumber`, `formatDate` (`@/lib/utils`).

## Veri (tek kaynak)
- `src/data/site.ts` — marka, iletişim, nav, `primaryCta`, `stats`.
- `src/data/services.ts` — 8 hizmet (`getService`).
- `src/data/countries.ts` — 16 ülke (`getCountry`, `popularCountries`, `regions`).
- `src/data/content.ts` — `processSteps`, `testimonials`, `team`, `faqs`, `partners`.
- `src/data/articles.ts` — rehber yazıları (`getArticle`).
- Veri dosyalarına yeni alan eklemek yasak değil ama **şema değişikliği yapmayın**; eksik veriyi bileşen içinde türetin.

## Görsel politikası
- Stok fotoğraf yok. Atmosfer tipografi, çizgi, grain, küre motifi ve altın hairline ile kurulur.
- Bayraklar emoji olarak (`country.flag`) kullanılabilir; büyük boyutta değil, çip/etiket boyutunda.
- Ekip üyeleri için fotoğraf yerine baş harfli (`initials`) altın çerçeveli daire.

## Erişilebilirlik ve kalite
- Her etkileşimli ögede görünür `focus-visible` (global). Düğme değil link, link değil düğme karıştırılmaz.
- Başlık hiyerarşisi: sayfada tek `h1`, bölümler `h2`, kartlar `h3`.
- Kontrast: açık zemin üstünde altın metin için daima `text-gold-3`.
- Mobil öncelikli: 375px'te taşma yok, yatay kaydırma yok; `container-x` dışına çıkan tek şey `Marquee` ve tam-genişlik yüzeylerdir.
- `next build` ve `npx tsc --noEmit` hatasız geçmelidir; `any` kullanılmaz.
