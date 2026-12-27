"use client";

import { t } from "@/lib/i18n";
import { useState } from "react";
import {
  Award,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Edit3,
  Landmark,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  Utensils,
  X,
} from "lucide-react";
import { City, DishType, Language, LocalDish } from "@/types/guide";
import { getDishUnescoInfo, getUnescoGastronomyCity } from "@/lib/unesco";

interface CityDishesPanelProps {
  city: City;
  dishes: LocalDish[];
  language: Language;
  isAdmin: boolean;
  isSaving: boolean;
  saveStatus: "idle" | "saved" | "error";
  onSaveDishes: (updated: LocalDish[]) => Promise<void>;
}

const DISH_TYPES: { id: DishType; label: { tr: string; en: string; de: string; pl: string; ru: string; nl: string; lt: string }; color: string; bg: string }[] = [
  { id: "main", label: { tr: "Ana Yemek", en: "Main Dish", de: "Hauptgericht", pl: "Danie główne", ru: "Основное", nl: "Hoofdgerecht", lt: "Pagrindinis" }, color: "#B84726", bg: "#FDF0EB" },
  { id: "street", label: { tr: "Sokak Lezzeti", en: "Street Food", de: "Street Food", pl: "Street food", ru: "Стритфуд", nl: "Streetfood", lt: "Gatvės maistas" }, color: "#8E5B0E", bg: "#FDF6E7" },
  { id: "dessert", label: { tr: "Tatlı", en: "Dessert", de: "Dessert", pl: "Deser", ru: "Десерт", nl: "Dessert", lt: "Desertas" }, color: "#7B4B94", bg: "#F5EFF9" },
  { id: "breakfast", label: { tr: "Kahvaltılık", en: "Breakfast", de: "Frühstück", pl: "Śniadanie", ru: "Завтрак", nl: "Ontbijt", lt: "Pusryčiai" }, color: "#1F5D42", bg: "#EBF7F1" },
  { id: "drink", label: { tr: "İçecek", en: "Drink", de: "Getränk", pl: "Napój", ru: "Напиток", nl: "Drankje", lt: "Gėrimas" }, color: "#1F486B", bg: "#EBF3FA" },
];

const DISH_TYPE_MAP = Object.fromEntries(DISH_TYPES.map((d) => [d.id, d])) as Record<
  DishType,
  (typeof DISH_TYPES)[number]
>;

interface DishDraft {
  id: string;
  nameTr: string;
  nameEn: string;
  type: DishType;
  geoIndicated: boolean;
  shortDescTr: string;
  shortDescEn: string;
  howToEatTr: string;
  howToEatEn: string;
  imageUrl: string;
  imageCredit: string;
}

function emptyDraft(cityId: string): DishDraft {
  return {
    id: `${cityId}-dish-${Date.now()}`,
    nameTr: "",
    nameEn: "",
    type: "main",
    geoIndicated: false,
    shortDescTr: "",
    shortDescEn: "",
    howToEatTr: "",
    howToEatEn: "",
    imageUrl: "",
    imageCredit: "",
  };
}

