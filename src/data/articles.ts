import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "schengen-vizesi-2026-rehberi",
    title: "2026 Schengen Vizesi Rehberi: Harç, Evrak, Süre",
    excerpt:
      "Schengen başvurusunda neyin, neden istendiğini anlamak ret riskini yarıya indirir. Güncel harçlar, süreler ve en sık yapılan hatalar.",
    category: "Vize Rehberi",
    readingMinutes: 7,
    publishedAt: "2026-01-12",
    updatedAt: "2026-09-20",
    body: [
      { type: "p", text: "Schengen bölgesi 29 Avrupa ülkesini kapsar ve tek bir vizeyle 180 günlük dönemde 90 güne kadar dolaşım hakkı verir. Başvuru, en uzun süre kalacağınız ülkenin konsolosluğuna yapılır; süreler eşitse ilk giriş yaptığınız ülke esas alınır." },
      { type: "h2", text: "Güncel harçlar" },
      { type: "ul", items: ["Yetişkin: 90 €", "6–12 yaş: 45 €", "6 yaş altı: ücretsiz", "Aracı kurum hizmet bedeli: ülkeye göre 25 – 45 €"] },
      { type: "h2", text: "Süreler" },
      { type: "p", text: "Yasal işlem süresi 15 takvim günüdür; yoğun dönemde 45 güne kadar uzayabilir. Randevu bekleme süresi ise konsolosluğa göre 1 – 8 hafta arasında değişir. Yaz seyahati için Mart ayında başlamak güvenli bir takvimdir." },
      { type: "h2", text: "En sık yapılan beş hata" },
      { type: "ul", items: ["Konaklama rezervasyonunun tüm günleri kapsamaması", "Banka dökümüne başvurudan hemen önce büyük bir yatış yapılması", "Seyahat sigortasının Schengen genelinde geçerli olmaması", "Formdaki seyahat tarihleriyle rezervasyonların uyuşmaması", "Davetiye ile otel rezervasyonunun aynı anda sunulup amacın belirsizleşmesi"] },
      { type: "callout", title: "Sağlam Global notu", text: "Konsolosluklar 'tutarlı hikâye' arar. Her belge, aynı seyahati, aynı tarihleri ve aynı bütçeyi anlatmalıdır." },
    ],
  },
  {
    slug: "vize-reddi-sonrasi-ne-yapmali",
    title: "Vize Reddi Sonrası Ne Yapmalı? Gerekçe Kodları ve Yollar",
    excerpt:
      "Ret mektubundaki kutucuklar bir sondan çok bir teşhistir. Hangi kod ne anlama gelir, itiraz mı yeniden başvuru mu, nasıl karar verilir?",
    category: "Vize Reddi",
    readingMinutes: 6,
    publishedAt: "2026-02-03",
    updatedAt: "2026-08-15",
    body: [
      { type: "p", text: "Schengen ret mektupları standart bir formdur ve 1'den 17'ye numaralı gerekçeler içerir. En sık işaretlenen iki gerekçe, 'seyahat amacı ve koşullarının yeterince kanıtlanamaması' (2) ve 'ülkeyi terk etme niyetinin belirlenememesi' (10)'dur." },
      { type: "h2", text: "İtiraz mı, yeniden başvuru mu?" },
      { type: "p", text: "İtiraz (remonstration), kararın hatalı olduğunu düşündüğünüzde ve dosyanız aslında güçlüyse mantıklıdır; genellikle 1 ay içinde yapılır ve ek belge sunulabilir. Dosyada gerçekten eksik varsa, eksiği kapatıp yeniden başvurmak daha hızlı ve güvenli sonuç verir." },
      { type: "h2", text: "Yeniden başvuruda nelere dikkat edilmeli?" },
      { type: "ul", items: ["Önceki başvuru beyan edilmeli, gizlenmemeli", "Ret gerekçesine doğrudan cevap veren yeni belgeler eklenmeli", "Aynı dosya aynı hâliyle sunulmamalı", "Gerekirse kısa bir açıklama mektubu eklenmeli"] },
      { type: "callout", title: "Ücretsiz ret analizi", text: "Ret mektubunuzu ve dosyanızı 30 dakikada değerlendirir, en yüksek olasılıklı yolu öneririz. Bu görüşme ücretsizdir." },
    ],
  },
  {
    slug: "ingiltere-ogrenci-vizesi-adim-adim",
    title: "İngiltere Öğrenci Vizesi: CAS'tan Londra'ya Adım Adım",
    excerpt:
      "Okul kabulü, CAS, 28 gün kuralı, sağlık ek ücreti ve biyometri. İngiltere öğrenci vizesinin tüm aşamaları tek rehberde.",
    category: "Yurt Dışı Eğitim",
    readingMinutes: 8,
    publishedAt: "2026-03-10",
    updatedAt: "2026-09-02",
    body: [
      { type: "p", text: "İngiltere Student vizesi, Türk öğrencilerin en çok tercih ettiği uzun süreli vize türüdür. Süreç dört ana belgeye dayanır: okulun verdiği CAS, mali kanıt, dil yeterliliği ve sağlık ek ücreti (IHS) ödemesi." },
      { type: "h2", text: "28 gün kuralı" },
      { type: "p", text: "Mali kanıt olarak gösterdiğiniz tutar, başvuru tarihinden önceki 28 gün boyunca kesintisiz olarak hesapta bulunmalıdır. Tek bir gün bile eşiğin altına düşmek ret sebebidir." },
      { type: "h2", text: "Ne kadar para gösterilmeli?" },
      { type: "ul", items: ["Okul ücretinin ödenmemiş kısmı", "+ Londra içi aylık 1.483 £ × 9 ay", "+ Londra dışı aylık 1.136 £ × 9 ay"] },
      { type: "h2", text: "Zaman çizelgesi" },
      { type: "ul", items: ["Program başlangıcından 6 ay önce: okul başvurusu", "4 ay önce: kabul ve CAS", "3 ay önce: mali kanıt dönemi başlar", "2 ay önce: online başvuru, IHS, biyometri", "3 hafta sonra: karar"] },
    ],
  },
  {
    slug: "abd-vize-mulakati-nasil-gecer",
    title: "ABD Vize Mülakatı: Konsolosun 3 Dakikada Aradığı Şey",
    excerpt:
      "DS-160'tan mülakat masasına, 214(b) reddinden yeniden başvuruya. ABD vizesinde evrak değil, hikâye kazanır.",
    category: "Vize Rehberi",
    readingMinutes: 5,
    publishedAt: "2026-04-22",
    updatedAt: "2026-09-28",
    body: [
      { type: "p", text: "ABD konsolosluk memurları günde yüzlerce mülakat yapar; her başvuru için ortalama iki-üç dakika ayırır. Bu sürede tek bir soruya cevap ararlar: 'Bu kişi süresi dolunca Türkiye'ye dönecek mi?'" },
      { type: "h2", text: "Doğru hazırlık" },
      { type: "ul", items: ["DS-160'taki her bilgiyi ezbere bilin; tutarsızlık en büyük risktir", "Cevaplar kısa ve net olmalı; sorulmayan şeyi anlatmayın", "Belgeleri elinizde değil, çantanızda tutun; istenirse sunun", "Seyahat amacınızı tek cümleyle söyleyebilmelisiniz"] },
      { type: "callout", title: "Prova yapıyoruz", text: "Sağlam Global'de her ABD başvurusu, eski bir sponsor kuruluş temsilcisiyle birebir mülakat provasından geçer." },
    ],
  },
  {
    slug: "almanya-firsat-karti-puan-hesabi",
    title: "Almanya Fırsat Kartı: Puanınızı Hesaplayın",
    excerpt:
      "İş teklifi olmadan Almanya'da 12 ay iş arama hakkı. Chancenkarte'nin puan sistemi, şartları ve başvuru takvimi.",
    category: "Çalışma & Oturum",
    readingMinutes: 6,
    publishedAt: "2026-05-14",
    updatedAt: "2026-10-01",
    body: [
      { type: "p", text: "Fırsat Kartı (Chancenkarte), Haziran 2024'te yürürlüğe girdi. Tanınan bir diploma ya da en az 2 yıllık mesleki eğitim ile birlikte 6 puan toplayan adaylara, iş teklifi olmaksızın 12 aya kadar Almanya'da iş arama oturumu sağlar." },
      { type: "h2", text: "Puan tablosu (özet)" },
      { type: "ul", items: ["Kısmen tanınan yeterlilik: 4 puan", "Darboğaz meslek: 1 puan", "Mesleki deneyim (2 yıl / 5 yıl): 2 / 3 puan", "Almanca B2: 3 puan · B1: 2 puan · A2: 1 puan", "İngilizce C1: 1 puan", "Yaş 35 altı: 2 puan · 35–40: 1 puan", "Almanya'da önceki yasal kalış: 1 puan", "Eşin de başvurması: 1 puan"] },
      { type: "h2", text: "Mali kanıt" },
      { type: "p", text: "Aylık yaklaşık 1.027 € tutarında bloke hesap ya da haftada 20 saate kadar yarı zamanlı iş sözleşmesi gerekir." },
    ],
  },
  {
    slug: "dil-okulu-secerken-dikkat",
    title: "Dil Okulu Seçerken Dikkat: Şehir mi, Okul mu, Fiyat mı?",
    excerpt:
      "Malta'dan Dublin'e, Brighton'dan Toronto'ya; bütçenize ve hedefinize göre doğru dil okulunu seçmenin beş kriteri.",
    category: "Yurt Dışı Eğitim",
    readingMinutes: 5,
    publishedAt: "2026-06-30",
    updatedAt: "2026-09-10",
    body: [
      { type: "p", text: "Dil okulu seçimi, çoğu zaman fiyat listesine bakılarak yapılır. Oysa haftalık ücretin yanında sınıf mevcudu, akreditasyon, milliyet karışımı ve konaklama seçeneği, öğrenme hızınızı doğrudan belirler." },
      { type: "h2", text: "Beş kriter" },
      { type: "ul", items: ["Akreditasyon: British Council, ACCET, Languages Canada, NEAS", "Sınıf mevcudu: 8 – 12 arası ideal", "Milliyet karışımı: Türk öğrenci oranı %10'un altında olmalı", "Konaklama: aile yanı, öğrenci evi ya da yurt", "Çalışma hakkı: İrlanda, Avustralya ve Malta'da (12 hafta sonrası) mümkün"] },
      { type: "callout", title: "Ücretsiz seviye tespiti", text: "Online seviye testi ve 20 dakikalık görüşmeyle 3 okul önerisini maliyet tablolarıyla birlikte sunuyoruz." },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
