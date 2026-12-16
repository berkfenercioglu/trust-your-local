"use client";

import { t } from "@/lib/i18n";
import PackerMascot from "./PackerMascot";
import { useEffect, useState } from "react";
import {
  Camera,
  Check,
  Clock,
  ExternalLink,
  Heart,
  Lightbulb,
  MapPin,
  Navigation,
  Plus,
  Star,
  Ticket,
  X,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/cities";
import {
  getAppleMapsDirectionsUrl,
  getGoogleMapsDirectionsUrl,
} from "@/lib/geo";
import { Language, Place } from "@/types/guide";
import { CategoryIcon } from "./CategoryIcon";

interface PlaceDetailSheetProps {
  place: Place | null;
  language: Language;
  isFavorite: boolean;
  isVisited?: boolean;
  routeNumber: number | null;
  onClose: () => void;
  onToggleFavorite: () => void;
  onToggleVisited?: () => void;
  onToggleRoute: () => void;
}

export default function PlaceDetailSheet({
  place,
  language,
  isFavorite,
  isVisited = false,
  routeNumber,
  onClose,
  onToggleFavorite,
  onToggleVisited,
  onToggleRoute,
}: PlaceDetailSheetProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [place?.id, place?.imageUrl]);

  if (!place) return null;

  const categoryMeta = CATEGORY_MAP[place.category] ?? CATEGORY_MAP.historical;
  const showImage = Boolean(place.imageUrl) && !imgError;

  return (
    <div
      className="fixed inset-x-0 z-[700] lg:absolute lg:inset-x-auto lg:bottom-5 lg:left-5 lg:w-[410px] pointer-events-auto"
      style={{ bottom: "calc(var(--admob-banner-height, 0px) + env(safe-area-inset-bottom, 0px))" }}
    >
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/40 lg:hidden -z-10"
      />

      <div className="relative max-h-[84vh] lg:max-h-[calc(100vh-110px)] overflow-y-auto custom-scroll rounded-t-3xl lg:rounded-3xl bg-white shadow-2xl shadow-slate-950/25 ring-1 ring-slate-900/10">
        {showImage ? (
          <div className="relative h-48 w-full overflow-hidden rounded-t-3xl bg-slate-200">
            <img
              src={place.imageUrl}
              alt={place.name[language]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/20" />

            <button
              type="button"
              onClick={onClose}
              aria-label={t(language, {"tr":"Kapat","en":"Close","de":"Schließen","pl":"Zamknij","ru":"Закрыть","nl":"Sluiten","lt":"Uždaryti"})}
              className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#14212E] shadow-md backdrop-blur-xs transition hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {place.imageCredit && (
              <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/65 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-medium text-white/90">
                <Camera className="w-3 h-3" />
                {place.imageCredit}
              </span>
            )}
          </div>
        ) : (
          <div
            className="h-1.5 w-full rounded-t-3xl"
            style={{ backgroundColor: categoryMeta.color }}
          />
        )}

        <div className="p-5 sm:p-6">
          {/* Header badges & close */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: categoryMeta.bgSoft,
                  color: categoryMeta.textColor,
                }}
              >
                <CategoryIcon category={place.category} className="w-3.5 h-3.5" />
                {categoryMeta.label[language]}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#14212E]">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {place.rating.toFixed(1)}
                <span className="font-normal text-slate-500">
                  ({place.reviewCount.toLocaleString()})
                </span>
              </span>
            </div>

            {!showImage && (
              <button
                type="button"
                onClick={onClose}
                aria-label={t(language, {"tr":"Kapat","en":"Close","de":"Schließen","pl":"Zamknij","ru":"Закрыть","nl":"Sluiten","lt":"Uždaryti"})}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Title & Neighborhood */}
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#14212E] leading-tight">
            {place.name[language]}
          </h2>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-[#D95D39]" />
            <span>{place.neighborhood}</span>
            <span className="text-slate-300">•</span>
            <span>
              {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
            </span>
          </p>

          {/* Quick Info Grid */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#FAF8F5] p-2.5 border border-slate-200/60">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Ticket className="w-3 h-3" />
                {t(language, {"tr":"Giriş","en":"Entry","de":"Eintritt","pl":"Wejście","ru":"Вход","nl":"Entree","lt":"Įėjimas"})}
              </div>
              <div className="mt-1 text-xs font-bold text-[#14212E] leading-snug">
                {place.entryFee[language]}
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] p-2.5 border border-slate-200/60">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Clock className="w-3 h-3" />
                {t(language, {"tr":"Saatler","en":"Hours","de":"Öffnungszeiten","pl":"Godziny","ru":"Часы","nl":"Uren","lt":"Darbo valandos"})}
              </div>
              <div className="mt-1 text-xs font-bold text-[#14212E] leading-snug">
                {place.hours}
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] p-2.5 border border-slate-200/60">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Navigation className="w-3 h-3" />
                {t(language, {"tr":"Süre","en":"Visit","de":"Besuch","pl":"Wizyta","ru":"Посетить","nl":"Bezoek","lt":"Apsilankymas"})}
              </div>
              <div className="mt-1 text-xs font-bold text-[#14212E] leading-snug">
                ~{place.durationMinutes} {t(language, {"tr":"dakika","en":"mins","de":"Min.","pl":"min","ru":"мин","nl":"min","lt":"min."})}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {place.description[language]}
          </p>

          {/* Insider Tip Callout — Packer's Tip */}
          <div className="mt-4 rounded-2xl bg-[#FDF5F0] border border-[#F3D8C8] p-4">
            <div className="flex items-start gap-3">
              <PackerMascot size={46} />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold text-[#B84726]">
                  {t(language, {
                    tr: "Packer’dan Tavsiye",
                    en: "Packer’s Local Tip",
                    de: "Packers Insider-Tipp",
                    pl: "Rada od Packera",
                    ru: "Совет от Пакера",
                    nl: "Tip van Packer",
                    lt: "Packer patarimas",
                  })}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#6B3220]">
                  {place.insiderTip[language]}
                </p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(place.tags[language] || place.tags.en || place.tags.tr).map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleRoute}
              className={`flex-1 min-w-0 h-10 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                routeNumber
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-[#D95D39] text-white shadow-md shadow-[#D95D39]/25 hover:bg-[#c24d2b]"
              }`}
            >
              {routeNumber ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {language === "tr"
                      ? `Rotanda (#${routeNumber})`
                      : `In Trip (#${routeNumber})`}
                  </span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {t(language, {"tr":"Rotama Ekle","en":"Add to Trip","de":"Zur Reise","pl":"Do trasy","ru":"В маршрут","nl":"Naar reis","lt":"Į kelionę"})}
                  </span>
                </>
              )}
            </button>

            {onToggleVisited && (
              <button
                type="button"
                onClick={onToggleVisited}
                title={t(language, {
                  tr: isVisited ? "Ziyaret edildi" : "Ziyaret ettim olarak işaretle",
                  en: isVisited ? "Visited" : "Mark as Visited",
                  de: isVisited ? "Besucht" : "Als besucht markieren",
                  pl: isVisited ? "Odwiedzone" : "Oznacz jako odwiedzone",
                  ru: isVisited ? "Посещено" : "Отметить посещение",
                  nl: isVisited ? "Bezocht" : "Markeer als bezocht",
                  lt: isVisited ? "Aplankyta" : "Pažymėti kaip aplankytą",
                })}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer ${
                  isVisited
                    ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                    : "border-slate-200 bg-white text-slate-500 hover:border-emerald-200 hover:text-emerald-600"
                }`}
              >
                <Check className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={t(language, {"tr":"Favori","en":"Favorite","de":"Favorit","pl":"Ulubione","ru":"Избранное","nl":"Favoriet","lt":"Mėgstamiausias"})}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer ${
                isFavorite
                  ? "border-rose-200 bg-rose-50 text-rose-500"
                  : "border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:text-rose-500"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`}
              />
            </button>

            {typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent) ? (
              <a
                href={getGoogleMapsDirectionsUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                title="Google Maps"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#14212E] px-3 text-xs font-bold text-white whitespace-nowrap transition hover:bg-[#1f3347]"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" />
                <span>Maps</span>
              </a>
            ) : (
              <a
                href={getAppleMapsDirectionsUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                title="Apple Maps"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#14212E] px-3 text-xs font-bold text-white whitespace-nowrap transition hover:bg-[#1f3347]"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" />
                <span>Apple Maps</span>
              </a>
            )}

            <a
              href={getGoogleMapsDirectionsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              title={
                t(language, {"tr":"Google Maps'te yol tarifi aç","en":"Open directions in Google Maps","de":"In Google Maps öffnen","pl":"Otwórz wskazówki w Mapach Google","ru":"Открыть маршрут в Google Картах","nl":"Open route in Google Maps","lt":"Atidaryti nuorodas „Google Maps“"})
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-[#14212E] transition hover:border-[#14212E] hover:bg-slate-50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
