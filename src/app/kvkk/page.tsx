import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Sağlam Global'in hangi verileri, hangi amaçla işlediği, kimlerle paylaştığı ve haklarınızı nasıl kullanabileceğiniz.",
};

const sections: LegalSection[] = [
  {
    heading: "Veri sorumlusu",
    paragraphs: [
      `6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${site.legalName} ("Sağlam Global") tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
      `Sağlam Global'in adresi ${site.address.line1}, ${site.address.line2}; elektronik posta adresi ${site.email} adresidir. Bu metin, vize ve yurt dışı eğitim danışmanlığı hizmetlerimizden yararlanan müşterilerimizi, web sitemizi ziyaret eden kullanıcıları ve ön değerlendirme formu dolduran adayları kapsar.`,
    ],
  },
  {
    heading: "İşlenen kişisel veriler",
    paragraphs: [
      "Hizmetin niteliği gereği, başvurduğunuz konsolosluk ya da eğitim kurumunun talep ettiği belgeler üzerinden aşağıdaki veri kategorileri işlenir. Yalnızca başvurunuz için gerekli olan veriler toplanır; kullanılmayan belge istenmez.",
    ],
    bullets: [
      "Kimlik verileri: ad, soyad, T.C. kimlik numarası, doğum tarihi ve yeri, pasaport bilgileri",
      "İletişim verileri: telefon, e-posta, ikamet adresi",
      "Seyahat ve başvuru verileri: seyahat planı, önceki vize geçmişi, varsa ret kararları",
      "Mali veriler: banka hesap dökümü, gelir belgesi, tapu ve araç kaydı gibi mal varlığı belgeleri",
      "Mesleki ve eğitim verileri: çalışma belgesi, SGK dökümü, diploma, transkript, dil sınavı sonucu",
      "Aile verileri: medeni durum, aile bireylerine ilişkin bilgiler (aile birleşimi başvurularında)",
      "Özel nitelikli veriler: yalnızca ilgili konsolosluk zorunlu kıldığında ve açık rızanızla sağlık raporu ya da adli sicil kaydı",
      "İşlem güvenliği verileri: web sitesi ziyaretlerinde IP adresi, tarayıcı türü ve çerez kayıtları",
    ],
  },
  {
    heading: "İşleme amaçları ve hukuki sebep",
    paragraphs: [
      "Kişisel verileriniz; vize, oturum ve eğitim başvuru dosyanızın hazırlanması, randevu alınması, başvurunun takibi, sizinle iletişim kurulması, hizmet sözleşmesinin kurulması ve ifası, faturalandırma ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenir.",
      "Bu işleme faaliyeti KVKK'nın 5. maddesinin 2. fıkrasında yer alan \"bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması\", \"veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması\" ve \"veri sorumlusunun meşru menfaatleri\" hukuki sebeplerine dayanır. Özel nitelikli kişisel veriler ise KVKK'nın 6. maddesi uyarınca yalnızca açık rızanız alınarak işlenir.",
      "Ön değerlendirme formu üzerinden ilettiğiniz bilgiler, size uygun hizmetin belirlenmesi ve teklif sunulması amacıyla işlenir; ticari elektronik ileti gönderimi için ayrıca onayınız alınır.",
    ],
  },
  {
    heading: "Kişisel verilerin aktarılması",
    paragraphs: [
      "Başvurunuzun sonuçlandırılması için kişisel verileriniz, yalnızca gerektiği ölçüde ve KVKK'nın 8. ve 9. maddelerinde öngörülen şartlara uygun olarak aşağıdaki taraflara aktarılabilir.",
    ],
    bullets: [
      "Başvurduğunuz ülkenin konsolosluğu, büyükelçiliği ya da göç idaresi",
      "Konsoloslukların yetkilendirdiği vize başvuru merkezleri ve aracı kurumlar",
      "Yurt dışı eğitim başvurularında ilgili okul, üniversite ya da dil okulu",
      "Seyahat sağlık sigortası düzenleyen sigorta şirketleri",
      "Yasal yükümlülük kapsamında talep hâlinde yetkili kamu kurum ve kuruluşları",
      "Hizmet aldığımız bulut depolama, e-posta ve muhasebe sağlayıcıları (veri işleyen sıfatıyla, sözleşmeyle bağlı)",
    ],
  },
  {
    heading: "Saklama süresi",
    paragraphs: [
      "Kişisel verileriniz, hizmet ilişkisi devam ettiği sürece ve sona ermesinden itibaren Türk Borçlar Kanunu'ndaki genel zamanaşımı süresi olan 10 yıl boyunca saklanır. Vergi mevzuatı gereği fatura ve ödeme kayıtları 5 yıl süreyle muhafaza edilir.",
      "Ön değerlendirme formu doldurup hizmet almayan adayların verileri, son temas tarihinden itibaren en geç 2 yıl içinde silinir. Saklama süresi dolan veriler, KVKK'nın 7. maddesi ve ilgili yönetmelik uyarınca silinir, yok edilir ya da anonim hâle getirilir.",
    ],
  },
  {
    heading: "KVKK madde 11 kapsamındaki haklarınız",
    paragraphs: [
      "Kanunun 11. maddesi uyarınca veri sorumlusuna başvurarak aşağıdaki haklarınızı kullanabilirsiniz:",
    ],
    bullets: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
      "İşlenmişse buna ilişkin bilgi talep etme",
      "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
      "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
      "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
      "KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
      "Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme",
      "Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme",
      "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
    ],
  },
  {
    heading: "Başvuru yolu",
    paragraphs: [
      `Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak kimliğinizi tevsik eden belgelerle birlikte ${site.address.line1}, ${site.address.line2} adresine yazılı olarak, kayıtlı elektronik posta (KEP) adresimize ya da sistemimizde kayıtlı e-posta adresinizden ${site.email} adresine iletebilirsiniz.`,
      "Başvurunuz, niteliğine göre en kısa sürede ve her hâlde 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki ücret talep edilebilir. Başvurunuzun reddedilmesi, cevabın yetersiz bulunması ya da süresinde cevap verilmemesi hâlinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunma hakkınız saklıdır.",
    ],
  },
];

export default function KvkkPage() {
  return (
    <LegalPage
      eyebrow="Yasal"
      title="KVKK Aydınlatma Metni"
      updated="2026-10-01"
      intro="Kişisel verilerinizi neden topladığımızı, nasıl koruduğumuzu, kimlerle paylaştığımızı ve haklarınızı nasıl kullanabileceğinizi açık bir dille anlatıyoruz."
      sections={sections}
    />
  );
}
