"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Download,
  ExternalLink,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import {
  clearAllLocalPrivacyData,
  exportUserLocalData,
  PrivacyPreferences,
  readPrivacyPreferences,
  savePrivacyPreferences,
} from "@/lib/consent";
import { ADS_ENABLED } from "@/lib/admob";
import { Language } from "@/types/guide";

interface PrivacyConsentProps {
  language: Language;
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onPreferencesChange: (prefs: PrivacyPreferences) => void;
  onDataErased: () => void;
}

export default function PrivacyConsent({
  language,
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onPreferencesChange,
  onDataErased,
}: PrivacyConsentProps) {
  const [hasDecision, setHasDecision] = useState<boolean>(true);
  const [functionalStorage, setFunctionalStorage] = useState<boolean>(true);
  const [externalMedia, setExternalMedia] = useState<boolean>(true);
  const [personalizedAds, setPersonalizedAds] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    const saved = readPrivacyPreferences();
    if (saved) {
      setHasDecision(true);
      setFunctionalStorage(saved.functionalStorage);
      setExternalMedia(saved.externalMedia);
      setPersonalizedAds(saved.personalizedAds);
      onPreferencesChange(saved);
      return;
    }

    // On iOS native app, Apple's App Tracking Transparency (ATT) prompt is the sole
    // tracking consent flow (Guideline 5.1.1(iv)). Never show a second GDPR tracking
    // banner after ATT; default to non-personalized ads (npa=true) until ATT grants permission.
    import("@capacitor/core")
      .then(({ Capacitor }) => {
        if (Capacitor.getPlatform() === "ios") {
          const iosDefaults = savePrivacyPreferences({
            functionalStorage: true,
            externalMedia: true,
            personalizedAds: false,
          });
          setHasDecision(true);
          setPersonalizedAds(false);
          onPreferencesChange(iosDefaults);
        } else {
          setHasDecision(false);
        }
      })
      .catch(() => {
        setHasDecision(false);
      });
  }, [onPreferencesChange]);

  const applyChoice = (
    functional: boolean,
    external: boolean,
    adsPersonalized: boolean
  ) => {
    const saved = savePrivacyPreferences({
      functionalStorage: functional,
      externalMedia: external,
      personalizedAds: adsPersonalized,
    });
    setFunctionalStorage(saved.functionalStorage);
    setExternalMedia(saved.externalMedia);
    setPersonalizedAds(saved.personalizedAds);
    setHasDecision(true);
    onPreferencesChange(saved);
    if (!functional) {
      onDataErased();
    }
    onCloseModal();
  };

  const handleExportData = () => {
    const payload = exportUserLocalData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "trust-your-local-verilerim.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(
      language === "tr"
        ? "Cihazındaki veriler JSON olarak indirildi."
        : "Your on-device data was downloaded as JSON."
    );
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleEraseAll = () => {
    clearAllLocalPrivacyData();
    onDataErased();
    setFunctionalStorage(false);
    setHasDecision(false);
    setStatusMsg(
      language === "tr"
        ? "Cihazındaki tüm favori, rota ve tercih verileri silindi."
        : "All on-device favorites, routes, and preferences were erased."
    );
    setTimeout(() => setStatusMsg(null), 3500);
  };

  return (
    <>
      {/* First-visit KVKK & GDPR Consent Banner (equal-prominence options, zero dark patterns) */}
      {!hasDecision && !isModalOpen && (
        <div
          className="fixed inset-x-3 sm:inset-x-auto sm:right-5 sm:max-w-md z-[960]"
          style={{ bottom: "calc(0.75rem + var(--admob-banner-height, 0px))" }}
        >
          <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xl shadow-slate-950/20">
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#14212E]">
                {ADS_ENABLED
                  ? language === "tr"
                    ? "Gizlilik & Reklam Tercihleri (KVKK / GDPR)"
                    : "Privacy & Ad Choices (GDPR / KVKK)"
                  : language === "tr"
                    ? "Gizlilik Tercihleri (KVKK / GDPR)"
                    : "Privacy Choices (GDPR / KVKK)"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {ADS_ENABLED
                  ? language === "tr"
                    ? "Favori ve rota kaydı yalnızca cihazında tutulur. Mobil uygulamada ücretsiz hizmet için Google AdMob banner reklamı gösterilir; kişiselleştirilmiş reklamı reddedebilirsin."
                    : "Favorites and routes stay on your device only. The mobile app displays Google AdMob banner ads to stay free; you can opt out of personalized ads anytime."
                  : language === "tr"
                    ? "Favori ve rota kaydı yalnızca kendi cihazında tutulur. Reklam veya takip çerezi kullanılmaz."
                    : "Favorites and trip routes stay on your device only. Zero ads or tracking cookies."}
              </p>
              <a
                href="/privacy"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#D95D39] hover:underline"
              >
                <span>
                  {language === "tr"
                    ? "KVKK Aydınlatma Metni & Gizlilik Politikası"
                    : "Read Full GDPR / KVKK Privacy Notice"}
                </span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => applyChoice(false, true, false)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#14212E] transition hover:bg-slate-50 cursor-pointer"
              >
                {language === "tr" ? "Yalnızca Zorunlu" : "Necessary Only"}
              </button>

              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#14212E] transition hover:bg-slate-50 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{language === "tr" ? "Tercihler" : "Manage"}</span>
              </button>

              <button
                type="button"
                onClick={() => applyChoice(true, true, true)}
                className="rounded-xl bg-[#14212E] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1f3347] cursor-pointer"
              >
                {language === "tr" ? "Tümünü Kabul Et" : "Accept All"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Preferences & KVKK/GDPR Rights Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[990] flex items-center justify-center p-4">
          <div
            onClick={onCloseModal}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />

          <div className="relative z-10 w-full max-w-lg max-h-[88vh] overflow-y-auto custom-scroll rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#14212E]">
                  {language === "tr"
                    ? "KVKK & GDPR Gizlilik Merkezi"
                    : "GDPR & KVKK Privacy Center"}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {language === "tr"
                    ? "Tercihlerini yönet, verilerini indir veya sil"
                    : "Manage consent, export, or erase your data"}
                </p>
              </div>

              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Kapat"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Toggle 1: Strictly Necessary */}
              <div className="rounded-2xl border border-slate-200/80 bg-[#FAF8F5] p-3.5 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#14212E]">
                    {language === "tr"
                      ? "Zorunlu Temel İşlevler"
                      : "Strictly Necessary"}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    {language === "tr"
                      ? "Uygulamanın güvenle çalışması ve gizlilik seçiminin hatırlanması için gereklidir. Reklam veya izleme çerezi içermez."
                      : "Required for core app operation and remembering your privacy choice. Contains zero ad or tracking cookies."}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                  {language === "tr" ? "Her Zaman Aktif" : "Always Active"}
                </span>
              </div>

              {/* Toggle 2: Functional Device Storage */}
              <label className="rounded-2xl border border-slate-200/80 bg-white p-3.5 flex items-start justify-between gap-3 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-[#14212E]">
                    {language === "tr"
                      ? "Cihaz İçi Favori & Rota Kaydı"
                      : "On-Device Favorites & Trip Route Storage"}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    {language === "tr"
                      ? "Favori mekanlarını ve oluşturduğun gezi rotasını yalnızca kendi tarayıcında (localStorage) saklar. Sunucuya gönderilmez."
                      : "Stores your favorite places and custom trip stops locally on your device only. Never sent to our servers."}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={functionalStorage}
                  onChange={(e) => setFunctionalStorage(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D95D39] shrink-0"
                />
              </label>

              {/* Toggle 3: Third-party Map & Photo Services Notice */}
              <label className="rounded-2xl border border-slate-200/80 bg-white p-3.5 flex items-start justify-between gap-3 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-[#14212E]">
                    {language === "tr"
                      ? "Harita & Görsel Servisleri (OSM / Esri / Wikimedia)"
                      : "Map & Media Services (OSM / Esri / Wikimedia)"}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    {language === "tr"
                      ? "İnteraktif harita karoları ve gerçek mekan fotoğrafları açık kaynaklı sağlayıcılardan yüklenir (KVKK m.9 / GDPR bilgilendirmesi)."
                      : "Interactive map tiles and real landmark photos are fetched from open providers (OpenStreetMap, Esri, Wikimedia)."}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={externalMedia}
                  onChange={(e) => setExternalMedia(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D95D39] shrink-0"
                />
              </label>

              {/* Toggle 4: Personalized Mobile Ads (Google AdMob) — shown only when ADS_ENABLED */}
              {ADS_ENABLED && (
                <label className="rounded-2xl border border-slate-200/80 bg-white p-3.5 flex items-start justify-between gap-3 cursor-pointer">
                  <div>
                    <div className="text-xs font-bold text-[#14212E]">
                      {language === "tr"
                        ? "Kişiselleştirilmiş Mobil Reklamlar (Google AdMob)"
                        : "Personalized Mobile Ads (Google AdMob)"}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                      {language === "tr"
                        ? "Kapalı tutarsan mobil uygulamada yalnızca kişiselleştirilmemiş (bağlamsal) reklamlar gösterilir. Web sitesinde reklam gösterilmez."
                        : "When off, the mobile app serves non-personalized ads only. The web version displays no ads."}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={personalizedAds}
                    onChange={(e) => setPersonalizedAds(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#D95D39] shrink-0"
                  />
                </label>
              )}

              {/* KVKK m.11 & GDPR Art. 15-20 Self-Service Rights */}
              <div className="rounded-2xl border border-slate-200/80 bg-[#FAF8F5] p-3.5 space-y-2.5">
                <div className="text-xs font-bold text-[#14212E]">
                  {language === "tr"
                    ? "Veri Hakların (KVKK m.11 & GDPR)"
                    : "Your Data Rights (GDPR Art. 15–20 & KVKK)"}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleExportData}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#14212E] hover:border-slate-300 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#1B6B84]" />
                    <span>
                      {language === "tr"
                        ? "Verilerimi İndir (JSON)"
                        : "Export My Data"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEraseAll}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>
                      {language === "tr"
                        ? "Tüm Verilerimi Sil"
                        : "Erase All My Data"}
                    </span>
                  </button>
                </div>

                {statusMsg && (
                  <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <Check className="w-3.5 h-3.5" />
                    {statusMsg}
                  </p>
                )}
              </div>

              {/* Save / Accept Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                <a
                  href="/privacy"
                  className="text-xs font-bold text-[#D95D39] hover:underline"
                >
                  {language === "tr"
                    ? "Tam Aydınlatma Metnini Oku →"
                    : "Full Privacy Notice →"}
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => applyChoice(false, true, false)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    {language === "tr" ? "Yalnızca Zorunlu" : "Necessary Only"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      applyChoice(
                        functionalStorage,
                        externalMedia,
                        personalizedAds
                      )
                    }
                    className="rounded-xl bg-[#14212E] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1f3347] cursor-pointer"
                  >
                    {language === "tr"
                      ? "Tercihleri Kaydet"
                      : "Save Preferences"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
