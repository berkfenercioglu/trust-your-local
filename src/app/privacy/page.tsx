import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Gizlilik Politikası — Trust Your Local",
  description:
    "Trust Your Local web sitesi ve mobil uygulaması gizlilik politikası ve veri güvenliği açıklaması.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#14212E]">
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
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
            <span>Rehbere Dön</span>
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-10 space-y-8">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200/80">
            <ShieldCheck className="w-3.5 h-3.5" />
            Gizlilik Politikası / Privacy Policy
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14212E]">
            Trust Your Local Gizlilik Politikası
          </h1>
          <p className="text-xs text-slate-500">
            Son güncelleme: 03 Aralık 2026
          </p>
        </div>

        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 space-y-5 text-sm leading-relaxed text-slate-700 shadow-2xs">
          <div>
            <h2 className="text-base font-bold text-[#14212E]">
              1. Kişisel Veri Toplama
            </h2>
            <p className="mt-1.5">
              <strong>Trust Your Local</strong>, ziyaretçilerden üyelik, e-posta,
              telefon numarası veya kimlik bilgisi talep etmez. Favori
              mekanlarınız ve oluşturduğunuz gezi rotaları yalnızca kendi
              cihazınızın yerel depolama alanında (<code>localStorage</code>)
              saklanır ve üçüncü taraflarla paylaşılmaz.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#14212E]">
              2. Konum (GPS) İzni
            </h2>
            <p className="mt-1.5">
              “Konumum” veya “Yakınımdaki” özelliğini isteğe bağlı olarak
              kullandığınızda konum bilginiz yalnızca cihazınızda en yakın şehri
              ve mekan mesafelerini hesaplamak amacıyla anlık olarak kullanılır.
              Konum geçmişiniz sunucularımızda kesinlikle kaydedilmez veya
              izlenmez.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#14212E]">
              3. Harita, Döviz ve Dış Bağlantılar
            </h2>
            <p className="mt-1.5">
              Uygulama; harita karoları için OpenStreetMap/CARTO, güncel döviz
              kurları için Türkiye Cumhuriyet Merkez Bankası (TCMB) resmi
              bülteni ve mekan fotoğrafları için Wikimedia Commons
              kaynaklarından yararlanır. Yol tarifi ve resmi ulaşım kartı
              bağlantıları ilgili üçüncü taraf sitelere yönlendirilir.
            </p>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h2 className="text-base font-bold text-[#14212E]">
              English Summary (Privacy Policy)
            </h2>
            <p className="mt-1.5">
              <strong>Trust Your Local</strong> does not require account
              registration and does not collect, sell, or share personal user
              data. Saved favorites and custom travel routes remain strictly on
              your device. Optional GPS location access is used solely on-device
              to detect your nearest city and show distances to nearby landmarks
              and is never stored on our servers. Official daily exchange rates
              are sourced from the Central Bank of the Republic of Turkey (TCMB).
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
