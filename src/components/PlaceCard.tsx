"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Clock,
  Edit3,
  Heart,
  Landmark,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/cities";
import { formatDistanceLabel } from "@/lib/native";
import { getPlaceUnescoInfo } from "@/lib/unesco";
import { Language, Place } from "@/types/guide";
import { t } from "@/lib/i18n";
import { CategoryIcon } from "./CategoryIcon";

interface PlaceCardProps {
  place: Place;
  language: Language;
  isSelected: boolean;
  isFavorite: boolean;
  isManageMode?: boolean;
  routeNumber: number | null;
  distanceKm?: number | null;
  onSelect: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onToggleRoute: (e: React.MouseEvent) => void;
  onEdit?: (e: React.MouseEvent) => void;
  onDelete?: (e: React.MouseEvent) => void;
}

export default function PlaceCard({
  place,
  language,
  isSelected,
  isFavorite,
  isManageMode = false,
  routeNumber,
  distanceKm = null,
  onSelect,
  onToggleFavorite,
  onToggleRoute,
  onEdit,
  onDelete,
}: PlaceCardProps) {
  const categoryMeta = CATEGORY_MAP[place.category] ?? CATEGORY_MAP.historical;
  const unescoInfo = getPlaceUnescoInfo(place);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(place.imageUrl) && !imgError;

  // Full-bleed Envato-style Editorial Photo Card when image is available & not in admin manage mode
  if (showImage && !isManageMode) {
    return (
      <motion.article
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
        onClick={onSelect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className={`group relative h-56 w-full overflow-hidden rounded-[26px] bg-[#0b1326] transition-[transform,box-shadow,border-color] duration-300 cursor-pointer ${
          isSelected
            ? "ring-2 ring-[#F56A00] shadow-xl shadow-[#F56A00]/25"
            : "ring-1 ring-white/10 shadow-md hover:-translate-y-0.5 hover:shadow-xl"
        }`}
      >
        <img
          src={place.imageUrl}
          alt={place.name?.[language] ?? place.name?.tr ?? ""}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08131E]/95 via-[#0F2233]/35 to-[#0F2233]/20" />

        {/* Top-left Frosted Glass Badges */}
        <div className="absolute left-3.5 top-3.5 right-14 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0F2233]/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20">
            <CategoryIcon category={place.category} className="w-3 h-3 text-[#F56A00]" />
            {categoryMeta.label[language]}
          </span>
          {place.mustSee && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0F2233]">
              <Sparkles className="w-3 h-3" />
              {t(language, {"tr":"Öne Çıkan","en":"Must See","de":"Ein Muss","pl":"Trzeba zobaczyć","ru":"Must See","nl":"Zeker zien","lt":"Būtina pamatyti"})}
            </span>
          )}
          {unescoInfo && (
            <span
              title={unescoInfo.label[language]}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-sm backdrop-blur-md ${
                unescoInfo.type === "tentative"
                  ? "bg-sky-950/75 text-sky-200 ring-1 ring-sky-300/35"
                  : "bg-[#0077D4]/95 text-white ring-1 ring-white/25"
              }`}
            >
              <Landmark className="w-3 h-3" />
              {unescoInfo.shortLabel[language]}
            </span>
          )}
        </div>

        {/* Top-right Circular Frosted Glass Favorite Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.82 }}
          animate={isFavorite ? { scale: [1, 1.28, 0.95, 1] } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={onToggleFavorite}
          aria-label={t(language, {"tr":"Favori","en":"Favorite","de":"Favorit","pl":"Ulubione","ru":"Избранное","nl":"Favoriet","lt":"Mėgstamiausias"})}
          className={`absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md ring-1 transition cursor-pointer ${
            isFavorite
              ? "bg-rose-500 text-white ring-rose-400/50 shadow-md"
              : "bg-[#0F2233]/65 text-white ring-white/25 hover:bg-[#0F2233]/90"
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
        </motion.button>

        {/* Bottom Editorial Title + Meta + Circular Trip Action */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-tight tracking-tight text-white glass-text-shadow line-clamp-2">
                {place.name[language]}
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] tabular-nums text-white/85 glass-text-shadow">
                <span className="inline-flex items-center gap-1 truncate max-w-[160px]">
                  <MapPin className="w-3 h-3 text-[#F56A00] shrink-0" />
                  <span className="truncate">{place.neighborhood}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-white">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {place.rating.toFixed(1)}
                </span>
                {distanceKm !== null && Number.isFinite(distanceKm) && (
                  <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    {formatDistanceLabel(distanceKm)}
                  </span>
                )}
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              animate={routeNumber ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 480, damping: 22 }}
              onClick={onToggleRoute}
              className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-bold shadow-lg transition cursor-pointer ${
                routeNumber
                  ? "bg-emerald-500 text-white"
                  : "bg-white text-[#0F2233] hover:bg-[#F56A00] hover:text-white"
              }`}
            >
              {routeNumber ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>#{routeNumber}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t(language, {"tr":"Rota","en":"Trip","de":"Reise","pl":"Trasa","ru":"Маршрут","nl":"Reis","lt":"Kelionė"})}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <article
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`group relative overflow-hidden rounded-[24px] border transition-[transform,box-shadow,border-color] duration-300 cursor-pointer ${
        isSelected
          ? "border-[#F56A00] bg-white shadow-lg shadow-[#F56A00]/15 ring-2 ring-[#F56A00]/25"
          : "border-slate-200/80 bg-white shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/10"
      }`}
    >
      {/* Real Place Photo Header */}
      {showImage && (
        <div className="relative h-44 w-full overflow-hidden bg-slate-100">
          <img
            src={place.imageUrl}
            alt={place.name?.[language] ?? place.name?.tr ?? ""}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-slate-950/20" />

          {/* Floating Frosted-Glass Category + MustSee Badges over Photo */}
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0F2233]/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 shadow-sm">
              <CategoryIcon category={place.category} className="w-3 h-3 text-[#F56A00]" />
              {categoryMeta.label[language]}
            </span>

            {place.mustSee && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0F2233] shadow-sm">
                <Sparkles className="w-3 h-3" />
                {t(language, {"tr":"Öne Çıkan","en":"Must See","de":"Ein Muss","pl":"Trzeba zobaczyć","ru":"Must See","nl":"Zeker zien","lt":"Būtina pamatyti"})}
              </span>
            )}

            {unescoInfo && (
              <span
                title={unescoInfo.label[language]}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-sm ${
                  unescoInfo.type === "tentative"
                    ? "bg-sky-950/75 text-sky-200 ring-1 ring-sky-300/35"
                    : "bg-[#0077D4]/95 text-white ring-1 ring-white/25"
                }`}
              >
                <Landmark className="w-3 h-3" />
                {unescoInfo.shortLabel[language]}
              </span>
            )}
          </div>

          {/* Floating Frosted-Glass Favorite Button (Envato Travel Kit style) */}
          {!isManageMode && (
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={t(language, {"tr":"Favori","en":"Favorite","de":"Favorit","pl":"Ulubione","ru":"Избранное","nl":"Favoriet","lt":"Mėgstamiausias"})}
              className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md ring-1 transition cursor-pointer ${
                isFavorite
                  ? "bg-rose-500 text-white ring-rose-400/50 shadow-md"
                  : "bg-[#0F2233]/60 text-white ring-white/25 hover:bg-[#0F2233]/85"
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            </button>
          )}
        </div>
      )}

      <div className="p-4">
        {/* Top Row: Category (when no image) + Quick Actions */}
        <div className="flex items-start justify-between gap-2 mb-2">
          {!showImage ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: categoryMeta.bgSoft,
                  color: categoryMeta.textColor,
                }}
              >
                <CategoryIcon category={place.category} className="w-3 h-3" />
                {categoryMeta.label[language]}
              </span>

              {place.mustSee && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800 border border-amber-200/60">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  {t(language, {"tr":"Öne Çıkan","en":"Must See","de":"Ein Muss","pl":"Trzeba zobaczyć","ru":"Must See","nl":"Zeker zien","lt":"Būtina pamatyti"})}
                </span>
              )}

              {unescoInfo && (
                <span
                  title={unescoInfo.label[language]}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold ${
                    unescoInfo.type === "tentative"
                      ? "bg-sky-50 text-sky-800 border border-sky-200/70"
                      : "bg-[#0077D4] text-white"
                  }`}
                >
                  <Landmark className="w-3 h-3" />
                  {unescoInfo.shortLabel[language]}
                </span>
              )}
            </div>
          ) : (
            <h3 className="text-[15px] font-bold text-[#14212E] leading-snug group-hover:text-[#D95D39] transition-colors">
              {place.name[language]}
            </h3>
          )}

        <div className="flex items-center gap-1 shrink-0">
          {isManageMode ? (
            <>
              <button
                type="button"
                onClick={onEdit}
                title={t(language, {"tr":"Mekanı düzenle","en":"Edit place","de":"Ort bearbeiten","pl":"Edytuj miejsce","ru":"Редактировать место","nl":"Plaats bewerken","lt":"Redaguoti vietą"})}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 text-[11px] font-bold text-[#14212E] transition hover:border-[#D95D39] hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
                <span>{t(language, {"tr":"Düzenle","en":"Edit","de":"Bearbeiten","pl":"Edytuj","ru":"Изменить","nl":"Bewerken","lt":"Redaguoti"})}</span>
              </button>

              {confirmDelete ? (
                <button
                  type="button"
                  onClick={(e) => {
                    setConfirmDelete(false);
                    onDelete?.(e);
                  }}
                  onMouseLeave={() => setConfirmDelete(false)}
                  className="inline-flex h-8 items-center gap-1 rounded-full bg-rose-600 px-2.5 text-[11px] font-bold text-white shadow-xs hover:bg-rose-700 cursor-pointer"
                >
                  <span>{t(language, {"tr":"Sil?","en":"Delete?","de":"Löschen?","pl":"Usunąć?","ru":"Удалить?","nl":"Verwijderen?","lt":"Ištrinti?"})}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDelete(true);
                  }}
                  title={t(language, {"tr":"Mekanı sil","en":"Delete place","de":"Ort löschen","pl":"Usuń miejsce","ru":"Удалить место","nl":"Plaats verwijderen","lt":"Ištrinti vietą"})}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onToggleFavorite}
                aria-label={
                  t(language, {"tr":"Favorilere ekle","en":"Toggle favorite","de":"Favorit umschalten","pl":"Przełącz ulubione","ru":"В избранное","nl":"Wissel favoriet","lt":"Perjungti mėgstamiausius"})
                }
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
                  isFavorite
                    ? "border-rose-200 bg-rose-50 text-rose-500"
                    : "border-slate-200/80 bg-white text-slate-400 hover:border-rose-200 hover:text-rose-500"
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`}
                />
              </button>

              <button
                type="button"
                onClick={onToggleRoute}
                title={
                  routeNumber
                    ? t(language, {"tr":"Rotadan çıkar","en":"Remove from route","de":"Aus Route entfernen","pl":"Usuń z trasy","ru":"Удалить из маршрута","nl":"Verwijder van route","lt":"Pašalinti iš maršruto"})
                    : t(language, {"tr":"Gezi rotama ekle","en":"Add to my route","de":"Zur Route hinzufügen","pl":"Dodaj do mojej trasy","ru":"Добавить в маршрут","nl":"Voeg toe aan mijn route","lt":"Pridėti prie mano maršruto"})
                }
                className={`flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition cursor-pointer ${
                  routeNumber
                    ? "bg-[#D95D39] text-white shadow-sm shadow-[#D95D39]/25 hover:bg-[#c24d2b]"
                    : "border border-slate-200/90 bg-slate-50 text-[#14212E] hover:border-[#D95D39] hover:bg-[#FDF0EB] hover:text-[#D95D39]"
                }`}
              >
                {routeNumber ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>#{routeNumber}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    <span>{t(language, {"tr":"Rota","en":"Trip","de":"Reise","pl":"Podróż","ru":"Поездка","nl":"Reis","lt":"Kelionė"})}</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Title (only when no photo, otherwise shown in top row) & Neighborhood */}
      {!showImage && (
        <h3 className="text-[15px] font-bold text-[#14212E] leading-snug group-hover:text-[#D95D39] transition-colors">
          {place.name[language]}
        </h3>
      )}

      <div className="mt-1 flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          {place.neighborhood}
        </span>
        {distanceKm !== null && Number.isFinite(distanceKm) && (
          <span className="inline-flex items-center rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700 ring-1 ring-blue-200/70">
            {formatDistanceLabel(distanceKm)}
          </span>
        )}
        <span className="inline-flex items-center gap-1 font-semibold text-[#14212E]">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          {place.rating.toFixed(1)}
          <span className="font-normal text-slate-400">
            ({(place.reviewCount / 1000).toFixed(1)}k)
          </span>
        </span>
      </div>

      {/* Short Description */}
      <p className="mt-2 text-[13px] leading-relaxed text-slate-600 line-clamp-2">
        {place.shortDesc[language]}
      </p>

      {/* Footer Metadata */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          ~{place.durationMinutes} {t(language, {"tr":"dk","en":"min","de":"Min.","pl":"min","ru":"мин","nl":"min","lt":"min."})}
        </span>

        <span
          className={`font-semibold ${
            place.priceLevel === "free" ? "text-emerald-700" : "text-slate-700"
          }`}
        >
          {place.entryFee[language]}
        </span>
      </div>
      </div>
    </article>
  );
}
