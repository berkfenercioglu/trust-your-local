"use client";

import { t } from "@/lib/i18n";
import PackerMascot from "./PackerMascot";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  Check,
  Clock,
  ExternalLink,
  Heart,
  Landmark,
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
import { getPlaceUnescoInfo } from "@/lib/unesco";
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

  const categoryMeta = place ? (CATEGORY_MAP[place.category] ?? CATEGORY_MAP.historical) : CATEGORY_MAP.historical;
  const unescoInfo = place ? getPlaceUnescoInfo(place) : null;
  const showImage = Boolean(place?.imageUrl) && !imgError;
  const acceptsMuseumPass = place
    ? /müzekart|museumpass|museum pass/i.test(
        `${place.entryFee?.tr ?? ""} ${place.entryFee?.en ?? ""}`
      ) ||
      (place.category === "museum" && place.priceLevel !== "free")
    : false;

  return (
    <AnimatePresence>
    {place && (
    <div
      key={place.id}
      className="fixed inset-x-0 z-[700] lg:absolute lg:inset-x-auto lg:bottom-5 lg:left-5 lg:w-[410px] pointer-events-auto"
      style={{ bottom: "calc(var(--admob-banner-height, 0px) + env(safe-area-inset-bottom, 0px))" }}
    >
      {/* Mobile backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/40 lg:hidden -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
        className="relative max-h-[84vh] lg:max-h-[calc(100vh-110px)] overflow-y-auto custom-scroll rounded-t-3xl lg:rounded-3xl bg-white glass-elevated shadow-2xl shadow-slate-950/25 ring-1 ring-slate-900/10"
      >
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

              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold tabular-nums text-[#14212E]">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {place.rating.toFixed(1)}
                <span className="font-normal text-slate-500">
                  ({place.reviewCount.toLocaleString()})
                </span>
              </span>

              {unescoInfo && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                    unescoInfo.type === "tentative"
                      ? "bg-sky-50 text-sky-800 ring-1 ring-sky-200/80"
                      : "bg-[#0077D4] text-white shadow-xs"
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>
                    {unescoInfo.label[language]}
                    {unescoInfo.year ? ` · ${unescoInfo.year}` : ""}
                  </span>
                </span>
              )}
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

          {/* Official MüzeKart / MuseumPass Türkiye Link */}
          {acceptsMuseumPass && (
            <a
              href="https://muze.gov.tr/MuseumPass"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-sky-200/80 bg-sky-50/70 px-3.5 py-2.5 text-xs font-bold text-sky-950 transition hover:border-sky-300 hover:bg-sky-50"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Ticket className="w-3.5 h-3.5 shrink-0 text-[#0077D4]" />
                <span className="truncate">
                  {t(language, {
                    tr: "MüzeKart geçerli — Resmi bilet & MüzeKart al",
                    en: "MuseumPass Türkiye valid — Official tickets",
                    de: "MuseumPass Türkiye gültig — Offizielle Tickets",
                    pl: "Ważny MuseumPass Türkiye — Oficjalne bilety",
                    ru: "Действует MuseumPass Türkiye — Официальные билеты",
                    nl: "MuseumPass Türkiye geldig — Officiële tickets",
                    lt: "Galioja MuseumPass Türkiye — Oficialūs bilietai",
                  })}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-extrabold text-[#0077D4]">
                <span>muze.gov.tr</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          )}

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

            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              animate={isFavorite ? { scale: [1, 1.25, 0.95, 1] } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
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
            </motion.button>

            {!(typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent)) && (
              <a
                href={getAppleMapsDirectionsUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                title="Apple Maps"
                aria-label="Apple Maps"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#14212E] transition hover:border-slate-300 hover:bg-slate-50"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
                </svg>
              </a>
            )}

            <a
              href={getGoogleMapsDirectionsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              title="Google Maps"
              aria-label="Google Maps"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:bg-slate-50"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84l5.59 8.16 5.59-8.16C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7z" />
                <path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 1.74.5 3.37 1.41 4.84L12 9V2z" />
                <path fill="#FBBC04" d="M6.41 13.84L12 22V9l-5.59 4.84z" />
                <path fill="#34A853" d="M17.59 13.84L12 9v13l5.59-8.16z" />
                <circle fill="#FFFFFF" cx="12" cy="9" r="2.75" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
    )}
    </AnimatePresence>
  );
}
