"use client";

import { t } from "@/lib/i18n";
import { useState } from "react";
import {
  Banknote,
  Bus,
  Check,
  CreditCard,
  Edit3,
  ExternalLink,
  Globe,
  Info,
  Lightbulb,
  MapPin,
  Plane,
  Save,
  Smartphone,
  TrainFront,
  Wifi,
  X,
} from "lucide-react";
import { City, CityTransitCard, Language } from "@/types/guide";
import {
  getBusBookingUrl,
  getCityAirportInfo,
  getCityRailInfo,
  getFlightBookingUrl,
  getTrainBookingUrl,
} from "@/lib/travelBooking";

interface CityTransitPanelProps {
  city: City;
  transit: CityTransitCard;
  language: Language;
  isAdmin: boolean;
  isSaving: boolean;
  saveStatus: "idle" | "saved" | "error";
  onSaveTransit: (updated: CityTransitCard) => Promise<void>;
}

export default function CityTransitPanel({
  city,
  transit,
  language,
  isAdmin,
  isSaving,
  saveStatus,
  onSaveTransit,
}: CityTransitPanelProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Editor state
  const [cardName, setCardName] = useState(transit.cardName);
  const [hasOfficialApp, setHasOfficialApp] = useState(transit.hasOfficialApp);
  const [appName, setAppName] = useState(transit.appName ?? "");
  const [websiteUrl, setWebsiteUrl] = useState(transit.websiteUrl ?? "");
  const [contactlessBankCard, setContactlessBankCard] = useState(
    transit.contactlessBankCard
  );
  const [cashOnMinibus, setCashOnMinibus] = useState(transit.cashOnMinibus);
  const [whereToBuyTr, setWhereToBuyTr] = useState(transit.whereToBuy.tr);
  const [stepsTrText, setStepsTrText] = useState(
    transit.howToGetSteps.tr.join("\n")
  );
  const [touristTipTr, setTouristTipTr] = useState(transit.touristTip.tr);

  const openEditor = () => {
    setCardName(transit.cardName);
    setHasOfficialApp(transit.hasOfficialApp);
    setAppName(transit.appName ?? "");
    setWebsiteUrl(transit.websiteUrl ?? "");
    setContactlessBankCard(transit.contactlessBankCard);
    setCashOnMinibus(transit.cashOnMinibus);
    setWhereToBuyTr(transit.whereToBuy.tr);
    setStepsTrText(transit.howToGetSteps.tr.join("\n"));
    setTouristTipTr(transit.touristTip.tr);
    setIsEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = cardName.trim();
    if (!cleanName) return;

    const cleanSteps = stepsTrText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const normalizedUrl = websiteUrl.trim()
      ? websiteUrl.trim().startsWith("http")
        ? websiteUrl.trim()
        : `https://${websiteUrl.trim()}`
      : undefined;

    const updated: CityTransitCard = {
      cityId: city.id,
      cardName: cleanName,
      hasOfficialApp: hasOfficialApp && Boolean(appName.trim()),
      ...(hasOfficialApp && appName.trim() ? { appName: appName.trim() } : {}),
      ...(normalizedUrl ? { websiteUrl: normalizedUrl } : {}),
      contactlessBankCard,
      cashOnMinibus,
      whereToBuy: {
        tr: whereToBuyTr.trim() || transit.whereToBuy.tr,
        en:
          whereToBuyTr.trim() === transit.whereToBuy.tr
            ? transit.whereToBuy.en
            : whereToBuyTr.trim() || transit.whereToBuy.en,
      },
      howToGetSteps: {
        tr: cleanSteps.length > 0 ? cleanSteps : transit.howToGetSteps.tr,
        en:
          stepsTrText.trim() === transit.howToGetSteps.tr.join("\n").trim()
            ? transit.howToGetSteps.en
            : cleanSteps.length > 0
              ? cleanSteps
              : transit.howToGetSteps.en,
      },
      touristTip: {
        tr: touristTipTr.trim() || transit.touristTip.tr,
        en:
          touristTipTr.trim() === transit.touristTip.tr
            ? transit.touristTip.en
            : touristTipTr.trim() || transit.touristTip.en,
      },
    };

    await onSaveTransit(updated);
    setIsEditing(false);
  };

  const iosSearchUrl = transit.appName
    ? `https://apps.apple.com/tr/search?term=${encodeURIComponent(transit.appName)}`
    : null;
  const androidSearchUrl = transit.appName
    ? `https://play.google.com/store/search?q=${encodeURIComponent(transit.appName)}&c=apps`
    : null;

  const airport = getCityAirportInfo(city.id);
  const rail = getCityRailInfo(city.id);
  const flightUrl = getFlightBookingUrl(airport.iata);
  const trainUrl = getTrainBookingUrl();
  const busUrl = getBusBookingUrl(language);

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-4">
      {/* Top Action Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FA] px-3 py-1 text-[11px] font-bold text-[#1F486B]">
            <CreditCard className="w-3.5 h-3.5" />
            {t(language, {"tr":"Şehir İçi Ulaşım Kartı","en":"City Transit Card","de":"Stadtticket","pl":"Miejska karta transportowa","ru":"Городская проездная карта","nl":"Stads-ov-chipkaart","lt":"Miesto transporto kortelė"})}
          </span>

          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
              <Check className="w-3 h-3" />
              {t(language, {"tr":"Kaydedildi","en":"Saved","de":"Gespeichert","pl":"Zapisane","ru":"Сохранено","nl":"Opgeslagen","lt":"Išsaugota"})}
            </span>
          )}
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => (isEditing ? setIsEditing(false) : openEditor())}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
              isEditing
                ? "bg-[#14212E] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#14212E]"
            }`}
          >
            {isEditing ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>{t(language, {"tr":"Kapat","en":"Close","de":"Schließen","pl":"Zamknij","ru":"Закрыть","nl":"Sluiten","lt":"Uždaryti"})}</span>
              </>
            ) : (
              <>
                <Edit3 className="w-3.5 h-3.5" />
                <span>{t(language, {"tr":"Düzenle","en":"Edit","de":"Bearbeiten","pl":"Edytuj","ru":"Изменить","nl":"Bewerken","lt":"Redaguoti"})}</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Inline Editor Form */}
      {isAdmin && isEditing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border-2 border-[#D95D39]/45 bg-white p-4 shadow-lg space-y-3"
        >
          <h3 className="text-sm font-bold text-[#14212E]">
            {language === "tr"
              ? `${city.name.tr} Ulaşım Kartı Bilgilerini Düzenle`
              : `Edit ${city.name.en} Transit Info`}
          </h3>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Kart / Sistem Adı *","en":"Card Name *","de":"Kartenname *","pl":"Nazwa karty *","ru":"Название карты *","nl":"Kaartnaam *","lt":"Kortelės pavadinimas *"})}
            </label>
            <input
              type="text"
              required
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Resmi Web Sitesi (Opsiyonel)","en":"Official Website (Optional)","de":"Offizielle Website (Optional)","pl":"Oficjalna strona (Opcjonalnie)","ru":"Официальный сайт (Необязательно)","nl":"Officiële website (Optioneel)","lt":"Oficiali svetainė (pasirinktinai)"})}
              </label>
              <input
                type="text"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://ulasim.denizli.bel.tr"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Mobil Uygulama Adı (Varsa)","en":"Mobile App Name (If any)","de":"Name der Mobil-App (falls vorhanden)","pl":"Nazwa aplikacji mobilnej (jeśli jest)","ru":"Название мобильного приложения (если есть)","nl":"Naam mobiele app (indien van toepassing)","lt":"Mobiliosios programėlės pavadinimas (jei yra)"})}
              </label>
              <input
                type="text"
                value={appName}
                onChange={(e) => {
                  setAppName(e.target.value);
                  setHasOfficialApp(Boolean(e.target.value.trim()));
                }}
                placeholder="Örn: Denizli Ulaşım"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={contactlessBankCard}
                onChange={(e) => setContactlessBankCard(e.target.checked)}
                className="h-4 w-4 accent-[#D95D39]"
              />
              {t(language, {"tr":"Temassız banka kartı geçer","en":"Contactless bank card works","de":"Kontaktlose Bankkarte funktioniert","pl":"Działa zbliżeniowa karta bankowa","ru":"Бесконтактные банковские карты работают","nl":"Contactloze bankpas werkt","lt":"Bekontaktė banko kortelė veikia"})}
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={cashOnMinibus}
                onChange={(e) => setCashOnMinibus(e.target.checked)}
                className="h-4 w-4 accent-[#D95D39]"
              />
              {t(language, {"tr":"Minibüs/dolmuşta nakit geçer","en":"Cash on minibuses","de":"Bargeld in Kleinbussen","pl":"Gotówka w minibusach","ru":"Наличные в маршрутках","nl":"Contant geld in minibussen","lt":"Grynieji mikroautobusuose"})}
            </label>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Nereden Alınır?","en":"Where to Buy?","de":"Wo zu kaufen?","pl":"Gdzie kupić?","ru":"Где купить?","nl":"Waar te koop?","lt":"Kur pirkti?"})}
            </label>
            <input
              type="text"
              value={whereToBuyTr}
              onChange={(e) => setWhereToBuyTr(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Adım Adım Nasıl Alınır? (Her satır 1 adım)","en":"Step-by-Step Guide (1 step per line)","de":"Schritt-für-Schritt-Anleitung (1 Schritt pro Zeile)","pl":"Przewodnik krok po kroku (1 krok w linii)","ru":"Пошаговое руководство (1 шаг на строку)","nl":"Stappenplan (1 stap per regel)","lt":"Nuoseklus vadovas (1 žingsnis eilutėje)"})}
            </label>
            <textarea
              rows={4}
              value={stepsTrText}
              onChange={(e) => setStepsTrText(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Turist İpucu","en":"Tourist Tip","de":"Tipp für Touristen","pl":"Wskazówka turystyczna","ru":"Совет туристу","nl":"Reistip","lt":"Turisto patarimas"})}
            </label>
            <input
              type="text"
              value={touristTipTr}
              onChange={(e) => setTouristTipTr(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              {t(language, {"tr":"Vazgeç","en":"Cancel","de":"Abbrechen","pl":"Anuluj","ru":"Отмена","nl":"Annuleren","lt":"Atšaukti"})}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c24d2b] disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t(language, {"tr":"Kaydet","en":"Save","de":"Speichern","pl":"Zapisz","ru":"Сохранить","nl":"Opslaan","lt":"Išsaugoti"})}</span>
            </button>
          </div>
        </form>
      )}

      {/* Visual Transit Smart Card */}
      <div
        className="relative overflow-hidden rounded-3xl p-5 text-white shadow-xl shadow-slate-900/15"
        style={{
          background: `linear-gradient(135deg, #102334 0%, ${city.accentColor} 100%)`,
        }}
      >
        <div className="pointer-events-none absolute -right-8 -bottom-10 h-40 w-40 rounded-full bg-white/10 blur-xl" />

        <div className="relative z-10">
          {/* Card Top Line */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-7 w-9 rounded-md bg-gradient-to-br from-amber-200 to-amber-400/90 border border-amber-100/60 shadow-inner" />
              <Wifi className="w-4 h-4 rotate-90 text-white/80" />
            </div>

            <span className="rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {city.name[language]}
            </span>
          </div>

          {/* Card Name */}
          <div className="mt-5">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
              {t(language, {"tr":"Toplu Taşıma Kartı","en":"Public Transit Pass","de":"ÖPNV-Karte","pl":"Karnet komunikacji miejskiej","ru":"Проездной билет","nl":"OV-kaart","lt":"Viešojo transporto bilietas"})}
            </div>
            <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
              {transit.cardName}
            </h2>
          </div>

          {/* Payment Capabilities Row */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                transit.contactlessBankCard
                  ? "bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-300/40"
                  : "bg-white/12 text-white/85 ring-1 ring-white/20"
              }`}
            >
              <CreditCard className="w-3 h-3" />
              {transit.contactlessBankCard
                ? t(language, {"tr":"Temassız Banka Kartı Geçer","en":"Contactless Bank Card OK","de":"Kontaktlose Bankkarte OK","pl":"Zbliżeniowa karta bankowa OK","ru":"Бесконтактная карта ОК","nl":"Contactloze bankpas OK","lt":"Bekontaktė banko kortelė OK"})
                : t(language, {"tr":"Ulaşım Kartı Gerekli","en":"Transit Card Required","de":"Fahrkarte erforderlich","pl":"Wymagana karta miejska","ru":"Требуется проездная карта","nl":"OV-kaart vereist","lt":"Reikalinga transporto kortelė"})}
            </span>

            {transit.cashOnMinibus && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20">
                <Banknote className="w-3 h-3" />
                {t(language, {"tr":"Minibüslerde Nakit Geçer","en":"Cash on Minibuses","de":"Bargeld in Kleinbussen","pl":"Gotówka w minibusach","ru":"Наличные в маршрутках","nl":"Contant geld in minibussen","lt":"Grynieji mikroautobusuose"})}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Official Online App / Website Links OR No-App Reassurance */}
      {transit.hasOfficialApp || transit.websiteUrl ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E]">
            <Smartphone className="w-4 h-4 text-[#D95D39]" />
            <span>
              {t(language, {"tr":"Resmi Uygulama & İnternet Sitesi","en":"Official App & Website","de":"Offizielle App & Website","pl":"Oficjalna aplikacja i strona","ru":"Официальное приложение и сайт","nl":"Officiële app & website","lt":"Oficiali programėlė ir svetainė"})}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {transit.websiteUrl && (
              <a
                href={transit.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-[#14212E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1f3347]"
              >
                <span className="inline-flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#F4A261]" />
                  <span>
                    {t(language, {"tr":"Resmi Ulaşım Web Sitesini Aç","en":"Open Official Transit Website","de":"Offizielle ÖPNV-Website öffnen","pl":"Otwórz oficjalną stronę transportu","ru":"Открыть официальный сайт транспорта","nl":"Open officiële OV-website","lt":"Atidaryti oficialią transporto svetainę"})}
                  </span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-white/75" />
              </a>
            )}

            {transit.hasOfficialApp && transit.appName && (
              <div className="grid grid-cols-2 gap-2">
                {iosSearchUrl && (
                  <a
                    href={iosSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAF8F5] px-3 py-2.5 text-xs font-bold text-[#14212E] transition hover:border-[#14212E] hover:bg-white"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#D95D39]" />
                    <span className="truncate">
                      App Store ({transit.appName})
                    </span>
                  </a>
                )}
                {androidSearchUrl && (
                  <a
                    href={androidSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAF8F5] px-3 py-2.5 text-xs font-bold text-[#14212E] transition hover:border-[#14212E] hover:bg-white"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="truncate">
                      Google Play ({transit.appName})
                    </span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
          <div className="text-xs leading-relaxed text-amber-950">
            <strong className="block mb-0.5">
              {t(language, {"tr":"Özel mobil uygulama gerekmiyor","en":"No dedicated mobile app required","de":"Keine eigene Mobil-App erforderlich","pl":"Brak dedykowanej aplikacji mobilnej","ru":"Специальное мобильное приложение не требуется","nl":"Geen speciale mobiele app vereist","lt":"Specialios mobiliosios programėlės nereikia"})}
            </strong>
            {language === "tr"
              ? `${city.name.tr} için ayrı bir ulaşım uygulaması indirmenize gerek yok; aşağıdaki adımları izleyerek fiziksel kart veya nakit ile kolayca ulaşım sağlayabilirsiniz.`
              : `No separate transit app is required in ${city.name.en}—follow the steps below to ride smoothly with a local card or cash.`}
          </div>
        </div>
      )}

      {/* Where to Buy */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E]">
          <MapPin className="w-4 h-4 text-[#D95D39]" />
          <span>
            {t(language, {"tr":"Nereden Alınır / Yüklenir?","en":"Where to Buy & Top Up","de":"Wo kaufen & aufladen","pl":"Gdzie kupić i doładować","ru":"Где купить и пополнить","nl":"Waar te koop & opwaarderen","lt":"Kur pirkti ir papildyti"})}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
          {transit.whereToBuy[language]}
        </p>
      </div>

      {/* Step-by-Step Guide */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          {t(language, {"tr":"Adım Adım Nasıl Kullanılır?","en":"How to Get & Use Step-by-Step","de":"Beschaffung & Nutzung Schritt für Schritt","pl":"Jak zdobyć i używać krok po kroku","ru":"Как получить и использовать по шагам","nl":"Stap-voor-stap verkrijgen & gebruiken","lt":"Kaip gauti ir naudotis žingsnis po žingsnio"})}
        </h3>
        <ol className="space-y-2.5">
          {(transit.howToGetSteps[language] || transit.howToGetSteps.en || transit.howToGetSteps.tr).map((step, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[13px]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDF0EB] text-[11px] font-extrabold text-[#D95D39] mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Local Tourist Tip */}
      <div className="rounded-2xl bg-[#FDF5F0] border border-[#F3D8C8] p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#B84726]">
          <Lightbulb className="w-4 h-4 shrink-0" />
          <span>
            {t(language, {"tr":"Yerel Ulaşım İpucu","en":"Local Transit Tip","de":"Lokaler ÖPNV-Tipp","pl":"Lokalna wskazówka transportowa","ru":"Местный транспортный совет","nl":"Lokale OV-tip","lt":"Vietinis transporto patarimas"})}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#6B3220]">
          {transit.touristTip[language]}
        </p>
      </div>

      {/* Intercity Travel Tickets: Flights · Train · Bus (enabled via NEXT_PUBLIC_ENABLE_AFFILIATES=1) */}
      {process.env.NEXT_PUBLIC_ENABLE_AFFILIATES === "1" && (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#14212E]">
            {language === "tr"
              ? `${city.name.tr} Ulaşım Biletleri`
              : t(language, {
                  tr: `${city.name.tr} Ulaşım Biletleri`,
                  en: `Tickets to ${city.name.en}`,
                  de: `Tickets nach ${city.name.de || city.name.en}`,
                  pl: `Bilety do ${city.name.pl || city.name.en}`,
                  ru: `Билеты в ${city.name.ru || city.name.en}`,
                  nl: `Tickets naar ${city.name.nl || city.name.en}`,
                  lt: `Bilietai į ${city.name.lt || city.name.en}`,
                })}
          </h3>
          <span className="text-[10px] font-semibold text-slate-400">
            {t(language, {
              tr: "Uçak · Tren · Otobüs",
              en: "Flight · Train · Bus",
              de: "Flug · Zug · Bus",
              pl: "Lot · Pociąg · Bus",
              ru: "Авиа · Поезд · Автобус",
              nl: "Vlucht · Trein · Bus",
              lt: "Skrydis · Traukinys · Autobusas",
            })}
          </span>
        </div>

        {/* Flight Ticket Row */}
        <a
          href={flightUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAF8F5] px-3.5 py-3 transition hover:border-[#F56A00]/50 hover:bg-white"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E] group-hover:text-[#D95D39] transition">
              <Plane className="w-3.5 h-3.5 text-[#0077D4] shrink-0" />
              <span>
                {t(language, {
                  tr: "Uçak Bileti Ara",
                  en: "Compare Flights",
                  de: "Flüge vergleichen",
                  pl: "Porównaj loty",
                  ru: "Найти авиабилеты",
                  nl: "Vluchten vergelijken",
                  lt: "Palyginti skrydžius",
                })}
              </span>
              <span className="rounded-md bg-sky-100/80 px-1.5 py-0.5 text-[10px] font-extrabold text-sky-900">
                {airport.iata}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 truncate">
              {airport.isNearby
                ? `${t(language, {
                    tr: "En yakın havalimanı:",
                    en: "Nearest airport:",
                    de: "Nächster Flughafen:",
                    pl: "Najbliższe lotnisko:",
                    ru: "Ближайший аэропорт:",
                    nl: "Dichtstbijzijnde luchthaven:",
                    lt: "Artimiausias oro uostas:",
                  })} ${airport.name}`
                : airport.name}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-bold text-[#D95D39]">
            <span>Aviasales</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>

        {/* Train Ticket Row (shown for YHT, Express & Regional rail cities) */}
        {rail && (
          <a
            href={trainUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAF8F5] px-3.5 py-3 transition hover:border-[#F56A00]/50 hover:bg-white"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E] group-hover:text-[#D95D39] transition">
                <TrainFront className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  {t(language, {
                    tr: "Tren Bileti",
                    en: "Train Tickets",
                    de: "Zugtickets",
                    pl: "Bilety kolejowe",
                    ru: "Ж/д билеты",
                    nl: "Treintickets",
                    lt: "Traukinio bilietai",
                  })}
                </span>
                <span className="rounded-md bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                  {rail.badge[language]}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                {rail.note[language]}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-bold text-[#D95D39]">
              <span>TCDD</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        )}

        {/* Intercity Bus Ticket Row (All 81 provinces) */}
        <a
          href={busUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAF8F5] px-3.5 py-3 transition hover:border-[#F56A00]/50 hover:bg-white"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E] group-hover:text-[#D95D39] transition">
              <Bus className="w-3.5 h-3.5 text-[#F56A00] shrink-0" />
              <span>
                {t(language, {
                  tr: "Otobüs Bileti Ara",
                  en: "Intercity Bus Tickets",
                  de: "Fernbus-Tickets",
                  pl: "Bilety autobusowe",
                  ru: "Билеты на автобус",
                  nl: "Intercity bustickets",
                  lt: "Tarpmiestinių autobusų bilietai",
                })}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 truncate">
              {t(language, {
                tr: "Türkiye'nin tüm şehirlerinden direkt otobüs seferlerini karşılaştır.",
                en: "Compare intercity coaches from across Turkey with instant e-tickets.",
                de: "Vergleiche Fernbusse aus der ganzen Türkei mit Sofort-E-Tickets.",
                pl: "Porównuj połączenia autobusowe z całej Turcji z natychmiastowym e-biletem.",
                ru: "Сравните междугородние автобусы по всей Турции с мгновенным билетом.",
                nl: "Vergelijk intercitybussen door heel Turkije met directe e-tickets.",
                lt: "Palyginkite tarpmiestinius autobusus visoje Turkijoje su e-bilietais.",
              })}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-bold text-[#D95D39]">
            <span>{language === "tr" ? "Obilet" : "Busbud"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>
      )}
    </div>
  );
}
