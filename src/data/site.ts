/**
 * Marka ve iletişim bilgileri — tek yerden yönetilir.
 * Gerçek değerlerle değiştirin: telefon, adres, sosyal medya.
 */
export const site = {
  name: "Sağlam Global",
  legalName: "Sağlam Global Vize & Eğitim Danışmanlığı",
  tagline: "Vize ve Yurt Dışı Eğitim Danışmanlığı",
  description:
    "Schengen'den Amerika'ya, dil okulundan yüksek lisansa; vize ve yurt dışı eğitim başvurunuzu baştan sona titizlikle ve şeffaflıkla yönetiyoruz. Ücretsiz ön değerlendirme ile başlayın.",
  url: "https://www.saglamglobal.com",
  phone: "+90 212 000 00 00",
  phoneHref: "tel:+902120000000",
  whatsapp: "+90 532 000 00 00",
  whatsappHref:
    "https://wa.me/905320000000?text=Merhaba%2C%20vize%20ba%C5%9Fvurusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  email: "info@saglamglobal.com",
  address: {
    line1: "Levent Mah. Büyükdere Cad. No: 00 Kat: 0",
    line2: "Şişli / İstanbul",
    mapsHref: "https://maps.google.com/?q=Levent+Istanbul",
  },
  hours: "Hafta içi 09:00 – 19:00 · Cumartesi 10:00 – 16:00",
  responsePromise: "Mesai saatlerinde 15 dakika içinde dönüş",
  social: {
    instagram: "https://instagram.com/saglamglobal",
    linkedin: "https://linkedin.com/company/saglamglobal",
    youtube: "https://youtube.com/@saglamglobal",
  },
  founded: 2011,
  /** Telif satırı için sabit yıl (prerender sırasında `new Date()` kullanılamaz). */
  copyrightYear: 2026,
  /**
   * Yayınlanan rakamlar — gerçek verilerle güncelleyin.
   * Onay oranı için "Metodoloji" notu /hakkimizda sayfasında açıklanır.
   */
  stats: {
    approvalRate: 97,
    applications: 12400,
    countries: 42,
    years: 15,
  },
} as const;

export const nav = [
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Ülkeler", href: "/ulkeler" },
  { label: "Yurt Dışı Eğitim", href: "/hizmetler/yurt-disi-egitim" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Rehber", href: "/rehber" },
  { label: "İletişim", href: "/iletisim" },
] as const;

export const primaryCta = {
  label: "Ücretsiz Ön Değerlendirme",
  short: "Ön Değerlendirme",
  href: "/on-degerlendirme",
} as const;
