import type { Faq, ProcessStep, TeamMember, Testimonial } from "./types";

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Ücretsiz ön değerlendirme",
    text: "Dört dakikalık online form ya da 15 dakikalık görüşme. Profilinizi, hedefinizi ve riskleri netleştiririz; size özel yol haritası ve net fiyat teklifi alırsınız.",
    duration: "Aynı gün",
  },
  {
    num: "02",
    title: "Kişisel evrak planı",
    text: "Konsolosluğa ve profilinize özel kontrol listesi. Her belge için şablon, örnek ve 'neden istendiği' notu. Eksikler kapanana kadar dosya ilerlemez.",
    duration: "3 – 10 gün",
  },
  {
    num: "03",
    title: "Başvuru, randevu, denetim",
    text: "Formları biz doldururuz, randevuyu biz alırız. Dosya teslimden önce ikinci bir danışman tarafından çapraz denetlenir.",
    duration: "1 – 3 hafta",
  },
  {
    num: "04",
    title: "Takip ve teslim",
    text: "Konsolosluk sürecini izler, her aşamada bilgilendiririz. Pasaportunuz elinize geçene — ve gerekirse ilk seyahatinize — kadar yanınızdayız.",
    duration: "Konsolosluğa göre",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Elif Kaya",
    role: "Ürün Yöneticisi",
    country: "Almanya",
    quote:
      "İki kez ret almıştım. Sağlam Global ret gerekçesini satır satır açıkladı, dosyayı baştan kurdu. Üçüncü başvuruda 3 yıllık çoklu giriş vizesi aldım.",
    service: "Vize Reddi & İtiraz",
    rating: 5,
  },
  {
    name: "Can Demirel",
    role: "Yüksek Lisans Öğrencisi",
    country: "İngiltere",
    quote:
      "Okul seçiminden CAS'a, vizeden Londra'da banka hesabı açmaya kadar tek kişiyle muhatap oldum. 'Bu kadar kolay olmamalıydı' dediğim bir süreçti.",
    service: "Yurt Dışı Eğitim",
    rating: 5,
  },
  {
    name: "Zeynep Arslan",
    role: "İhracat Müdürü",
    country: "İtalya · Fransa",
    quote:
      "Şirketimizin 14 çalışanının fuar vizelerini tek takvimde yönettiler. Bitiş tarihlerini bizden önce hatırlatıyorlar.",
    service: "Ticari Vize",
    rating: 5,
  },
  {
    name: "Mert Yıldız",
    role: "Yazılım Mühendisi",
    country: "Hollanda",
    quote:
      "Yüksek nitelikli göçmen sürecinde işverenimin eksik bıraktığı her belgeyi onlar tamamlattı. Aile vizelerimiz de aynı anda çıktı.",
    service: "Çalışma & Oturum",
    rating: 5,
  },
  {
    name: "Selin Öztürk",
    role: "Üniversite Öğrencisi",
    country: "ABD",
    quote:
      "Mülakat provası gerçeğinden zordu. Konsoloslukta sorulan üç sorunun üçü de provada çıkmıştı.",
    service: "Work & Travel",
    rating: 5,
  },
  {
    name: "Ahmet Çelik",
    role: "Emekli Öğretmen",
    country: "Kanada",
    quote:
      "Kızımın mezuniyeti için başvurduk. Yaşımız ve ilk kez başvurmamız sebebiyle endişeliydik; her adımı sabırla anlattılar, vize 3 haftada geldi.",
    service: "Turistik Vize",
    rating: 5,
  },
];

export const team: TeamMember[] = [
  {
    name: "Deniz Aksoy",
    role: "Kurucu · Baş Danışman",
    focus: "Schengen & Almanya ulusal vizeleri",
    bio: "2011'de Sağlam Global'i kurdu. 15 yıldır Alman konsolosluk pratiğini takip ediyor; ret itirazlarında %70'in üzerinde dönüş oranına sahip.",
    languages: ["Türkçe", "Almanca", "İngilizce"],
    years: 15,
    initials: "DA",
  },
  {
    name: "Ayşe Korkmaz",
    role: "Yurt Dışı Eğitim Direktörü",
    focus: "İngiltere, İrlanda, Kanada üniversite ve dil okulları",
    bio: "British Council sertifikalı eğitim danışmanı. 1.200'den fazla öğrenciyi yerleştirdi; UCAS ve kolej başvurularında uzman.",
    languages: ["Türkçe", "İngilizce"],
    years: 11,
    initials: "AK",
  },
  {
    name: "Emre Şahin",
    role: "Kıdemli Danışman",
    focus: "ABD, Kanada, Avustralya",
    bio: "ABD mülakat hazırlığı ve J-1 programlarında uzman. Eski sponsor kuruluş temsilcisi; Work & Travel süreçlerini içeriden bilir.",
    languages: ["Türkçe", "İngilizce", "İspanyolca"],
    years: 9,
    initials: "EŞ",
  },
  {
    name: "Leyla Yılmaz",
    role: "Göç ve Oturum Uzmanı",
    focus: "Mavi Kart, Fırsat Kartı, aile birleşimi",
    bio: "Hukuk mezunu. Diploma denklik, apostil ve aile birleşimi dosyalarında 600'ün üzerinde başarılı başvuru.",
    languages: ["Türkçe", "Almanca", "Fransızca"],
    years: 8,
    initials: "LY",
  },
];

