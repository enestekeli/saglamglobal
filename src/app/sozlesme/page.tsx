import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmet Sözleşmesi",
  description:
    "Sağlam Global danışmanlık hizmetinin kapsamı, ücret ve ödeme koşulları, ret durumunda ücretsiz yeniden başvuru danışmanlığı, iptal ve iade şartları.",
};

const sections: LegalSection[] = [
  {
    heading: "Taraflar ve kapsam",
    paragraphs: [
      `Bu sözleşme, ${site.legalName} ("Sağlam Global") ile danışmanlık hizmeti talep eden gerçek ya da tüzel kişi ("Müşteri") arasında kurulur. Sözleşme, teklifin yazılı olarak kabul edilmesi ve ilk ödemenin yapılmasıyla yürürlüğe girer.`,
      "Hizmet kapsamı; başvuru türünün belirlenmesi, konsolosluk bazlı belge listesinin hazırlanması, belgelerin denetlenmesi, başvuru formlarının doldurulması, randevu alınması, dosyanın teslime hazır hâle getirilmesi ve sonuç alınana kadar sürecin takibidir. Teklifte açıkça yazılmayan hizmetler (tercüme, noter, apostil, sigorta primi gibi) kapsam dışındadır ve ayrıca ücretlendirilir.",
    ],
  },
  {
    heading: "Hizmetin niteliği ve vize kararı",
    paragraphs: [
      "Sağlam Global bir danışmanlık kuruluşudur; vize, oturum ya da kabul kararını vermez ve veremez. Karar, münhasıran ilgili ülkenin konsolosluğuna, göç idaresine ya da eğitim kurumuna aittir. Sağlam Global, dosyanın güncel beklentilere göre eksiksiz ve tutarlı hazırlanmasını taahhüt eder; olumlu sonuç taahhüt etmez.",
      "Web sitesinde yayımlanan onay oranı, geçmiş dönem istatistiğidir ve bireysel başvurular için bir garanti ya da öngörü niteliği taşımaz.",
    ],
  },
  {
    heading: "Ücret ve ödeme",
    paragraphs: [
      "Danışmanlık ücreti, ön değerlendirme sonrasında gönderilen yazılı teklifte belirtilir ve teklifin geçerlilik süresi boyunca değişmez. Konsolosluk harcı, vize başvuru merkezi hizmet bedeli, seyahat sağlık sigortası, kurye ve okul kayıt ücretleri danışmanlık ücretine dâhil değildir; bu tutarlar Müşteri tarafından doğrudan ilgili kuruma ödenir ya da makbuz karşılığı Sağlam Global'e aktarılır.",
      "Ödeme, aksi teklifte belirtilmedikçe iki taksitte yapılır: yüzde 50'si sözleşmenin kurulmasında, kalan yüzde 50'si dosyanın başvuruya hazır hâle gelmesinde. Tüm ödemeler için e-fatura düzenlenir.",
    ],
  },
  {
    heading: "Ret durumunda yeniden başvuru",
    paragraphs: [
      "Sağlam Global tarafından hazırlanan bir başvurunun reddedilmesi hâlinde, ret kararının tarihinden itibaren 12 ay içinde aynı ülke ve aynı vize türü için yapılacak bir yeniden başvurunun danışmanlığı ücretsiz olarak sunulur. Bu hizmet; ret gerekçesinin analizini, eksikliklerin giderilmesi için yol haritasını ve dosyanın yeniden hazırlanmasını kapsar.",
      "Ücretsiz yeniden başvuru danışmanlığı, Müşteri'nin ilk başvuruda doğru ve eksiksiz bilgi vermiş olması, talep edilen belgeleri zamanında sağlamış olması ve mülakat ya da randevuya katılmış olması koşuluyla geçerlidir. Konsolosluk harcı ve diğer üçüncü taraf ücretleri bu kapsam dışındadır ve yeniden ödenir.",
    ],
  },
  {
    heading: "Müşterinin yükümlülükleri",
    paragraphs: [
      "Müşteri; kimlik, seyahat geçmişi, mali durum ve varsa önceki ret kararları dâhil tüm bilgileri doğru ve eksiksiz vermeyi, belgeleri belirlenen takvimde teslim etmeyi ve randevu ya da mülakata zamanında katılmayı kabul eder. Yanlış beyan ya da sahte belge tespit edilmesi hâlinde Sağlam Global sözleşmeyi derhâl feshedebilir; bu durumda ödenen ücret iade edilmez.",
    ],
    bullets: [
      "Belgelerin asıllarını ve güncel sürümlerini sağlamak",
      "Pasaportun başvuru tarihinde geçerli ve yeterli boş sayfaya sahip olmasını temin etmek",
      "İletişim bilgilerindeki değişiklikleri derhâl bildirmek",
    ],
  },
  {
    heading: "İptal ve iade",
    paragraphs: [
      "Müşteri, dosya hazırlığı başlamadan önce sözleşmeden cayarsa ödenen tutarın tamamı 14 gün içinde iade edilir. Belge listesi gönderilmiş ve dosya hazırlığı başlamışsa, verilen hizmetin karşılığı olarak ilk taksit alıkonur ve varsa kalan ödeme iade edilir. Başvuru konsolosluğa ya da aracı kuruma teslim edildikten sonra danışmanlık ücreti iade edilmez.",
      "Konsolosluk harçları, sigorta primleri ve üçüncü taraflara yapılan ödemeler, ilgili kurumun kendi kurallarına tabidir ve çoğu durumda iade edilmez. Sağlam Global'den kaynaklanan bir hata nedeniyle başvurunun yapılamaması hâlinde danışmanlık ücretinin tamamı iade edilir.",
    ],
  },
  {
    heading: "Gizlilik ve uyuşmazlık",
    paragraphs: [
      "Sağlam Global, Müşteri'ye ait tüm bilgi ve belgeleri KVKK Aydınlatma Metni ve Gizlilik Politikası'na uygun olarak işler; üçüncü taraflarla yalnızca başvurunun gerektirdiği ölçüde paylaşır. Gizlilik yükümlülüğü sözleşme sona erdikten sonra da devam eder.",
      "Bu sözleşmeden doğan uyuşmazlıklarda Türk hukuku uygulanır. Tüketici sıfatına sahip Müşteriler, parasal sınırlar dâhilinde İl ve İlçe Tüketici Hakem Heyetlerine ve Tüketici Mahkemelerine başvurabilir. Diğer uyuşmazlıklarda İstanbul (Çağlayan) Mahkemeleri ve İcra Daireleri yetkilidir.",
    ],
  },
];

export default function SozlesmePage() {
  return (
    <LegalPage
      eyebrow="Yasal"
      title="Hizmet Sözleşmesi"
      updated="2026-10-01"
      intro="Danışmanlık hizmetimizin kapsamını, ücret ve iade koşullarını ve karşılıklı yükümlülükleri açıkça tanımlayan sözleşmenin özeti. Teklif kabulünde tam metin e-posta ile gönderilir."
      sections={sections}
    />
  );
}
