"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Edit3,
  MapPin,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { City, CityHistory, HistoryEra, Language, Place } from "@/types/guide";
import { pickText, t } from "@/lib/i18n";

interface CityHistoryPanelProps {
  city: City;
  history: CityHistory;
  cityPlaces: Place[];
  language: Language;
  isAdmin: boolean;
  isSaving: boolean;
  saveStatus: "idle" | "saved" | "error";
  onSaveHistory: (updated: CityHistory) => Promise<void>;
  onSelectPlace: (place: Place) => void;
}

interface EraDraft {
  id: string;
  periodTr: string;
  periodEn: string;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  highlightTr: string;
  highlightEn: string;
  relatedPlaceId: string;
}

function emptyDraft(): EraDraft {
  return {
    id: `era-${Date.now()}`,
    periodTr: "",
    periodEn: "",
    titleTr: "",
    titleEn: "",
    summaryTr: "",
    summaryEn: "",
    highlightTr: "",
    highlightEn: "",
    relatedPlaceId: "",
  };
}

function eraToDraft(era: HistoryEra): EraDraft {
  return {
    id: era.id,
    periodTr: era.period.tr,
    periodEn: era.period.en === era.period.tr ? "" : era.period.en,
    titleTr: era.title.tr,
    titleEn: era.title.en === era.title.tr ? "" : era.title.en,
    summaryTr: era.summary.tr,
    summaryEn: era.summary.en === era.summary.tr ? "" : era.summary.en,
    highlightTr: era.highlight?.tr ?? "",
    highlightEn:
      era.highlight && era.highlight.en !== era.highlight.tr
        ? era.highlight.en
        : "",
    relatedPlaceId: era.relatedPlaceId ?? "",
  };
}