export default function CityDishesPanel({
  city,
  dishes,
  language,
  isAdmin,
  isSaving,
  saveStatus,
  onSaveDishes,
}: CityDishesPanelProps) {
  const [isManageMode, setIsManageMode] = useState(false);
  const [formMode, setFormMode] = useState<"closed" | "add" | "edit">("closed");
  const [draft, setDraft] = useState<DishDraft>(emptyDraft(city.id));
  const [showEnglish, setShowEnglish] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const unescoGastroCity = getUnescoGastronomyCity(city.id);

  const openAddForm = () => {
    setDraft(emptyDraft(city.id));
    setShowEnglish(false);
    setFormMode("add");
  };

  const openEditForm = (dish: LocalDish) => {
    setDraft({
      id: dish.id,
      nameTr: dish.name.tr,
      nameEn: dish.name.en === dish.name.tr ? "" : dish.name.en,
      type: dish.type,
      geoIndicated: Boolean(dish.geoIndicated),
      shortDescTr: dish.shortDesc.tr,
      shortDescEn:
        dish.shortDesc.en === dish.shortDesc.tr ? "" : dish.shortDesc.en,
      howToEatTr: dish.howToEat.tr,
      howToEatEn:
        dish.howToEat.en === dish.howToEat.tr ? "" : dish.howToEat.en,
      imageUrl: dish.imageUrl ?? "",
      imageCredit: dish.imageCredit ?? "",
    });
    setShowEnglish(false);
    setFormMode("edit");
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setDraft((d) => ({
          ...d,
          imageUrl: data.url,
          imageCredit: d.imageCredit || "Trust Your Local",
        }));
      }
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const nameTr = draft.nameTr.trim();
    const shortDescTr = draft.shortDescTr.trim();
    if (!nameTr || !shortDescTr) return;

    const howToEatTr =
      draft.howToEatTr.trim() ||
      "Yerel mutfaklarda ve şehrin köklü esnaf lokantalarında taze olarak deneyin.";

    const newDish: LocalDish = {
      id: draft.id,
      cityId: city.id,
      name: { tr: nameTr, en: draft.nameEn.trim() || nameTr },
      type: draft.type,
      geoIndicated: draft.geoIndicated,
      shortDesc: {
        tr: shortDescTr,
        en: draft.shortDescEn.trim() || shortDescTr,
      },
      howToEat: {
        tr: howToEatTr,
        en: draft.howToEatEn.trim() || howToEatTr,
      },
      ...(draft.imageUrl.trim() ? { imageUrl: draft.imageUrl.trim() } : {}),
      ...(draft.imageCredit.trim()
        ? { imageCredit: draft.imageCredit.trim() }
        : {}),
    };

    const updated =
      formMode === "add"
        ? [newDish, ...dishes]
        : dishes.map((item) => (item.id === newDish.id ? newDish : item));

    await onSaveDishes(updated);
    setFormMode("closed");
  };

  const handleDelete = async (dishId: string) => {
    await onSaveDishes(dishes.filter((d) => d.id !== dishId));
  };

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200/80">
            <Utensils className="w-3.5 h-3.5 text-[#D95D39]" />
            {language === "tr"
              ? `${city.name.tr}’de Ne Yenir?`
              : `What to Eat in ${city.name.en}`}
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
              <span>{t(language, {"tr":"Yemek Ekle","en":"Add Dish","de":"Gericht hinzufügen","pl":"Dodaj danie","ru":"Добавить блюдо","nl":"Gerecht toevoegen","lt":"Pridėti patiekalą"})}</span>
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Dish Form */}
      {isAdmin && formMode !== "closed" && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border-2 border-[#D95D39]/45 bg-white p-4 shadow-lg space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#14212E]">
              {formMode === "add"
                ? language === "tr"
                  ? `${city.name.tr} İçin Yöresel Lezzet Ekle`
                  : `Add Famous Dish for ${city.name.en}`
                : t(language, {"tr":"Yemek Bilgisini Düzenle","en":"Edit Dish","de":"Gericht bearbeiten","pl":"Edytuj danie","ru":"Редактировать блюдо","nl":"Gerecht bewerken","lt":"Redaguoti patiekalą"})}
            </h3>
            <button
              type="button"
              onClick={() => setFormMode("closed")}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Yemek / Lezzet Adı *","en":"Dish Name *","de":"Name des Gerichts *","pl":"Nazwa dania *","ru":"Название блюда *","nl":"Naam gerecht *","lt":"Patiekalo pavadinimas *"})}
            </label>
            <input
              type="text"
              required
              value={draft.nameTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, nameTr: e.target.value }))
              }
              placeholder="Örn: Denizli Tandır Kebabı"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          {/* Type Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
              {t(language, {"tr":"Tür","en":"Type","de":"Typ","pl":"Typ","ru":"Тип","nl":"Type","lt":"Tipas"})}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {DISH_TYPES.map((t) => {
                const active = draft.type === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDraft((d) => ({ ...d, type: t.id }))}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#14212E] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {t.label[language]}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-amber-900 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.geoIndicated}
              onChange={(e) =>
                setDraft((d) => ({ ...d, geoIndicated: e.target.checked }))
              }
              className="h-4 w-4 accent-[#D95D39]"
            />
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {t(language, {"tr":"Coğrafi İşaretli Ürün","en":"Geographical Indication Protected","de":"Geschützte geografische Angabe","pl":"Chronione Oznaczenie Geograficzne","ru":"Защищенное географическое указание","nl":"Beschermde geografische aanduiding","lt":"Saugoma geografinė nuoroda"})}
            </span>
          </label>

          {/* Real Photo Upload / URL */}
          <div className="rounded-xl bg-[#FAF8F5] border border-slate-200/80 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#14212E]">
                <Camera className="w-3.5 h-3.5 text-[#D95D39]" />
                {t(language, {"tr":"Gerçek Yemek Fotoğrafı","en":"Dish Photo","de":"Foto des Gerichts","pl":"Zdjęcie dania","ru":"Фото блюда","nl":"Foto van gerecht","lt":"Patiekalo nuotrauka"})}
              </span>
              <label className="inline-flex items-center gap-1 rounded-lg bg-[#14212E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1f3347] cursor-pointer">
                <Upload className="w-3 h-3" />
                <span>
                  {isUploading
                    ? t(language, {"tr":"Yükleniyor...","en":"Uploading...","de":"Wird hochgeladen...","pl":"Przesyłanie...","ru":"Загрузка...","nl":"Uploaden...","lt":"Įkeliama..."})
                    : t(language, {"tr":"Fotoğraf Yükle","en":"Upload","de":"Hochladen","pl":"Prześlij","ru":"Загрузить","nl":"Uploaden","lt":"Įkelti"})}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            </div>
            <input
              type="text"
              value={draft.imageUrl}
              onChange={(e) =>
                setDraft((d) => ({ ...d, imageUrl: e.target.value }))
              }
              placeholder="Veya fotoğraf URL'si yapıştır (https://...)"
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Nedir / Neden Meşhur? *","en":"What is it & Why Famous? *","de":"Was ist es & Warum berühmt? *","pl":"Co to jest i dlaczego słynne? *","ru":"Что это и почему знаменито? *","nl":"Wat is het & Waarom beroemd? *","lt":"Kas tai ir kuo garsėja? *"})}
            </label>
            <textarea
              rows={2}
              required
              value={draft.shortDescTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, shortDescTr: e.target.value }))
              }
              placeholder="İçeriğini ve bu şehre özgü yapan özelliğini kısaca anlatın..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {t(language, {"tr":"Nasıl Yenir? (Yerel Ritüel)","en":"How Locals Eat It","de":"Wie Einheimische es essen","pl":"Jak jedzą to lokalni mieszkańcy","ru":"Как это едят местные","nl":"Hoe de lokale bevolking het eet","lt":"Kaip tai valgo vietiniai"})}
            </label>
            <input
              type="text"
              value={draft.howToEatTr}
              onChange={(e) =>
                setDraft((d) => ({ ...d, howToEatTr: e.target.value }))
              }
              placeholder="Örn: Çatal-bıçaksız elle, yanında yayık ayranı ve soğanla yenir..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
            />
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
                  value={draft.nameEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, nameEn: e.target.value }))
                  }
                  placeholder="Dish name in English"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
                />
                <textarea
                  rows={2}
                  value={draft.shortDescEn}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, shortDescEn: e.target.value }))
                  }
                  placeholder="Short description in English"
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
              <span>{t(language, {"tr":"Kaydet","en":"Save Dish","de":"Gericht speichern","pl":"Zapisz danie","ru":"Сохранить блюдо","nl":"Gerecht opslaan","lt":"Išsaugoti patiekalą"})}</span>
            </button>
          </div>
        </form>
      )}

      {/* UNESCO Creative City of Gastronomy Banner */}
      {unescoGastroCity && (
        <div className="rounded-2xl bg-gradient-to-br from-[#0077D4] to-[#0B4F8A] p-4 text-white shadow-md shadow-[#0077D4]/20 ring-1 ring-white/15">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <Landmark className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold tracking-wide">
                {unescoGastroCity.title[language]}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-sky-100">
                {unescoGastroCity.subtitle[language]}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Famous Dishes Cards */}
      {dishes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-bold text-[#14212E]">
            {t(language, {"tr":"Bu şehir için henüz yemek eklenmemiş.","en":"No famous dishes added yet.","de":"Noch keine berühmten Gerichte hinzugefügt.","pl":"Nie dodano jeszcze słynnych dań.","ru":"Знаменитые блюда еще не добавлены.","nl":"Nog geen beroemde gerechten toegevoegd.","lt":"Garsių patiekalų dar nepridėta."})}
          </p>
          {isAdmin && (
            <button
              type="button"
              onClick={openAddForm}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {t(language, {"tr":"İlk Yemeği Ekle","en":"Add First Dish","de":"Erstes Gericht hinzufügen","pl":"Dodaj pierwsze danie","ru":"Добавить первое блюдо","nl":"Eerste gerecht toevoegen","lt":"Pridėti pirmą patiekalą"})}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {dishes.map((dish) => {
            const typeMeta = DISH_TYPE_MAP[dish.type] ?? DISH_TYPES[0];
            const showImg = Boolean(dish.imageUrl) && !brokenImages[dish.id];
            const dishUnesco = getDishUnescoInfo(dish, city.id);

            return (
              <article
                key={dish.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs transition hover:border-slate-300 hover:shadow-md"
              >
                {showImg && (
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <img
                      src={dish.imageUrl}
                      alt={dish.name[language]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [dish.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span
                        className="rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.94)",
                          color: typeMeta.color,
                        }}
                      >
                        {typeMeta.label[language]}
                      </span>

                      {dish.geoIndicated && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-[10px] font-extrabold text-[#14212E] shadow-sm">
                          <Award className="w-3 h-3" />
                          {t(language, {"tr":"Coğrafi İşaretli","en":"Protected Origin","de":"Geschützter Ursprung","pl":"Chronione pochodzenie","ru":"Защищенное происхождение","nl":"Beschermde oorsprong","lt":"Saugoma kilmė"})}
                        </span>
                      )}

                      {dishUnesco && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0077D4]/95 px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm ring-1 ring-white/25">
                          <Landmark className="w-3 h-3" />
                          {dishUnesco.label[language]}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {!showImg && (
                        <div className="mb-2 flex flex-wrap gap-1.5">
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                            style={{
                              backgroundColor: typeMeta.bg,
                              color: typeMeta.color,
                            }}
                          >
                            {typeMeta.label[language]}
                          </span>
                          {dish.geoIndicated && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200/70">
                              <Award className="w-3 h-3 text-amber-600" />
                              {t(language, {"tr":"Coğrafi İşaretli","en":"Protected Origin","de":"Geschützter Ursprung","pl":"Chronione pochodzenie","ru":"Защищенное происхождение","nl":"Beschermde oorsprong","lt":"Saugoma kilmė"})}
                            </span>
                          )}
                          {dishUnesco && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#0077D4] px-2 py-0.5 text-[10px] font-bold text-white">
                              <Landmark className="w-3 h-3" />
                              {dishUnesco.label[language]}
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[#14212E] leading-snug">
                        {dish.name[language]}
                      </h3>
                    </div>

                    {isAdmin && isManageMode && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditForm(dish)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(dish.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                    {dish.shortDesc[language]}
                  </p>

                  {/* How locals eat it */}
                  <div className="mt-3 rounded-xl bg-[#FDF5F0] border border-[#F3D8C8] px-3 py-2 text-xs text-[#6B3220] flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#D95D39] mt-0.5" />
                    <span className="leading-snug">
                      <strong className="text-[#B84726]">
                        {t(language, {"tr":"Nasıl yenir: ","en":"How to eat: ","de":"So wird es gegessen: ","pl":"Jak jeść: ","ru":"Как есть: ","nl":"Hoe te eten: ","lt":"Kaip valgyti: "})}
                      </strong>
                      {dish.howToEat[language]}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
