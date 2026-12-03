"use client";

import { useState } from "react";
import {
  Check,
  Clock,
  Edit3,
  Heart,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/cities";
import { formatDistanceLabel } from "@/lib/native";
import { Language, Place } from "@/types/guide";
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
  const categoryMeta = CATEGORY_MAP[place.category];
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(place.imageUrl) && !imgError;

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
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 cursor-pointer ${
        isSelected
          ? "border-[#D95D39] bg-white shadow-md shadow-[#D95D39]/10 ring-2 ring-[#D95D39]/20"
          : "border-slate-200/80 bg-white/95 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
      }`}
    >
      {/* Real Place Photo Header */}
      {showImage && (
        <div className="relative h-36 w-full overflow-hidden bg-slate-100">
          <img
            src={place.imageUrl}
            alt={place.name[language]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/15" />

          {/* Floating Category + MustSee Badges over Photo */}
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-xs"
              style={{
                backgroundColor: "rgba(255,255,255,0.94)",
                color: categoryMeta.textColor,
              }}
            >
              <CategoryIcon category={place.category} className="w-3 h-3" />
              {categoryMeta.label[language]}
            </span>

            {place.mustSee && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2 py-1 text-[10px] font-extrabold text-[#14212E] shadow-sm">
                <Sparkles className="w-3 h-3" />
                {language === "tr" ? "Öne Çıkan" : "Must See"}
              </span>
            )}
          </div>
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
                  {language === "tr" ? "Öne Çıkan" : "Must See"}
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
                title={language === "tr" ? "Mekanı düzenle" : "Edit place"}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 text-[11px] font-bold text-[#14212E] transition hover:border-[#D95D39] hover:bg-[#FDF0EB] hover:text-[#D95D39] cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
                <span>{language === "tr" ? "Düzenle" : "Edit"}</span>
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
                  <span>{language === "tr" ? "Sil?" : "Delete?"}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDelete(true);
                  }}
                  title={language === "tr" ? "Mekanı sil" : "Delete place"}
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
                  language === "tr" ? "Favorilere ekle" : "Toggle favorite"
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
                    ? language === "tr"
                      ? "Rotadan çıkar"
                      : "Remove from route"
                    : language === "tr"
                      ? "Gezi rotama ekle"
                      : "Add to my route"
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
                    <span>{language === "tr" ? "Rota" : "Trip"}</span>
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
          ~{place.durationMinutes} {language === "tr" ? "dk" : "min"}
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
