"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clock,
  ExternalLink,
  Footprints,
  Route as RouteIcon,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/cities";
import { calculateRouteStats, getGoogleMapsMultiStopUrl } from "@/lib/geo";
import { hapticTap, nativeShare } from "@/lib/native";
import { City, Language, Place } from "@/types/guide";

interface RouteDrawerProps {
  isOpen: boolean;
  city: City;
  stops: Place[];
  language: Language;
  onClose: () => void;
  onSelectPlace: (place: Place) => void;
  onRemoveStop: (placeId: string) => void;
  onMoveStop: (index: number, direction: "up" | "down") => void;
  onClearRoute: () => void;
}

export default function RouteDrawer({
  isOpen,
  city,
  stops,
  language,
  onClose,
  onSelectPlace,
  onRemoveStop,
  onMoveStop,
  onClearRoute,
}: RouteDrawerProps) {
  const [sharedStatus, setSharedStatus] = useState(false);

  if (!isOpen) return null;

  const stats = calculateRouteStats(stops);
  const totalHours = (stats.totalVisitMinutes / 60).toFixed(1);

  const handleShareRoute = async () => {
    if (stops.length === 0) return;
    hapticTap("medium");
    const origin =
      typeof window !== "undefined" &&
      window.location.origin.startsWith("http")
        ? window.location.origin
        : "https://trustyourlocal.app";
    const shareUrl = `${origin}/?city=${encodeURIComponent(city.id)}&route=${encodeURIComponent(
      stops.map((s) => s.id).join(",")
    )}`;
    const stopNames = stops
      .map((s, i) => `${i + 1}. ${s.name[language]}`)
      .join("\n");
    const result = await nativeShare({
      title:
        language === "tr"
          ? `${city.name.tr} Gezi Rotam — Trust Your Local`
          : `My ${city.name.en} Route — Trust Your Local`,
      text: `${city.name[language]} (${stops.length} ${language === "tr" ? "durak" : "stops"}):\n${stopNames}\n${shareUrl}`,
      url: shareUrl,
    });
    if (result === "copied" || result === "shared") {
      setSharedStatus(true);
      setTimeout(() => setSharedStatus(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-[900] flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF0EB] text-[#D95D39]">
              <RouteIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#14212E]">
                {language === "tr" ? "Gezi Rotam" : "My Day Route"}
              </h2>
              <p className="text-xs text-slate-500">
                {city.name[language]} • {stops.length}{" "}
                {language === "tr" ? "durak" : "stops"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Route Summary Stats */}
        {stops.length > 0 && (
          <div className="grid grid-cols-3 gap-2 border-b border-slate-200/70 bg-white/70 px-5 py-3.5">
            <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-400">
                <Footprints className="w-3 h-3 text-[#D95D39]" />
                {language === "tr" ? "Mesafe" : "Distance"}
              </div>
              <div className="mt-0.5 text-sm font-bold text-[#14212E]">
                {stops.length > 1 ? `${stats.distanceKm.toFixed(1)} km` : "—"}
              </div>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-400">
                <Clock className="w-3 h-3 text-[#1B6B84]" />
                {stats.isDriving
                  ? language === "tr"
                    ? "Araçla"
                    : "Driving"
                  : language === "tr"
                    ? "Yürüyüş"
                    : "Walking"}
              </div>
              <div className="mt-0.5 text-sm font-bold text-[#14212E]">
                {stops.length > 1
                  ? `${stats.travelMinutes} ${language === "tr" ? "dk" : "min"}`
                  : "—"}
              </div>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-400">
                <Clock className="w-3 h-3 text-amber-600" />
                {language === "tr" ? "Gezi Süresi" : "Explore"}
              </div>
              <div className="mt-0.5 text-sm font-bold text-[#14212E]">
                ~{totalHours} {language === "tr" ? "saat" : "hrs"}
              </div>
            </div>
          </div>
        )}

        {/* Stops List */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5">
          {stops.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 text-slate-400 mb-3">
                <RouteIcon className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#14212E]">
                {language === "tr"
                  ? "Henüz rotana durak eklemedin"
                  : "No stops in your route yet"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 max-w-xs">
                {language === "tr"
                  ? "Beğendiğin mekan kartlarındaki '+ Rota' butonuna basarak haritada bağlantılı kendi gezi planını oluşturabilirsin."
                  : "Tap '+ Trip' on any place card to build your custom walking route right on the interactive map."}
              </p>
            </div>
          ) : (
            <ol className="space-y-2.5">
              {stops.map((stop, idx) => {
                const cat = CATEGORY_MAP[stop.category];
                return (
                  <li
                    key={stop.id}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs transition hover:border-[#D95D39]/50"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D95D39] text-xs font-bold text-white shadow-xs">
                      {idx + 1}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectPlace(stop);
                        onClose();
                      }}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="truncate text-sm font-bold text-[#14212E] group-hover:text-[#D95D39]">
                        {stop.name[language]}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                        <span style={{ color: cat.textColor }}>
                          {cat.label[language]}
                        </span>
                        <span>•</span>
                        <span>
                          ~{stop.durationMinutes}{" "}
                          {language === "tr" ? "dk" : "min"}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveStop(idx, "up")}
                        aria-label="Move up"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#14212E] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === stops.length - 1}
                        onClick={() => onMoveStop(idx, "down")}
                        aria-label="Move down"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#14212E] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveStop(stop.id)}
                        aria-label="Remove stop"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* Footer CTA */}
        {stops.length > 0 && (
          <div className="border-t border-slate-200/80 bg-white p-4 space-y-2">
            <button
              type="button"
              onClick={handleShareRoute}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDF0EB] px-4 py-2.5 text-xs font-bold text-[#B84726] ring-1 ring-[#D95D39]/25 transition hover:bg-[#FBE4DA] cursor-pointer"
            >
              {sharedStatus ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">
                    {language === "tr"
                      ? "Rota Linki Kopyalandı!"
                      : "Route Link Copied!"}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>
                    {language === "tr"
                      ? "Rotayı Paylaş / Başka Cihazda Aç"
                      : "Share Route / Open on Another Device"}
                  </span>
                </>
              )}
            </button>

            <a
              href={getGoogleMapsMultiStopUrl(stops)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14212E] px-4 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#1f3347]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>
                {language === "tr"
                  ? "Google Maps'te Tüm Rotayı Başlat"
                  : "Open Full Route in Google Maps"}
              </span>
            </a>

            <p className="text-center text-[10.5px] leading-snug text-slate-400 px-1 pt-0.5">
              {language === "tr"
                ? "Rotan bu cihazda saklanır — başka telefonda veya PC'de açmak için paylaşım linkini kendine gönderebilirsin."
                : "Saved on this device — send yourself the share link to open this route on any phone or computer."}
            </p>

            <button
              type="button"
              onClick={onClearRoute}
              className="w-full rounded-xl py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            >
              {language === "tr" ? "Bu Şehrin Rotasını Temizle" : "Clear Route"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
