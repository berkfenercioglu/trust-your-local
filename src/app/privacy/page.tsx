import Link from "next/link";
import { ArrowLeft, Globe, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "KVKK Aydınlatma Metni & GDPR Gizlilik Politikası — Trust Your Local",
  description:
    "6698 Sayılı KVKK ve Avrupa Birliği GDPR (2016/679) uyumlu Trust Your Local gizlilik politikası, çerez envanteri ve kullanıcı hakları.",
};

export default function PrivacyPage() {
  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-[#FAF8F5] text-[#14212E] flex flex-col">
      <header className="shrink-0 border-b border-slate-200/80 bg-white z-20 safe-top">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Trust Your Local"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#14212E] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#1f3347]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Rehbere Dön / Back</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scroll">
      <article className="mx-auto max-w-4xl px-5 py-10 pb-16 safe-bottom space-y-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5" />
              6698 Sayılı KVKK Uyumlu
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 ring-1 ring-blue-200/80">
              <Globe className="w-3.5 h-3.5" />
              EU GDPR (2016/679) Compliant
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14212E]">
            KVKK Aydınlatma Metni &amp; GDPR Gizlilik Politikası
          </h1>
          <p className="text-xs text-slate-500">
            Yürürlük / Son Güncelleme: 31 Aralık 2026 • Sürüm 1.1 • Berkas Studio
          </p>
        </div>

        {/* TURKISH KVKK SECTION */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-700 shadow-2xs">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#14212E]">
              Türkçe — 6698 Sayılı KVKK Aydınlatma Metni
            </h2>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              1. Veri Sorumlusu ve İletişim
            </h3>
            <p className="mt-1.5">
              6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca,{" "}
              <strong>Trust Your Local</strong> web sitesi (<code>trustyourlocal.app</code>)
              ve iOS/Android mobil uygulamaları kapsamında veri sorumlusu{" "}
              <strong>Berkas Studio</strong>’dur. Gizlilik ve veri hakları
              başvurularınız için:{" "}
              <a
                href="mailto:info@trustyourlocal.app"
                className="font-semibold text-[#D95D39] underline"
              >
                info@trustyourlocal.app
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              2. İşlenen Veriler, Amaçları ve Hukuki Sebepler (KVKK m.5)
            </h3>
            <ul className="mt-2 list-disc pl-5 space-y-1.5">
              <li>
                <strong>Üyelik / Kimlik Verisi Yoktur:</strong> Trust Your Local
                ziyaretçilerden ad, soyad, e-posta, telefon numarası veya ödeme
                bilgisi toplamaz; kullanıcı hesabı veya takip veritabanı tutmaz.
              </li>
              <li>
                <strong>Web &amp; Mobil Reklamcılık (Google AdSense &amp; Google AdMob):</strong>{" "}
                Ücretsiz hizmeti sürdürebilmek amacıyla web sitesinde Google
                AdSense, iOS &amp; Android mobil uygulamalarında ise Google AdMob
                banner reklamları gösterilebilir. iOS’ta Apple App Tracking
                Transparency (ATT) izni ve uygulama içi <em>Gizlilik Ayarları</em>{" "}
                üzerinden kişiselleştirilmiş reklamları reddettiğinizde yalnızca
                kişiselleştirilmemiş (bağlamsal) reklamlar sunulur.
              </li>
              <li>
                <strong>Seyahat İş Ortaklığı (Affiliate) ve Dış Bağlantılar:</strong>{" "}
                Web sitesinde uçak bileti (Aviasales), turlar (Tiqets), eSIM
                (Airalo), araç kiralama (Localrent) ve şehirlerarası otobüs
                (Busbud) yönlendirmeleri Travelpayouts iş ortaklığı kapsamında
                sunulur; tıklamanız halinde ilgili platform kendi çerez/gizlilik
                politikasına göre yönlendirme takibi yapabilir (size ek ücret
                yansımaz). Resmi TCDD e-Bilet, MüzeKart (<code>muze.gov.tr</code>),
                Obilet, Apple Maps ve Google Maps bağlantıları yalnızca kullanıcı
                kolaylığı içindir.
              </li>
              <li>
                <strong>Cihaz İçi Tercihler, Favoriler ve Ziyaret Edilen Yerler (KVKK m.5/1):</strong>{" "}
                Seçtiğiniz dil, karanlık/aydınlık tema, favoriler, ziyaret edilen
                mekanlar ve kişisel gezi rotaları yalnızca kendi cihazınızın
                yerel belleğinde (<code>localStorage</code>) saklanır;
                sunucularımıza aktarılmaz.
              </li>
              <li>
                <strong>İsteğe Bağlı Anlık Konum / GPS Verisi (Açık Rıza — KVKK m.5/1):</strong>{" "}
                Yalnızca “Konumum” veya “Yakınımdaki” butonuna tıklayıp cihaz
                izni verdiğinizde en yakın şehri ve mekan mesafelerini hesaplamak
                için anlık olarak cihazınızda işlenir; hiçbir sunucuda
                kaydedilmez ve saklanmaz.
              </li>
              <li>
                <strong>Teknik Bağlantı Kayıtları (Meşru Menfaat &amp; Hukuki Yükümlülük — KVKK m.5/2-ç, f):</strong>{" "}
                Hizmetin güvenli sunulması amacıyla barındırma altyapısında
                (Vercel) standart kısa süreli sunucu güvenlik logları (IP, istek
                zamanı) işlenebilir.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              3. Çerez ve Yerel Depolama (LocalStorage) Envanteri
            </h3>
            <div className="mt-2.5 overflow-x-auto rounded-2xl border border-slate-200/80">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F5] text-[#14212E]">
                  <tr>
                    <th className="px-3.5 py-2.5 font-bold">Anahtar Adı</th>
                    <th className="px-3.5 py-2.5 font-bold">Tür</th>
                    <th className="px-3.5 py-2.5 font-bold">Amaç</th>
                    <th className="px-3.5 py-2.5 font-bold">Saklama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">trustyourlocal_consent_v1</td>
                    <td className="px-3.5 py-2.5">Zorunlu (LocalStorage)</td>
                    <td className="px-3.5 py-2.5">KVKK/GDPR onay tercihinizi hatırlar</td>
                    <td className="px-3.5 py-2.5">Silinene kadar</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">trustyourlocal_favorites_v1</td>
                    <td className="px-3.5 py-2.5">İşlevsel (Onaylı)</td>
                    <td className="px-3.5 py-2.5">Favori mekanlarınızı cihazınızda tutar</td>
                    <td className="px-3.5 py-2.5">Silinene kadar</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">trustyourlocal_routes_v1</td>
                    <td className="px-3.5 py-2.5">İşlevsel (Onaylı)</td>
                    <td className="px-3.5 py-2.5">Gezi rotanızı cihazınızda tutar</td>
                    <td className="px-3.5 py-2.5">Silinene kadar</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">tyl_visited_v1</td>
                    <td className="px-3.5 py-2.5">İşlevsel (LocalStorage)</td>
                    <td className="px-3.5 py-2.5">Ziyaret ettiğiniz mekanları işaretler</td>
                    <td className="px-3.5 py-2.5">Silinene kadar</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">tyl_lang / tyl_theme</td>
                    <td className="px-3.5 py-2.5">İşlevsel (LocalStorage)</td>
                    <td className="px-3.5 py-2.5">Seçili dil (7 dil) ve koyu/açık tema tercihinizi hatırlar</td>
                    <td className="px-3.5 py-2.5">Silinene kadar</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-mono">tyl_admin_session</td>
                    <td className="px-3.5 py-2.5">Zorunlu (Yalnızca Admin)</td>
                    <td className="px-3.5 py-2.5">İmzalı HttpOnly yönetici oturumu (turistlere atanmaz)</td>
                    <td className="px-3.5 py-2.5">7 gün</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              4. Üçüncü Taraf Hizmetler ve Yurt Dışı Aktarım (KVKK m.9)
            </h3>
            <p className="mt-1.5">
              Uygulama aşağıdaki bağımsız servislerden içerik çeker; tarayıcınız
              bu kaynakları yüklerken standart HTTP bağlantısı kapsamında IP
              adresinizi ilgili sağlayıcıya iletebilir:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Vercel Inc. (ABD/AB):</strong> Web sitesi barındırma ve CDN altyapısı.</li>
              <li><strong>Supabase Inc.:</strong> Kamuya açık şehir rehberi içeriklerinin (mekanlar, yemekler, tarihçe, ulaşım kartları ve görseller) veritabanı ve medya barındırması (ziyaretçiye ait kişisel veri tutulmaz).</li>
              <li><strong>Google LLC (Google AdSense &amp; Google AdMob):</strong> Web sitesinde ve iOS/Android uygulamalarında reklam gösterimi (kişiselleştirilmiş reklam yalnızca açık rıza ve iOS ATT izni ile işlenir; aksi halde kişiselleştirilmemiş reklam gösterilir).</li>
              <li><strong>Travelpayouts (Aviasales, Tiqets, Airalo, Localrent, Busbud):</strong> Web sitesindeki seyahat bileti, tur, eSIM ve araç kiralama iş ortaklığı yönlendirmeleri (yalnızca ilgili bağlantıya tıkladığınızda harici platforma yönlendirilirsiniz).</li>
              <li><strong>OpenStreetMap Vakfı &amp; Esri:</strong> İnteraktif harita ve uydu görüntüleri.</li>
              <li><strong>Wikimedia Foundation:</strong> Açık lisanslı gerçek mekan ve yemek fotoğrafları.</li>
              <li><strong>T.C. Merkez Bankası (TCMB):</strong> Günlük resmi döviz kurları (sunucu üzerinden çekilir, kullanıcı verisi iletilmez).</li>
              <li><strong>Google Fonts:</strong> Sayfa yazı tipleri.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              5. KVKK Madde 11 Kapsamındaki Haklarınız
            </h3>
            <p className="mt-1.5">
              KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip
              işlenmediğini öğrenme, bilgi talep etme, işlenme amacını öğrenme,
              düzeltilmesini veya silinmesini isteme ve Kişisel Verileri Koruma
              Kurumu’na şikayette bulunma haklarına sahipsiniz. Cihazınızda
              saklanan tüm favori, rota ve onay verilerinizi ana sayfa altındaki{" "}
              <strong>“Gizlilik Ayarları”</strong> penceresinden tek tıkla{" "}
              <strong>JSON olarak indirebilir veya tamamen silebilirsiniz</strong>.
            </p>
          </div>
        </section>

        {/* ENGLISH GDPR SECTION */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-700 shadow-2xs">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#14212E]">
              English — GDPR Privacy Notice (EU Regulation 2016/679)
            </h2>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              1. Data Controller &amp; Contact
            </h3>
            <p className="mt-1.5">
              <strong>Berkas Studio</strong> acts as the Data Controller for the{" "}
              <strong>Trust Your Local</strong> web (<code>trustyourlocal.app</code>)
              and iOS/Android mobile applications. For any GDPR requests or
              privacy inquiries, contact{" "}
              <a
                href="mailto:info@trustyourlocal.app"
                className="font-semibold text-[#D95D39] underline"
              >
                info@trustyourlocal.app
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              2. Legal Basis &amp; Minimal Data Processing (Art. 6 GDPR)
            </h3>
            <ul className="mt-2 list-disc pl-5 space-y-1.5">
              <li>
                <strong>Privacy by Design:</strong> No account creation, no
                personal data database, and no sale of personal data.
              </li>
              <li>
                <strong>Advertising (Google AdSense on Web &amp; Google AdMob on iOS/Android):</strong>{" "}
                To keep Trust Your Local free, Google AdSense (web) and Google
                AdMob (mobile app) may display ads. Personalized advertising is
                strictly opt-in via our Privacy Center and Apple’s App Tracking
                Transparency (ATT); otherwise, non-personalized ads (
                <code>npa=1</code>) are served.
              </li>
              <li>
                <strong>Travel Affiliate &amp; Official Outbound Links:</strong>{" "}
                Our web guide includes Travelpayouts affiliate links to travel
                partners (Aviasales, Tiqets, Airalo, Localrent, Busbud) at zero
                extra cost to you. Clicking an outbound link takes you to the
                partner’s site under their own privacy policy. Links to official
                public services (TCDD e-Bilet, MuseumPass Türkiye /{" "}
                <code>muze.gov.tr</code>, Obilet, Apple Maps, Google Maps) are
                non-affiliate convenience links.
              </li>
              <li>
                <strong>Consent (Art. 6(1)(a)):</strong> Optional on-device
                storage of favorites, visited places, trip routes, language, and
                theme (<code>localStorage</code>) and optional live GPS location
                access to locate your nearest city and compute distances. GPS
                coordinates are processed exclusively on your device and are
                never transmitted to our servers. You may withdraw consent at
                any time via <em>Privacy Settings</em>.
              </li>
              <li>
                <strong>Legitimate Interest (Art. 6(1)(f)):</strong> Standard
                transient server security logs handled by our hosting provider
                (Vercel) to protect service availability and prevent abuse.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              3. International Transfers &amp; Third-Party Services (Chapter V GDPR)
            </h3>
            <p className="mt-1.5">
              Map tiles (OpenStreetMap / Esri), open-licensed landmark photos
              (Wikimedia Commons), guide database &amp; media storage (Supabase —
              public guide content only, no visitor personal data stored), fonts
              (Google Fonts), and web hosting (Vercel) may process your IP
              address under standard internet protocols and Standard Contractual
              Clauses (SCCs) where applicable. Central Bank of Turkey (TCMB)
              exchange rates are fetched server-side without sharing user IP
              addresses.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#14212E]">
              4. Your GDPR Rights (Articles 15–22)
            </h3>
            <p className="mt-1.5">
              Under the GDPR, you have the right to access, rectify, or erase
              your personal data, restrict or object to processing, export your
              data in machine-readable JSON format (data portability), withdraw
              consent at any time without affecting prior lawful processing, and
              lodge a complaint with your local EU Data Protection Supervisory
              Authority. You can exercise your export and erasure rights
              instantly using the <strong>Privacy Settings</strong> dialog on
              the main page.
            </p>
          </div>
        </section>
      </article>
      </div>
    </main>
  );
}
