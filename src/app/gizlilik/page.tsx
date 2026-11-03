import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Sağlam Global web sitesini ziyaret ettiğinizde ve hizmetlerimizden yararlandığınızda bilgilerinizin nasıl toplandığı, kullanıldığı ve korunduğu.",
};

const sections: LegalSection[] = [
  {
    heading: "Kapsam",
    paragraphs: [
      `Bu Gizlilik Politikası, ${site.legalName} ("Sağlam Global") tarafından işletilen ${site.url.replace("https://", "")} alan adlı web sitesini, ön değerlendirme formunu, WhatsApp ve e-posta kanallarını ve ofisimizde sunulan danışmanlık hizmetlerini kapsar.`,
      "Kişisel verilerin işlenmesine ilişkin yasal dayanak ve haklarınız KVKK Aydınlatma Metni'nde ayrıntılı olarak açıklanmıştır; bu politika, gizliliğe yaklaşımımızı ve uygulamalarımızı sade bir dille özetler.",
    ],
  },
  {
    heading: "Topladığımız bilgiler",
    paragraphs: [
      "Bilgilerinizi üç yolla ediniriz: doğrudan sizin ilettikleriniz, hizmet süreci boyunca oluşan kayıtlar ve web sitesi ziyaretinizde otomatik toplanan teknik veriler.",
    ],
    bullets: [
      "Ön değerlendirme ve iletişim formlarında yazdığınız ad, telefon, e-posta, hedef ülke ve başvuru türü",
      "Danışmanlık sürecinde paylaştığınız belgeler ve görüşme notları",
      "Tarayıcınızın otomatik ilettiği IP adresi, cihaz ve tarayıcı bilgisi, ziyaret edilen sayfalar ve ziyaret süresi",
      "Çerezler aracılığıyla toplanan tercih ve kullanım verileri (ayrıntılar Çerez Politikası'nda)",
    ],
  },
  {
    heading: "Bilgileri nasıl kullanıyoruz",
    paragraphs: [
      "Topladığımız bilgileri yalnızca hizmeti sunmak, sizinle iletişim kurmak, web sitesini iyileştirmek ve yasal yükümlülüklerimizi yerine getirmek için kullanırız. Ön değerlendirme formundan gelen bilgiler, yalnızca size uygun bir teklif hazırlamak ve geri dönüş yapmak için kullanılır.",
      "Bilgileriniz, ayrıca onay vermediğiniz sürece pazarlama amaçlı e-posta ya da SMS gönderimi için kullanılmaz. Verdiğiniz onayı, her iletinin altındaki bağlantıdan ya da bize yazarak dilediğiniz zaman geri alabilirsiniz.",
    ],
  },
  {
    heading: "Üçüncü taraflarla paylaşım",
    paragraphs: [
      "Bilgilerinizi satmayız, kiralamayız ve pazarlama amacıyla üçüncü taraflara aktarmayız. Paylaşım, yalnızca başvurunuzun gerektirdiği konsolosluk, vize başvuru merkezi, eğitim kurumu ve sigorta şirketi gibi taraflarla; ayrıca altyapı hizmeti aldığımız ve bizimle gizlilik sözleşmesi imzalamış sağlayıcılarla sınırlıdır.",
      "Yetkili bir kamu kurumunun yasal dayanağa sahip talebi hâlinde, talebin kapsamıyla sınırlı olmak üzere bilgi paylaşımı yapılabilir.",
    ],
  },
  {
    heading: "Güvenlik",
    paragraphs: [
      "Web sitemiz TLS şifrelemesiyle sunulur; formlar üzerinden ilettiğiniz bilgiler şifreli bağlantıyla taşınır. Belgeleriniz erişim yetkisi tanımlı, şifreli depolama alanlarında saklanır ve yalnızca dosyanızla ilgilenen danışmanlar tarafından görüntülenebilir.",
      "Ekibimiz düzenli olarak veri güvenliği eğitimi alır. Buna rağmen hiçbir aktarım ya da depolama yönteminin yüzde yüz güvenli olmadığını hatırlatır, bir güvenlik ihlali şüphesinde bizi derhâl bilgilendirmenizi rica ederiz.",
    ],
  },
  {
    heading: "18 yaş altı başvurular",
    paragraphs: [
      "Hizmetlerimiz yetişkinlere yöneliktir. 18 yaşından küçük adaylara ilişkin başvurular (örneğin lise değişim programları ya da yaz okulları) yalnızca velisi ya da yasal temsilcisi aracılığıyla yürütülür; çocuğa ait bilgiler yalnızca bu amaçla ve velinin onayıyla işlenir.",
    ],
  },
  {
    heading: "Değişiklikler ve iletişim",
    paragraphs: [
      "Bu politikayı mevzuat ya da hizmetlerimizdeki değişikliklere göre güncelleyebiliriz. Güncel sürüm her zaman bu sayfada yayımlanır ve sayfanın üst kısmında son güncelleme tarihi belirtilir. Önemli değişiklikleri e-posta ile de duyururuz.",
      `Gizlilikle ilgili her türlü soru ve talebiniz için ${site.email} adresine yazabilir ya da ${site.phone} numaralı telefonu arayabilirsiniz.`,
    ],
  },
];

export default function GizlilikPage() {
  return (
    <LegalPage
      eyebrow="Yasal"
      title="Gizlilik Politikası"
      updated="2026-10-01"
      intro="Bize emanet ettiğiniz bilgileri nasıl topladığımızı, ne için kullandığımızı ve nasıl koruduğumuzu özetleyen kısa ve anlaşılır bir politika."
      sections={sections}
    />
  );
}
