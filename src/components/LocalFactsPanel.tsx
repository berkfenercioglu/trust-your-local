"use client";

import { t } from "@/lib/i18n";
import PackerMascot from "./PackerMascot";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Edit3,
  Flame,
  MapPin,
  Plus,
  Save,
  Shuffle,
  Trash2,
  X,
} from "lucide-react";
import { City, Language, LocalFact, Place } from "@/types/guide";
import { hapticTap, nativeShare } from "@/lib/native";

interface LocalFactsPanelProps {
  city: City;
  facts: LocalFact[];
  cityPlaces: Place[];
  language: Language;
  isAdmin: boolean;
  isSaving: boolean;
  saveStatus: "idle" | "saved" | "error";
  onSaveFacts: (updated: LocalFact[]) => Promise<void>;
  onSelectPlace: (place: Place) => void;
}

const TAG_PRESETS = [
  { tr: "Sayılarla Şaşırt", en: "Mind-Blowing Math" },
  { tr: "Antik Sır", en: "Ancient Mystery" },
  { tr: "Kelime Kökeni", en: "Word Origin" },
  { tr: "Gastronomi Kuralı", en: "Foodie Rule" },
  { tr: "Gizli Detay", en: "Hidden Detail" },
  { tr: "Dünya İlki", en: "World First" },
];

interface FactDraft {
  id: string;
  tagTr: string;
  tagEn: string;
  hookTr: string;
  hookEn: string;
  detailTr: string;
  detailEn: string;
  relatedPlaceId: string;
}

function emptyDraft(cityId: string): FactDraft {
  return {
    id: `${cityId}-fact-${Date.now()}`,
    tagTr: "Sayılarla Şaşırt",
    tagEn: "Fun Fact",
    hookTr: "",
    hookEn: "",
    detailTr: "",
    detailEn: "",
    relatedPlaceId: "",
  };
}

