import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Sağlam Global web sitesinde kullanılan zorunlu, analitik ve pazarlama çerezleri; ne için kullanıldıkları ve tercihlerinizi nasıl yönetebileceğiniz.",
};

const sections: LegalSection[] = [
  {
    heading: "Çerez nedir",
    paragraphs: [
      "Çerezler, ziyaret ettiğiniz web sitesinin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Sitenin sizi hatırlamasını, tercihlerinizi korumasını ve kullanım verilerini toplu olarak analiz edebilmesini sağlar. Çerezler kimliğinizi doğrudan ortaya koymaz; ancak diğer verilerle birleştiğinde kişisel veri niteliği taşıyabilir.",
      `${site.legalName} ("Sağlam Global"), web sitesinde aşağıda açıklanan çerez türlerini kullanır. Zorunlu çerezler dışındaki tüm çerezler yalnızca onayınızla yerleştirilir.`,
    ],
  },
  {
    heading: "Zorunlu çerezler",
    paragraphs: [
      "Sitenin temel işlevleri için gereklidir ve devre dışı bırakılamaz. Onay gerektirmezler; çünkü bunlar olmadan sayfalar düzgün yüklenmez ve formlar çalışmaz.",
    ],
    bullets: [
      "Çerez tercihinizi hatırlayan onay çerezi (12 ay)",
      "Form gönderimlerinde güvenliği sağlayan oturum çerezi (oturum süresince)",
      "Yük dengeleme ve bot koruması için altyapı sağlayıcısının teknik çerezleri (24 saat)",
    ],
  },
  {
    heading: "Analitik çerezler",
    paragraphs: [
      "Hangi sayfaların ziyaret edildiğini, ziyaretçilerin siteye nereden geldiğini ve sayfalarda ne kadar kaldığını anonim istatistikler hâlinde görmemizi sağlar. Bu verileri rehber içeriklerini ve sayfa düzenini iyileştirmek için kullanırız. IP adresleri kısaltılarak işlenir; bireysel ziyaretçi profili oluşturulmaz.",
    ],
    bullets: [
      "Ziyaret sayısı, sayfa görüntüleme ve oturum süresi ölçümü (en fazla 13 ay)",
      "Trafik kaynağı ve cihaz türü istatistikleri",
    ],
  },
  {
    heading: "Pazarlama çerezleri",
    paragraphs: [
      "Yalnızca açık onayınızla yerleştirilir. Reklam platformlarının, sitemizi ziyaret eden kullanıcılara ilgili içerikleri göstermesine ve reklam kampanyalarının etkinliğini ölçmesine olanak tanır. Onay vermezseniz hiçbir pazarlama çerezi yüklenmez ve sitenin kullanımı etkilenmez.",
    ],
    bullets: [
      "Reklam ölçümü ve yeniden hedefleme çerezleri (en fazla 90 gün)",
      "Sosyal medya platformlarının gömülü içerik çerezleri (yalnızca ilgili içerik görüntülendiğinde)",
    ],
  },
  {
    heading: "Çerezleri yönetme",
    paragraphs: [
      "Sitemize ilk girişinizde görünen çerez paneli üzerinden analitik ve pazarlama çerezlerini ayrı ayrı kabul ya da reddedebilirsiniz. Tercihinizi daha sonra sayfanın altındaki \"Çerez tercihleri\" bağlantısından dilediğiniz zaman değiştirebilirsiniz.",
      "Ayrıca tarayıcınızın ayarlarından tüm çerezleri silebilir ya da yeni çerezlerin yerleştirilmesini engelleyebilirsiniz. Chrome, Safari, Firefox ve Edge tarayıcılarında bu ayarlar \"Gizlilik ve güvenlik\" bölümü altında yer alır. Zorunlu çerezlerin engellenmesi hâlinde formlar ve bazı sayfa işlevleri çalışmayabilir.",
    ],
  },
  {
    heading: "Üçüncü taraf çerezler ve değişiklikler",
    paragraphs: [
      "Analitik ve pazarlama çerezleri üçüncü taraf sağlayıcılar tarafından yerleştirilir ve bu sağlayıcıların kendi gizlilik politikalarına tabidir. Kullandığımız sağlayıcıların güncel listesini çerez paneli içinde görebilirsiniz.",
      `Bu politika, kullandığımız araçlar ya da mevzuat değiştikçe güncellenir. Sorularınız için ${site.email} adresine yazabilirsiniz.`,
    ],
  },
];

export default function CerezPolitikasiPage() {
  return (
    <LegalPage
      eyebrow="Yasal"
      title="Çerez Politikası"
      updated="2026-10-01"
      intro="Sitemizde hangi çerezleri, ne amaçla kullandığımızı ve tercihlerinizi nasıl yönetebileceğinizi açıklıyoruz. Zorunlu olanlar dışında hiçbir çerez onayınız olmadan yüklenmez."
      sections={sections}
    />
  );
}
