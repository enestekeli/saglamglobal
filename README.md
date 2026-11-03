# Sağlam Global — Vize & Yurt Dışı Eğitim Danışmanlığı

Premium, editoryal-lüks bir vize/eğitim danışmanlığı sitesi. Next.js 16 (App Router), React 19, Tailwind v4, motion/react.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Yayına almadan önce değiştirilecekler
- `src/data/site.ts` — marka adı, telefon, WhatsApp, e-posta, adres, sosyal medya, **istatistikler** (onay oranı, başvuru sayısı) ve `url`.
- `src/data/content.ts` — ekip üyeleri, yorumlar, SSS, akreditasyonlar (şu an örnek içerik).
- `src/data/countries.ts` / `services.ts` — harç, süre ve fiyatlar; her ülkenin `updatedAt` tarihi.
- `src/lib/actions.ts` ve `src/lib/assessment-actions.ts` — form gönderimleri şu an `console.log` ile kaydedilir; e-posta (Resend/SMTP) ya da CRM entegrasyonu buraya eklenir.
- Yasal sayfalar (`/kvkk`, `/gizlilik`, `/cerez-politikasi`, `/sozlesme`) örnek şablondur; hukuk danışmanı gözden geçirmelidir.

## Tasarım
Bağlayıcı tasarım kuralları `DESIGN.md` içindedir (renk token'ları, tipografi, hareket, bileşenler).