export default function LocalFactsPanel({
  city,
  facts,
  cityPlaces,
  language,
  isAdmin,
  isSaving,
  saveStatus,
  onSaveFacts,
  onSelectPlace,
}: LocalFactsPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isManageMode, setIsManageMode] = useState(false);
  const [formMode, setFormMode] = useState<"closed" | "add" | "edit">("closed");
  const [draft, setDraft] = useState<FactDraft>(emptyDraft(city.id));
  const [showEnglish, setShowEnglish] = useState(false);

  const safeIndex = facts.length > 0 ? activeIndex % facts.length : 0;
  const spotlightFact = facts[safeIndex] ?? null;

  const handleNextFact = () => {
    if (facts.length <= 1) return;
    hapticTap("light");
    setActiveIndex((prev) => (prev + 1) % facts.length);
  };

  const getFactTag = (fact: LocalFact, lang: Language) =>
    fact.tag?.[lang] ?? fact.tag?.tr ?? (lang === "tr" ? "Ortam Bilgisi" : "Local Trivia");
  const getFactHook = (fact: LocalFact, lang: Language) =>
    fact.hook?.[lang] ?? fact.hook?.tr ?? "";
  const getFactDetail = (fact: LocalFact, lang: Language) =>
    fact.detail?.[lang] ?? fact.detail?.tr ?? "";

  const handleCopyFact = async (fact: LocalFact) => {
    hapticTap("medium");
    const prefix =
      t(language, {"tr":"Biliyor muydun?","en":"Did you know?","de":"Wussten Sie schon?","pl":"Czy wiesz, że?","ru":"А вы знали?","nl":"Wist je dat?","lt":"Ar žinojote?"});
    const text = `${prefix} ${getFactHook(fact, language)}\n\n${getFactDetail(fact, language)}\n— Trust Your Local (${city.name[language]})`;
    const result = await nativeShare({
      title: `Trust Your Local — ${city.name[language]}`,
      text,
    });
    if (result === "copied" || result === "shared") {
      setCopiedId(fact.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const openAddForm = () => {
    setDraft(emptyDraft(city.id));
    setShowEnglish(false);
    setFormMode("add");
  };

  const openEditFact = (fact: LocalFact) => {
    const tagTr = fact.tag?.tr ?? "";
    const tagEn = fact.tag?.en ?? "";
    const hookTr = fact.hook?.tr ?? "";
    const hookEn = fact.hook?.en ?? "";
    const detailTr = fact.detail?.tr ?? "";
    const detailEn = fact.detail?.en ?? "";
    setDraft({
      id: fact.id,
      tagTr,
      tagEn: tagEn === tagTr ? "" : tagEn,
      hookTr,
      hookEn: hookEn === hookTr ? "" : hookEn,
      detailTr,
      detailEn: detailEn === detailTr ? "" : detailEn,
      relatedPlaceId: fact.relatedPlaceId ?? "",
    });
    setShowEnglish(false);
    setFormMode("edit");
  };

  const handleSaveFact = async (e: React.FormEvent) => {
    e.preventDefault();
    const hookTr = draft.hookTr.trim();
    const detailTr = draft.detailTr.trim();
    const tagTr = draft.tagTr.trim() || "Ortam Bilgisi";
    if (!hookTr || !detailTr) return;

    const newFact: LocalFact = {
      id: draft.id,
      cityId: city.id,
      tag: { tr: tagTr, en: draft.tagEn.trim() || tagTr },
      hook: { tr: hookTr, en: draft.hookEn.trim() || hookTr },
      detail: { tr: detailTr, en: draft.detailEn.trim() || detailTr },
      ...(draft.relatedPlaceId ? { relatedPlaceId: draft.relatedPlaceId } : {}),
    };

    const updated =
      formMode === "add"
        ? [newFact, ...facts]
        : facts.map((f) => (f.id === newFact.id ? newFact : f));

    await onSaveFacts(updated);
    setFormMode("closed");
    if (formMode === "add") setActiveIndex(0);
  };

  const handleDeleteFact = async (factId: string) => {
    const updated = facts.filter((f) => f.id !== factId);
    await onSaveFacts(updated);
    setActiveIndex(0);
  };

  const spotlightRelatedPlace = spotlightFact?.relatedPlaceId
    ? cityPlaces.find((p) => p.id === spotlightFact.relatedPlaceId)
    : undefined;

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 pl-1.5 pr-3.5 py-1 text-xs font-extrabold text-[#C8522E] ring-1 ring-orange-200/80">
            <PackerMascot size={30} />
            {t(language, {"tr":"Packer’la Biliyor muydun?","en":"Did You Know? with Packer","de":"Wusstest du schon? mit Packer","pl":"Czy wiesz, że? z Packerem","ru":"Знаете ли вы? с Пакером","nl":"Wist je dat? met Packer","lt":"Ar žinojote? su Packer"})}
          </span>

          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
              <Check className="w-3 h-3" />
              {t(language, {"tr":"Kaydedildi","en":"Saved","de":"Gespeichert","pl":"Zapisane","ru":"Сохранено","nl":"Opgeslagen","lt":"Išsaugota"})}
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
                {t(language, {"tr":"Bilgi Ekle","en":"Add Fact","de":"Fakt hinzufügen","pl":"Dodaj fakt","ru":"Добавить факт","nl":"Feit toevoegen","lt":"Pridėti faktą"})}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Fact Form */}
      {isAdmin && formMode !== "closed" && (
        <form
          onSubmit={handleSaveFact}
          className="rounded-2xl border-2 border-[#D95D39]/45 bg-white p-4 shadow-lg space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#14212E]">
              {formMode === "add"
                ? language === "tr"
                  ? `${city.name.tr} İçin Yeni Ortam Bilgisi Ekle`
                  : `Add Fun Fact for ${city.name.en}`
                : t(language, {"tr":"Bilgiyi Düzenle","en":"Edit Fact","de":"Fakt bearbeiten","pl":"Edytuj fakt","ru":"Редактировать факт","nl":"Feit bewerken","lt":"Redaguoti faktą"})}
            </h3>
            <button
              type="button"
              onClick={() => setFormMode("closed")}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tag Presets */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
              {t(language, {"tr":"Bilgi Kategorisi","en":"Category Tag","de":"Kategorie-Tag","pl":"Tag kategorii","ru":"Тег категории","nl":"Categorietag","lt":"Kategorijos žyma"})}
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {TAG_PRESETS.map((preset) => {
                const active = draft.tagTr === preset.tr;
                return (
                  <button
                    key={preset.tr}
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        tagTr: preset.tr,
                        tagEn: preset.en,
                      }))
                    }
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#14212E] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {language === "tr" ? preset.tr : preset.en}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={draft.tagTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, tagTr: e.target.value }))
              }
              placeholder="Veya kendi etiketini yaz..."
              className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Vurucu Başlık (İlk Cümle) *","en":"Punchy Hook Headline *","de":"Einprägsame Überschrift *","pl":"Chwytliwy nagłówek *","ru":"Яркий заголовок *","nl":"Pakkende kop *","lt":"Patraukli antraštė *"})}
            </label>
            <input
              type="text"
              required
              value={draft.hookTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, hookTr: e.target.value }))
              }
              placeholder="Örn: Antik çağda şehir nüfusu, tiyatronun 10 katı olarak hesaplanırdı!"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Açıklama / Hikayesi *","en":"Story / Explanation *","de":"Geschichte / Erklärung *","pl":"Historia / Wyjaśnienie *","ru":"История / Объяснение *","nl":"Verhaal / Uitleg *","lt":"Istorija / Paaiškinimas *"})}
            </label>
            <textarea
              rows={3}
              required
              value={draft.detailTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, detailTr: e.target.value }))
              }
              placeholder="Ortamda anlatırken devamını nasıl getirelim?"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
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
                  {p.name[language]}
                </option>
              ))}
            </select>
          </div>

          {/* Optional English */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setShowEnglish((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#14212E] cursor-pointer"
            >
              {showEnglish ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              <span>
                {t(language, {"tr":"İngilizce çeviri ekle (opsiyonel)","en":"English translation (optional)","de":"Englische Übersetzung (optional)","pl":"Tłumaczenie na angielski (opcjonalnie)","ru":"Перевод на английский (необязательно)","nl":"Engelse vertaling (optioneel)","lt":"Angliškas vertimas (nebūtina)"})}
              </span>
            </button>

            {showEnglish && (
              <div className="mt-2 space-y-2 rounded-xl bg-[#FAF8F5] p-3">
                <input
                  type="text"
                  value={draft.hookEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, hookEn: e.target.value }))
                  }
                  placeholder="Punchy hook in English"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
                <textarea
                  rows={2}
                  value={draft.detailEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, detailEn: e.target.value }))
                  }
                  placeholder="Explanation in English"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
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
              <span>{t(language, {"tr":"Bilgiyi Kaydet","en":"Save Fact","de":"Fakt speichern","pl":"Zapisz fakt","ru":"Сохранить факт","nl":"Feit opslaan","lt":"Išsaugoti faktą"})}</span>
            </button>
          </div>
        </form>
      )}

      {/* Interactive Spotlight Flashcard */}
      {spotlightFact ? (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2233] via-[#162F45] to-[#1D3E57] p-5 text-white shadow-xl shadow-slate-900/15">
          {/* Subtle decorative glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F56A00]/20 blur-2xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F56A00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                {getFactTag(spotlightFact, language)}
              </span>
              <span className="text-[11px] font-bold text-white/60">
                {safeIndex + 1} / {facts.length}
              </span>
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold leading-snug text-white">
              “{getFactHook(spotlightFact, language)}”
            </h3>

            <p className="mt-2.5 text-[13px] leading-relaxed text-white/85">
              {getFactDetail(spotlightFact, language)}
            </p>

            {/* Spotlight Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
              {facts.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextFact}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F56A00] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#e06000] active:scale-95 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>
                    {t(language, {"tr":"Başka Bilgi Çek","en":"Next Fact","de":"Nächster Fakt","pl":"Następny fakt","ru":"Следующий факт","nl":"Volgend feit","lt":"Kitas faktas"})}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleCopyFact(spotlightFact)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 px-3 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                {copiedId === spotlightFact.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>
                      {t(language, {"tr":"Kopyalandı!","en":"Copied!","de":"Kopiert!","pl":"Skopiowano!","ru":"Скопировано!","nl":"Gekopieerd!","lt":"Nukopijuota!"})}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {t(language, {"tr":"Kopyala","en":"Copy","de":"Kopieren","pl":"Kopiuj","ru":"Копировать","nl":"Kopiëren","lt":"Kopijuoti"})}
                    </span>
                  </>
                )}
              </button>

              {spotlightRelatedPlace && (
                <button
                  type="button"
                  onClick={() => onSelectPlace(spotlightRelatedPlace)}
                  className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-amber-200 transition hover:bg-white/20 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="max-w-[140px] truncate">
                    {spotlightRelatedPlace.name[language]}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-bold text-[#14212E]">
            {t(language, {"tr":"Bu şehir için henüz ortam bilgisi eklenmemiş.","en":"No fun facts added for this city yet.","de":"Für diese Stadt wurden noch keine Fun Facts hinzugefügt.","pl":"Brak ciekawostek dla tego miasta.","ru":"Для этого города пока нет интересных фактов.","nl":"Nog geen leuke weetjes toegevoegd voor deze stad.","lt":"Šiam miestui dar nepridėta jokių įdomių faktų."})}
          </p>
          {isAdmin && (
            <button
              type="button"
              onClick={openAddForm}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {t(language, {"tr":"İlk Bilgiyi Ekle","en":"Add First Fact","de":"Ersten Fakt hinzufügen","pl":"Dodaj pierwszy fakt","ru":"Добавить первый факт","nl":"Eerste feit toevoegen","lt":"Pridėti pirmą faktą"})}
            </button>
          )}
        </div>
      )}

      {/* All Facts List */}
      {facts.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {language === "tr"
                ? `${city.name.tr} Bilgi Kartları (${facts.length})`
                : `All ${city.name.en} Facts (${facts.length})`}
            </h4>
          </div>

          {facts.map((fact, idx) => {
            const isSpotlight = idx === safeIndex;
            return (
              <article
                key={fact.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl border p-3.5 transition cursor-pointer ${
                  isSpotlight
                    ? "border-[#F56A00]/60 bg-orange-50/40 ring-1 ring-[#F56A00]/20"
                    : "border-slate-200/80 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {getFactTag(fact, language)}
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    {isAdmin && isManageMode ? (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditFact(fact);
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFact(fact.id);
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyFact(fact);
                        }}
                        title={t(language, {"tr":"Kopyala","en":"Copy","de":"Kopieren","pl":"Kopiuj","ru":"Копировать","nl":"Kopiëren","lt":"Kopijuoti"})}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#14212E] cursor-pointer"
                      >
                        {copiedId === fact.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <h5 className="mt-1.5 text-[13px] font-bold text-[#14212E] leading-snug">
                  {getFactHook(fact, language)}
                </h5>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {getFactDetail(fact, language)}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