export default function CityHistoryPanel({
  city,
  history,
  cityPlaces,
  language,
  isAdmin,
  isSaving,
  saveStatus,
  onSaveHistory,
  onSelectPlace,
}: CityHistoryPanelProps) {
  const [isEditingIntro, setIsEditingIntro] = useState(false);
  const [introTr, setIntroTr] = useState(history.intro.tr);
  const [introEn, setIntroEn] = useState(history.intro.en);
  const [foundedTr, setFoundedTr] = useState(history.foundedNote.tr);
  const [foundedEn, setFoundedEn] = useState(history.foundedNote.en);

  const [isManageMode, setIsManageMode] = useState(false);
  const [formMode, setFormMode] = useState<"closed" | "add" | "edit">("closed");
  const [draft, setDraft] = useState<EraDraft>(emptyDraft());
  const [showEnglishFields, setShowEnglishFields] = useState(false);

  const openIntroEditor = () => {
    setIntroTr(history.intro.tr);
    setIntroEn(history.intro.en === history.intro.tr ? "" : history.intro.en);
    setFoundedTr(history.foundedNote.tr);
    setFoundedEn(
      history.foundedNote.en === history.foundedNote.tr
        ? ""
        : history.foundedNote.en
    );
    setIsEditingIntro(true);
  };

  const handleSaveIntro = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedIntro = introTr.trim();
    const trimmedFounded = foundedTr.trim();
    if (!trimmedIntro) return;

    await onSaveHistory({
      ...history,
      foundedNote: {
        tr: trimmedFounded || history.foundedNote.tr,
        en: foundedEn.trim() || trimmedFounded || history.foundedNote.en,
      },
      intro: {
        tr: trimmedIntro,
        en: introEn.trim() || trimmedIntro,
      },
    });
    setIsEditingIntro(false);
  };

  const openAddForm = () => {
    setDraft(emptyDraft());
    setShowEnglishFields(false);
    setFormMode("add");
  };

  const openEditEra = (era: HistoryEra) => {
    setDraft(eraToDraft(era));
    setShowEnglishFields(
      Boolean(
        era.title.en !== era.title.tr || era.summary.en !== era.summary.tr
      )
    );
    setFormMode("edit");
  };

  const handleSaveEra = async (e: React.FormEvent) => {
    e.preventDefault();
    const periodTr = draft.periodTr.trim();
    const titleTr = draft.titleTr.trim();
    const summaryTr = draft.summaryTr.trim();
    if (!periodTr || !titleTr || !summaryTr) return;

    const newEra: HistoryEra = {
      id: draft.id,
      period: {
        tr: periodTr,
        en: draft.periodEn.trim() || periodTr,
      },
      title: {
        tr: titleTr,
        en: draft.titleEn.trim() || titleTr,
      },
      summary: {
        tr: summaryTr,
        en: draft.summaryEn.trim() || summaryTr,
      },
      ...(draft.highlightTr.trim()
        ? {
            highlight: {
              tr: draft.highlightTr.trim(),
              en: draft.highlightEn.trim() || draft.highlightTr.trim(),
            },
          }
        : {}),
      ...(draft.relatedPlaceId ? { relatedPlaceId: draft.relatedPlaceId } : {}),
    };

    const updatedEras =
      formMode === "add"
        ? [...history.eras, newEra]
        : history.eras.map((item) => (item.id === newEra.id ? newEra : item));

    await onSaveHistory({
      ...history,
      eras: updatedEras,
    });
    setFormMode("closed");
  };

  const handleDeleteEra = async (eraId: string) => {
    await onSaveHistory({
      ...history,
      eras: history.eras.filter((e) => e.id !== eraId),
    });
  };

  const handleMoveEra = async (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= history.eras.length) return;
    const next = [...history.eras];
    [next[index], next[target]] = [next[target], next[index]];
    await onSaveHistory({
      ...history,
      eras: next,
    });
  };

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-4">
      {/* Action Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF0EB] px-3 py-1 text-[11px] font-bold text-[#B84726]">
            <BookOpen className="w-3.5 h-3.5" />
            {pickText(history.foundedNote, language)}
          </span>

          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
              <Check className="w-3 h-3" />
              {t(language, {"tr":"Kaydedildi","en":"Saved","de":"Gespeichert","pl":"Zapisane","ru":"Сохранено","nl":"Opgeslagen","lt":"Išsaugota"})}
            </span>
          )}
          {saveStatus === "error" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700">
              {t(language, {"tr":"Kayıt hatası","en":"Save error","de":"Speicherfehler","pl":"Błąd zapisu","ru":"Ошибка сохранения","nl":"Opslagfout","lt":"Išsaugojimo klaida"})}
            </span>
          )}
        </div>

        {isAdmin && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsManageMode((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                isManageMode
                  ? "bg-[#14212E] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#14212E]"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>
                {isManageMode
                  ? t(language, {"tr":"Bitti","en":"Done","de":"Fertig","pl":"Gotowe","ru":"Готово","nl":"Klaar","lt":"Atlikta"})
                  : t(language, {"tr":"Düzenle","en":"Edit","de":"Bearbeiten","pl":"Edytuj","ru":"Изменить","nl":"Bewerken","lt":"Redaguoti"})}
              </span>
            </button>

            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex items-center gap-1 rounded-xl bg-[#D95D39] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-[#D95D39]/25 transition hover:bg-[#c24d2b] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>
                {t(language, {"tr":"Tarih Bölümü Ekle","en":"Add History Era","de":"Geschichtsepoche hinzufügen","pl":"Dodaj erę historyczną","ru":"Добавить историческую эпоху","nl":"Historisch tijdperk toevoegen","lt":"Pridėti istorinę erą"})}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* City Historical Overview Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
        {isEditingIntro ? (
          <form onSubmit={handleSaveIntro} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#D95D39]">
                {t(language, {"tr":"Şehir Tarihçesi Girişini Düzenle","en":"Edit History Overview","de":"Geschichtsübersicht bearbeiten","pl":"Edytuj zarys historyczny","ru":"Редактировать обзор истории","nl":"Historisch overzicht bewerken","lt":"Redaguoti istorinę apžvalgą"})}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingIntro(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Kısa Rozet Başlığı","en":"Heritage Tagline","de":"Erbe-Slogan","pl":"Hasło dziedzictwa","ru":"Слоган наследия","nl":"Erfgoed-slogan","lt":"Paveldo šūkis"})}
              </label>
              <input
                type="text"
                value={foundedTr}
                onChange={(e) => setFoundedTr(e.target.value)}
                placeholder="Örn: 6.000+ Yıllık Uygarlık Mirası"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Giriş Paragrafı (TR)","en":"Overview (TR)","de":"Übersicht (TR)","pl":"Przegląd (TR)","ru":"Обзор (TR)","nl":"Overzicht (TR)","lt":"Apžvalga (TR)"})}
              </label>
              <textarea
                rows={4}
                required
                value={introTr}
                onChange={(e) => setIntroTr(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                {t(language, {"tr":"İngilizce Giriş (Opsiyonel)","en":"English Overview (Optional)","de":"Englische Übersicht (Optional)","pl":"Angielski przegląd (Opcjonalnie)","ru":"Обзор на английском (Необязательно)","nl":"Engels overzicht (Optioneel)","lt":"Angliška apžvalga (pasirinktinai)"})}
              </label>
              <textarea
                rows={2}
                value={introEn}
                onChange={(e) => setIntroEn(e.target.value)}
                placeholder="Boş bırakırsanız Türkçe metin kullanılır"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditingIntro(false)}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                {t(language, {"tr":"Vazgeç","en":"Cancel","de":"Abbrechen","pl":"Anuluj","ru":"Отмена","nl":"Annuleren","lt":"Atšaukti"})}
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#14212E] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#22364a] disabled:opacity-50 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                {t(language, {"tr":"Kaydet","en":"Save","de":"Speichern","pl":"Zapisz","ru":"Сохранить","nl":"Opslaan","lt":"Išsaugoti"})}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#14212E]">
                {language === "tr"
                  ? `${city.name.tr} Tarihine Yolculuk`
                  : `History of ${city.name.en}`}
              </h2>
              {isAdmin && isManageMode && (
                <button
                  type="button"
                  onClick={openIntroEditor}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  {t(language, {"tr":"Metni Düzenle","en":"Edit Intro","de":"Intro bearbeiten","pl":"Edytuj wstęp","ru":"Редактировать интро","nl":"Intro bewerken","lt":"Redaguoti įvadą"})}
                </button>
              )}
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              {pickText(history.intro, language)}
            </p>
          </>
        )}
      </div>

      {/* Add / Edit Era Form */}
      {isAdmin && formMode !== "closed" && (
        <form
          onSubmit={handleSaveEra}
          className="rounded-2xl border-2 border-[#D95D39]/40 bg-white p-4 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#14212E]">
              {formMode === "add"
                ? language === "tr"
                  ? `${city.name.tr} İçin Yeni Tarih Dönemi Ekle`
                  : `Add New Historical Era for ${city.name.en}`
                : t(language, {"tr":"Tarih Dönemini Düzenle","en":"Edit Historical Era","de":"Historische Epoche bearbeiten","pl":"Edytuj erę historyczną","ru":"Редактировать историческую эпоху","nl":"Historisch tijdperk bewerken","lt":"Redaguoti istorinę erpą"})}
            </h3>
            <button
              type="button"
              onClick={() => setFormMode("closed")}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Dönem / Yıllar *","en":"Period / Years *","de":"Zeitraum / Jahre *","pl":"Okres / Lata *","ru":"Период / Годы *","nl":"Periode / Jaren *","lt":"Laikotarpis / Metai *"})}
              </label>
              <input
                type="text"
                required
                value={draft.periodTr}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, periodTr: e.target.value }))
                }
                placeholder="Örn: 1919 – 1922 veya 13. Yüzyıl"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                {t(language, {"tr":"Haritadaki İlgili Mekan (Opsiyonel)","en":"Related Map Spot (Optional)","de":"Verknüpfter Kartenpunkt (Optional)","pl":"Powiązane miejsce na mapie (Opcjonalnie)","ru":"Связанная точка на карте (Необязательно)","nl":"Gekoppelde kaartlocatie (Optioneel)","lt":"Susijęs žemėlapio taškas (pasirinktinai)"})}
              </label>
              <select
                value={draft.relatedPlaceId}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, relatedPlaceId: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
              >
                <option value="">
                  {t(language, {"tr":"— Bağlantı yok —","en":"— None —","de":"— Keine —","pl":"— Brak —","ru":"— Нет —","nl":"— Geen —","lt":"— Nėra —"})}
                </option>
                {cityPlaces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {pickText(p.name, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Dönem Başlığı *","en":"Era Title *","de":"Epochentitel *","pl":"Tytuł ery *","ru":"Название эпохи *","nl":"Titel tijdperk *","lt":"Eros pavadinimas *"})}
            </label>
            <input
              type="text"
              required
              value={draft.titleTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, titleTr: e.target.value }))
              }
              placeholder="Örn: Milli Mücadele’de Denizli ve Müftü Ahmet Hulusi Efendi"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Tarihçe Anlatımı *","en":"Historical Story *","de":"Historische Geschichte *","pl":"Historia historyczna *","ru":"Исторический рассказ *","nl":"Historisch verhaal *","lt":"Istorinė pasakojimas *"})}
            </label>
            <textarea
              rows={4}
              required
              value={draft.summaryTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, summaryTr: e.target.value }))
              }
              placeholder="Bu dönemde şehirde neler yaşandı, turistlerin bilmesi gereken önemli detaylar neler?"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Öne Çıkan Tarihi Not / Biliyor muydunuz? (Opsiyonel)","en":"Highlight / Fun Fact (Optional)","de":"Highlight / Fun Fact (Optional)","pl":"Ciekawostka / Hit (Opcjonalnie)","ru":"Факт / Изюминка (Необязательно)","nl":"Highlight / Weetje (Optioneel)","lt":"Svarbiausia / Įdomus faktas (pasirinktinai)"})}
            </label>
            <input
              type="text"
              value={draft.highlightTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, highlightTr: e.target.value }))
              }
              placeholder="Örn: 15 Mayıs 1919'da Bayramyeri Meydanı'nda Ege'nin ilk direniş mitingi yapıldı."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          {/* Optional English Translation Accordion */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setShowEnglishFields((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#14212E] cursor-pointer"
            >
              {showEnglishFields ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              <span>
                {t(language, {"tr":"İngilizce çeviri ekle (opsiyonel — boş bırakılabilir)","en":"English translation fields (optional)","de":"Englische Übersetzungsfelder (optional)","pl":"Pola tłumaczenia na angielski (opcjonalnie)","ru":"Поля перевода на английский (необязательно)","nl":"Engelse vertaalvelden (optioneel)","lt":"Anglų kalbos vertimo laukai (pasirinktinai)"})}
              </span>
            </button>

            {showEnglishFields && (
              <div className="mt-2.5 space-y-2 rounded-xl bg-[#FAF8F5] p-3">
                <input
                  type="text"
                  value={draft.periodEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, periodEn: e.target.value }))
                  }
                  placeholder="Period in English (e.g. 1919 – 1922)"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
                <input
                  type="text"
                  value={draft.titleEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, titleEn: e.target.value }))
                  }
                  placeholder="Title in English"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
                <textarea
                  rows={2}
                  value={draft.summaryEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, summaryEn: e.target.value }))
                  }
                  placeholder="Historical summary in English"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
                <input
                  type="text"
                  value={draft.highlightEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, highlightEn: e.target.value }))
                  }
                  placeholder="Highlight / fun fact in English (optional)"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setFormMode("closed")}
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
              <span>
                {isSaving
                  ? t(language, {"tr":"Kaydediliyor...","en":"Saving...","de":"Speichern...","pl":"Zapisywanie...","ru":"Сохранение...","nl":"Opslaan...","lt":"Saugoma..."})
                  : t(language, {"tr":"Tarihçeye Kaydet","en":"Save to Timeline","de":"Zur Zeitleiste hinzufügen","pl":"Zapisz na osi czasu","ru":"Сохранить на шкалу времени","nl":"Opslaan in tijdlijn","lt":"Išsaugoti laiko juostoje"})}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* Chronological Timeline */}
      <div className="relative pl-5 space-y-4 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#D95D39] before:via-slate-300 before:to-slate-200">
        {history.eras.map((era, idx) => {
          const relatedPlace = era.relatedPlaceId
            ? cityPlaces.find((p) => p.id === era.relatedPlaceId)
            : undefined;

          return (
            <article
              key={era.id}
              className="relative rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition hover:border-slate-300"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[21px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FAF8F5] bg-[#D95D39] shadow-xs" />

              {/* Era Period & Manage Controls */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-lg bg-[#14212E] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
                  {pickText(era.period, language)}
                </span>

                {isAdmin && isManageMode && (
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      disabled={idx === 0 || isSaving}
                      onClick={() => handleMoveEra(idx, "up")}
                      aria-label="Yukarı taşı"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#14212E] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === history.eras.length - 1 || isSaving}
                      onClick={() => handleMoveEra(idx, "down")}
                      aria-label="Aşağı taşı"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#14212E] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditEra(era)}
                      aria-label="Düzenle"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleDeleteEra(era.id)}
                      aria-label="Sil"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Era Title & Narrative */}
              <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#14212E] leading-snug">
                {pickText(era.title, language)}
              </h3>

              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                {pickText(era.summary, language)}
              </p>

              {/* Optional Highlight Box */}
              {era.highlight && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/80 border border-amber-200/60 px-3 py-2 text-xs text-amber-950">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-600 mt-0.5" />
                  <span className="leading-snug">{pickText(era.highlight, language)}</span>
                </div>
              )}

              {/* Optional Map Jump Pill */}
              {relatedPlace && (
                <div className="mt-3 pt-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectPlace(relatedPlace)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FA] px-3 py-1 text-[11px] font-bold text-[#1F486B] transition hover:bg-[#D8E9F7] cursor-pointer"
                  >
                    <MapPin className="w-3 h-3 text-[#D95D39]" />
                    <span>
                      {language === "tr"
                        ? `Haritada Gör: ${relatedPlace.name.tr}`
                        : `View on Map: ${relatedPlace.name.en}`}
                    </span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
