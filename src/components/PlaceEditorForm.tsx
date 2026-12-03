"use client";

import { useEffect, useState } from "react";
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Crosshair,
  MapPin,
  Save,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/cities";
import { CategoryId, City, Language, Place } from "@/types/guide";
import { CategoryIcon } from "./CategoryIcon";

type PlaceCategory = Exclude<CategoryId, "all">;

interface PlaceEditorFormProps {
  mode: "add" | "edit";
  city: City;
  initialPlace?: Place | null;
  pickedCoords: [number, number] | null;
  isPickingLocation: boolean;
  isSaving: boolean;
  language: Language;
  onStartPickLocation: () => void;
  onStopPickLocation: () => void;
  onSave: (place: Place) => Promise<void>;
  onCancel: () => void;
}

const EDITABLE_CATEGORIES = CATEGORIES.filter(
  (c): c is (typeof CATEGORIES)[number] & { id: PlaceCategory } =>
    c.id !== "all"
);

export default function PlaceEditorForm({
  mode,
  city,
  initialPlace,
  pickedCoords,
  isPickingLocation,
  isSaving,
  language,
  onStartPickLocation,
  onStopPickLocation,
  onSave,
  onCancel,
}: PlaceEditorFormProps) {
  const [nameTr, setNameTr] = useState(initialPlace?.name.tr ?? "");
  const [nameEn, setNameEn] = useState(
    initialPlace && initialPlace.name.en !== initialPlace.name.tr
      ? initialPlace.name.en
      : ""
  );
  const [category, setCategory] = useState<PlaceCategory>(
    initialPlace?.category ?? "historical"
  );
  const [neighborhood, setNeighborhood] = useState(
    initialPlace?.neighborhood ?? city.name.tr
  );
  const [latStr, setLatStr] = useState(
    String(initialPlace?.lat ?? city.center[0])
  );
  const [lngStr, setLngStr] = useState(
    String(initialPlace?.lng ?? city.center[1])
  );
  const [shortDescTr, setShortDescTr] = useState(
    initialPlace?.shortDesc.tr ?? ""
  );
  const [shortDescEn, setShortDescEn] = useState(
    initialPlace && initialPlace.shortDesc.en !== initialPlace.shortDesc.tr
      ? initialPlace.shortDesc.en
      : ""
  );
  const [descriptionTr, setDescriptionTr] = useState(
    initialPlace?.description.tr ?? ""
  );
  const [descriptionEn, setDescriptionEn] = useState(
    initialPlace && initialPlace.description.en !== initialPlace.description.tr
      ? initialPlace.description.en
      : ""
  );
  const [insiderTipTr, setInsiderTipTr] = useState(
    initialPlace?.insiderTip.tr ?? ""
  );
  const [insiderTipEn, setInsiderTipEn] = useState(
    initialPlace && initialPlace.insiderTip.en !== initialPlace.insiderTip.tr
      ? initialPlace.insiderTip.en
      : ""
  );
  const [priceLevel, setPriceLevel] = useState<Place["priceLevel"]>(
    initialPlace?.priceLevel ?? "free"
  );
  const [entryFeeTr, setEntryFeeTr] = useState(
    initialPlace?.entryFee.tr ?? "Ücretsiz Giriş"
  );
  const [entryFeeEn, setEntryFeeEn] = useState(
    initialPlace && initialPlace.entryFee.en !== initialPlace.entryFee.tr
      ? initialPlace.entryFee.en
      : ""
  );
  const [hours, setHours] = useState(initialPlace?.hours ?? "09:00 – 19:00");
  const [durationMinutes, setDurationMinutes] = useState(
    String(initialPlace?.durationMinutes ?? 60)
  );
  const [tagsTr, setTagsTr] = useState(
    initialPlace?.tags.tr.join(", ") ?? `${city.name.tr}, Yerel Öneri`
  );
  const [imageUrl, setImageUrl] = useState(initialPlace?.imageUrl ?? "");
  const [imageCredit, setImageCredit] = useState(
    initialPlace?.imageCredit ?? ""
  );
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [mustSee, setMustSee] = useState(Boolean(initialPlace?.mustSee));
  const [showEnglish, setShowEnglish] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
        if (!imageCredit.trim()) {
          setImageCredit("Trust Your Local");
        }
      }
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = "";
    }
  };

  // Sync picked coordinates from interactive map click
  useEffect(() => {
    if (pickedCoords) {
      setLatStr(pickedCoords[0].toFixed(5));
      setLngStr(pickedCoords[1].toFixed(5));
    }
  }, [pickedCoords]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameTr.trim();
    const cleanShort = shortDescTr.trim();
    const lat = Number.parseFloat(latStr.replace(",", "."));
    const lng = Number.parseFloat(lngStr.replace(",", "."));

    if (!cleanName || !cleanShort || Number.isNaN(lat) || Number.isNaN(lng)) {
      return;
    }

    const cleanDescTr = descriptionTr.trim() || cleanShort;
    const cleanTipTr =
      insiderTipTr.trim() ||
      "Yerel öneri: Sakin bir deneyim için sabah veya gün batımı saatlerini tercih edin.";
    const cleanEntryTr = entryFeeTr.trim() || "Ücretsiz Giriş";
    const parsedTagsTr = tagsTr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const finalTagsTr =
      parsedTagsTr.length > 0 ? parsedTagsTr : [city.name.tr, "Yerel"];

    const place: Place = {
      id: initialPlace?.id ?? `${city.id}-${Date.now()}`,
      cityId: city.id,
      name: {
        tr: cleanName,
        en: nameEn.trim() || cleanName,
      },
      category,
      neighborhood: neighborhood.trim() || city.name.tr,
      lat,
      lng,
      rating: initialPlace?.rating ?? 4.8,
      reviewCount: initialPlace?.reviewCount ?? 150,
      priceLevel,
      entryFee: {
        tr: cleanEntryTr,
        en: entryFeeEn.trim() || cleanEntryTr,
      },
      hours: hours.trim() || "09:00 – 19:00",
      durationMinutes: Math.max(15, Number.parseInt(durationMinutes, 10) || 60),
      shortDesc: {
        tr: cleanShort,
        en: shortDescEn.trim() || cleanShort,
      },
      description: {
        tr: cleanDescTr,
        en: descriptionEn.trim() || shortDescEn.trim() || cleanDescTr,
      },
      insiderTip: {
        tr: cleanTipTr,
        en: insiderTipEn.trim() || cleanTipTr,
      },
      ...(imageUrl.trim() ? { imageUrl: imageUrl.trim() } : {}),
      ...(imageCredit.trim() ? { imageCredit: imageCredit.trim() } : {}),
      tags: {
        tr: finalTagsTr,
        en: finalTagsTr,
      },
      mustSee,
    };

    onStopPickLocation();
    await onSave(place);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-2 border-[#D95D39]/45 bg-white p-4 shadow-lg space-y-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div>
          <h3 className="text-sm font-bold text-[#14212E]">
            {mode === "add"
              ? language === "tr"
                ? `${city.name.tr} İçin Yeni Mekan Ekle`
                : `Add New Place in ${city.name.en}`
              : language === "tr"
                ? "Mekan Bilgilerini Düzenle"
                : "Edit Place"}
          </h3>
          <p className="text-[11px] text-slate-500">
            {language === "tr"
              ? "Değişiklikler projeye kalıcı olarak kaydedilir."
              : "Changes are saved permanently to the project."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onStopPickLocation();
            onCancel();
          }}
          className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Name & Neighborhood */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Mekan Adı *" : "Place Name *"}
          </label>
          <input
            type="text"
            required
            value={nameTr}
            onChange={(e) => setNameTr(e.target.value)}
            placeholder="Örn: Tripolis Antik Kenti"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Semt / İlçe" : "District / Area"}
          </label>
          <input
            type="text"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            placeholder={`Örn: Buldan / ${city.name.tr}`}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
          {language === "tr" ? "Kategori *" : "Category *"}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {EDITABLE_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  active
                    ? "text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
                style={active ? { backgroundColor: cat.color } : undefined}
              >
                <CategoryIcon category={cat.id} className="w-3 h-3" />
                {cat.label[language]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Coordinate Picker Box */}
      <div className="rounded-xl bg-[#FAF8F5] border border-slate-200/80 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#14212E]">
            <MapPin className="w-3.5 h-3.5 text-[#D95D39]" />
            {language === "tr" ? "Harita Konumu" : "Map Coordinates"}
          </span>

          <button
            type="button"
            onClick={() =>
              isPickingLocation ? onStopPickLocation() : onStartPickLocation()
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
              isPickingLocation
                ? "bg-emerald-600 text-white shadow-xs"
                : "bg-[#14212E] text-white hover:bg-[#1f3347]"
            }`}
          >
            <Crosshair className="w-3 h-3" />
            <span>
              {isPickingLocation
                ? language === "tr"
                  ? "Haritaya Tıklayın..."
                  : "Click on Map..."
                : language === "tr"
                  ? "Haritadan Tıklayarak Seç"
                  : "Pick on Map"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
              Enlem (Lat) *
            </label>
            <input
              type="text"
              required
              value={latStr}
              onChange={(e) => setLatStr(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-mono text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
              Boylam (Lng) *
            </label>
            <input
              type="text"
              required
              value={lngStr}
              onChange={(e) => setLngStr(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-mono text-[#14212E] outline-none focus:border-[#D95D39]"
            />
          </div>
        </div>
      </div>

      {/* Real Photo Upload / URL */}
      <div className="rounded-xl bg-[#FAF8F5] border border-slate-200/80 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#14212E]">
            <Camera className="w-3.5 h-3.5 text-[#D95D39]" />
            {language === "tr"
              ? "Mekan Fotoğrafı (Gerçek Görsel)"
              : "Place Photograph"}
          </span>

          <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#14212E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1f3347] cursor-pointer">
            <Upload className="w-3 h-3" />
            <span>
              {isUploadingPhoto
                ? language === "tr"
                  ? "Yükleniyor..."
                  : "Uploading..."
                : language === "tr"
                  ? "Bilgisayardan Yükle"
                  : "Upload Photo"}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoUpload}
              disabled={isUploadingPhoto}
              className="hidden"
            />
          </label>
        </div>

        {imageUrl && (
          <div className="relative h-28 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <img
              src={imageUrl}
              alt="Preview"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setImageUrl("")}
              className="absolute right-2 top-2 rounded-full bg-slate-950/70 p-1 text-white hover:bg-slate-950 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Veya fotoğraf URL'si yapıştır (https://...)"
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
          <input
            type="text"
            value={imageCredit}
            onChange={(e) => setImageCredit(e.target.value)}
            placeholder="Kaynak / Fotoğrafçı (Opsiyonel)"
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>
      </div>

      {/* Short Summary & Full Description */}
      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          {language === "tr"
            ? "Kısa Özet (Kartta görünür) *"
            : "Short Summary *"}
        </label>
        <textarea
          rows={2}
          required
          value={shortDescTr}
          onChange={(e) => setShortDescTr(e.target.value)}
          placeholder="Turistlerin ilgisini çekecek 1-2 cümlelik özet..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          {language === "tr"
            ? "Detaylı Açıklama (Opsiyonel)"
            : "Detailed Description (Optional)"}
        </label>
        <textarea
          rows={3}
          value={descriptionTr}
          onChange={(e) => setDescriptionTr(e.target.value)}
          placeholder="Detay panelinde gösterilecek uzun anlatım (boş bırakırsanız kısa özet kullanılır)..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed text-[#14212E] outline-none focus:border-[#D95D39]"
        />
      </div>

      {/* Insider Tip */}
      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          {language === "tr"
            ? "Yerel İpucu (Opsiyonel)"
            : "Local Insider Tip (Optional)"}
        </label>
        <input
          type="text"
          value={insiderTipTr}
          onChange={(e) => setInsiderTipTr(e.target.value)}
          placeholder="Örn: Gün batımından 30 dk önce gidin, terastaki kahveyi deneyin..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
        />
      </div>

      {/* Entry Fee, Price Level, Hours, Duration */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Giriş Ücreti" : "Entry Fee"}
          </label>
          <input
            type="text"
            value={entryFeeTr}
            onChange={(e) => setEntryFeeTr(e.target.value)}
            placeholder="Ücretsiz / ₺200 / MüzeKart"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Fiyat Kategorisi" : "Price Tier"}
          </label>
          <select
            value={priceLevel}
            onChange={(e) =>
              setPriceLevel(e.target.value as Place["priceLevel"])
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          >
            <option value="free">
              {language === "tr" ? "Ücretsiz" : "Free"}
            </option>
            <option value="budget">
              {language === "tr" ? "Ekonomik" : "Budget"}
            </option>
            <option value="moderate">
              {language === "tr" ? "Orta" : "Moderate"}
            </option>
            <option value="upscale">
              {language === "tr" ? "Üst Segment" : "Upscale"}
            </option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Ziyaret Saatleri" : "Opening Hours"}
          </label>
          <input
            type="text"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder="09:00 – 19:00"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr" ? "Tahmini Süre (dk)" : "Duration (min)"}
          </label>
          <input
            type="number"
            min={15}
            max={480}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>
      </div>

      {/* Tags & Must-See Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {language === "tr"
              ? "Etiketler (virgülle ayırın)"
              : "Tags (comma-separated)"}
          </label>
          <input
            type="text"
            value={tagsTr}
            onChange={(e) => setTagsTr(e.target.value)}
            placeholder="Tarih, Manzara, Ücretsiz"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#14212E] outline-none focus:border-[#D95D39]"
          />
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs font-semibold text-amber-900 cursor-pointer">
          <input
            type="checkbox"
            checked={mustSee}
            onChange={(e) => setMustSee(e.target.checked)}
            className="h-4 w-4 rounded accent-[#D95D39]"
          />
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>
            {language === "tr" ? "Öne Çıkan Mekan" : "Highlight as Must-See"}
          </span>
        </label>
      </div>

      {/* Optional English Fields */}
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
            {language === "tr"
              ? "İngilizce çeviri ekle (opsiyonel — boş bırakılabilir)"
              : "English translations (optional)"}
          </span>
        </button>

        {showEnglish && (
          <div className="mt-2 space-y-2 rounded-xl bg-[#FAF8F5] p-3">
            <input
              type="text"
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
              placeholder="Place Name in English"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
            />
            <input
              type="text"
              value={entryFeeEn}
              onChange={(e) => setEntryFeeEn(e.target.value)}
              placeholder="Entry Fee in English (e.g. Free Entry)"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
            />
            <textarea
              rows={2}
              value={shortDescEn}
              onChange={(e) => setShortDescEn(e.target.value)}
              placeholder="Short summary in English"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
            />
            <textarea
              rows={2}
              value={descriptionEn}
              onChange={(e) => setDescriptionEn(e.target.value)}
              placeholder="Full description in English"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
            />
            <input
              type="text"
              value={insiderTipEn}
              onChange={(e) => setInsiderTipEn(e.target.value)}
              placeholder="Local insider tip in English"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#D95D39]"
            />
          </div>
        )}
      </div>

      {/* Footer Submit Actions */}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            onStopPickLocation();
            onCancel();
          }}
          className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          {language === "tr" ? "Vazgeç" : "Cancel"}
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#c24d2b] disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>
            {isSaving
              ? language === "tr"
                ? "Kaydediliyor..."
                : "Saving..."
              : mode === "add"
                ? language === "tr"
                  ? "Mekanı Kaydet"
                  : "Save Place"
                : language === "tr"
                  ? "Değişiklikleri Kaydet"
                  : "Update Place"}
          </span>
        </button>
      </div>
    </form>
  );
}