export const faqs: Faq[] = [
  {
    q: "Ön değerlendirme gerçekten ücretsiz mi?",
    a: "Evet. Online form ya da 15 dakikalık görüşme için hiçbir ücret talep etmiyoruz. Sonucunda size yazılı bir yol haritası ve net fiyat teklifi sunuyoruz; devam edip etmemek sizin kararınız.",
    category: "genel",
  },
  {
    q: "Danışmanlık ücretine neler dahil?",
    a: "Evrak planı, form doldurma, randevu alma, dosya denetimi, başvuru takibi ve teslim. Konsolosluk harcı, aracı kurum hizmet bedeli ve sigorta ayrıca ödenir; teklifte her kalemi ayrı ayrı görürsünüz.",
    category: "ucret",
  },
  {
    q: "Vize çıkmazsa ücret iadesi var mı?",
    a: "Vize kararı konsolosluğa aittir ve hiçbir danışman garanti veremez. Ancak ret durumunda yeniden başvuru danışmanlığını ücretsiz sunuyoruz; sözleşmemizde bu açıkça yazar.",
    category: "ucret",
  },
  {
    q: "Onay oranınızı nasıl hesaplıyorsunuz?",
    a: "Son 12 ayda dosyasını tamamlayarak başvuran müşterilerimizin olumlu sonuç oranıdır. Ön değerlendirmede riskli bulduğumuz ve başvurmamasını önerdiğimiz profiller bu orana dahil değildir; metodolojiyi Hakkımızda sayfasında ayrıntılı açıklıyoruz.",
    category: "genel",
  },
  {
    q: "Başvuruya ne kadar önce başlamalıyım?",
    a: "Schengen için seyahatten 6–8 hafta, İngiltere için 6 hafta, ABD için randevu durumuna göre 3–6 ay, öğrenci vizeleri için program başlangıcından 3–4 ay önce başlamanızı öneririz.",
    category: "vize",
  },
  {
    q: "Randevuyu kendim almalı mıyım?",
    a: "Hayır. Randevuyu sizin adınıza biz takip eder ve alırız. Biyometri ve mülakat gibi şahsen gerekli adımlarda sizi önceden hazırlarız.",
    category: "vize",
  },
  {
    q: "Yurt dışı eğitim danışmanlığı neden ücretsiz?",
    a: "Partner okullar yerleştirme için bize komisyon öder; bu tutar okul ücretinize yansımaz. Partner olmayan bir okula başvurmak isterseniz şeffaf bir danışmanlık ücreti teklif ederiz.",
    category: "egitim",
  },
  {
    q: "Dil seviyem düşükse yurt dışında okuyabilir miyim?",
    a: "Evet. Dil okulu ile başlayıp 'pathway' programıyla üniversiteye geçiş en yaygın rotadır. Seviyenizi ücretsiz test eder, gerçekçi bir takvim çıkarırız.",
    category: "egitim",
  },
  {
    q: "Şehir dışındayım, uzaktan çalışabilir miyiz?",
    a: "Müşterilerimizin yarısından fazlası İstanbul dışında. Görüşmeler online, belgeler güvenli portal üzerinden paylaşılır; yalnızca biyometri için konsolosluğa gitmeniz gerekir.",
    category: "genel",
  },
  {
    q: "Kişisel verilerim nasıl korunuyor?",
    a: "KVKK kapsamında yazılı aydınlatma metni ve açık rızanız ile işlenir. Belgeler şifreli olarak saklanır, süreç bittiğinde talebinizle silinir; üçüncü taraflarla yalnızca başvuru için zorunlu olan kurumlar (konsolosluk, aracı kurum) paylaşılır.",
    category: "genel",
  },
];

export const partners = [
  "TÜRSAB Üyesi",
  "British Council Sertifikalı",
  "ICEF Akredite",
  "IALC Partner",
  "English UK Agent",
  "Languages Canada",
  "ISO 9001:2015",
  "KVKK Uyumlu",
];
