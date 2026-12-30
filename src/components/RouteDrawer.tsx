"use client";

import { t } from "@/lib/i18n";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NumberFlow from "@number-flow/react";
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
      text: `${city.name[language]} (${stops.length} ${t(language, {"tr":"durak","en":"stops","de":"Stopps","pl":"przystanki","ru":"остановки","nl":"stops","lt":"stotelės"})}):\n${stopNames}\n${shareUrl}`,
      url: shareUrl,
    });
    if (result === "copied" || result === "shared") {
      setSharedStatus(true);
      setTimeout(() => setSharedStatus(false), 2500);
    }
  };

  return (
    <AnimatePresence>
    {isOpen && (
    <div className="fixed inset-0 z-[900] flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 34 }}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#14212E]">
              {t(language, {"tr":"Gezi Rotam","en":"My Day Route","de":"Meine Tagesroute","pl":"Moja trasa dnia","ru":"Маршрут на день","nl":"Mijn dagroute","lt":"Mano dienos maršrutas"})}
            </h2>
            <p className="text-xs text-slate-500">
              {city.name[language]} • {stops.length}{" "}
              {t(language, {"tr":"durak","en":"stops","de":"Stopps","pl":"przystanki","ru":"остановки","nl":"stops","lt":"stotelės"})}
            </p>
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
                {t(language, {"tr":"Mesafe","en":"Distance","de":"Entfernung","pl":"Odległość","ru":"Расстояние","nl":"Afstand","lt":"Atstumas"})}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-[#14212E]">
                {stops.length > 1 ? (
                  <NumberFlow
                    value={Number(stats.distanceKm.toFixed(1))}
                    format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                    suffix=" km"
                  />
                ) : (
                  "—"
                )}
              </div>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-400">
                <Clock className="w-3 h-3 text-[#1B6B84]" />
                {stats.isDriving
                  ? t(language, {"tr":"Araçla","en":"Driving","de":"Mit dem Auto","pl":"Samochodem","ru":"На машине","nl":"Autorijden","lt":"Automobiliu"})
                  : t(language, {"tr":"Yürüyüş","en":"Walking","de":"Zu Fuß","pl":"Pieszo","ru":"Пешком","nl":"Lopen","lt":"Pėsčiomis"})}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-[#14212E]">
                {stops.length > 1 ? (
                  <NumberFlow
                    value={stats.travelMinutes}
                    suffix={` ${t(language, {"tr":"dk","en":"min","de":"Min.","pl":"min","ru":"мин","nl":"min","lt":"min."})}`}
                  />
                ) : (
                  "—"
                )}
              </div>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-400">
                <Clock className="w-3 h-3 text-amber-600" />
                {t(language, {"tr":"Gezi Süresi","en":"Explore","de":"Entdecken","pl":"Odkryj","ru":"Обзор","nl":"Verkennen","lt":"Naršyti"})}
              </div>
              <div className="mt-0.5 text-sm font-bold text-[#14212E]">
                ~{totalHours} {t(language, {"tr":"saat","en":"hrs","de":"Std.","pl":"godz.","ru":"ч","nl":"uur","lt":"val."})}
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
                {t(language, {"tr":"Henüz rotana durak eklemedin","en":"No stops in your route yet","de":"Noch keine Stopps in Ihrer Route","pl":"Brak przystanków na trasie","ru":"В вашем маршруте пока нет остановок","nl":"Nog geen stops in je route","lt":"Jūsų maršrute dar nėra stotelių"})}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 max-w-xs">
                {t(language, {"tr":"Beğendiğin mekan kartlarındaki '+ Rota' butonuna basarak haritada bağlantılı kendi gezi planını oluşturabilirsin.","en":"Tap '+ Trip' on any place card to build your custom walking route right on the interactive map.","de":"Tippen Sie auf jeder Karte auf „+ Reise“, um Ihre individuelle Wanderroute direkt auf der interaktiven Karte zu erstellen.","pl":"Stuknij „+ Wycieczka” na dowolnej karcie miejsca, aby utworzyć własną trasę spacerową bezpośrednio na interaktywnej mapie.","ru":"Нажмите «+ Поездка» на карточке любого места, чтобы составить свой пешеходный маршрут прямо на интерактивной карте.","nl":"Tik op '+ Reis' op een plaatskaart om je eigen wandelroute direct op de interactieve kaart te bouwen.","lt":"Bakstelėkite „+ Kelionė“ ant bet kurios vietos kortelės, kad sukurtumėte savo pasivaikščiojimo maršrutą tiesiai interaktyviame žemėlapyje."})}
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
                          {t(language, {"tr":"dk","en":"min","de":"Min.","pl":"min","ru":"мин","nl":"min","lt":"min."})}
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
                    {t(language, {"tr":"Rota Linki Kopyalandı!","en":"Route Link Copied!","de":"Routen-Link kopiert!","pl":"Skopiowano link do trasy!","ru":"Ссылка на маршрут скопирована!","nl":"Routelink gekopieerd!","lt":"Maršruto nuoroda nukopijuota!"})}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>
                    {t(language, {"tr":"Rotayı Paylaş / Başka Cihazda Aç","en":"Share Route / Open on Another Device","de":"Route teilen / Auf anderem Gerät öffnen","pl":"Udostępnij trasę / Otwórz na innym urządzeniu","ru":"Поделиться маршрутом / Открыть на другом устройстве","nl":"Deel route / Open op ander apparaat","lt":"Bendrinti maršrutą / Atidaryti kitame įrenginyje"})}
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
                {t(language, {"tr":"Google Maps'te Tüm Rotayı Başlat","en":"Open Full Route in Google Maps","de":"Komplette Route in Google Maps öffnen","pl":"Otwórz pełną trasę w Mapach Google","ru":"Открыть весь маршрут в Google Картах","nl":"Open volledige route in Google Maps","lt":"Atidaryti visą maršrutą „Google Maps“"})}
              </span>
            </a>

            <p className="text-center text-[10.5px] leading-snug text-slate-400 px-1 pt-0.5">
              {t(language, {"tr":"Rotan bu cihazda saklanır — başka telefonda veya PC'de açmak için paylaşım linkini kendine gönderebilirsin.","en":"Saved on this device — send yourself the share link to open this route on any phone or computer.","de":"Auf diesem Gerät gespeichert — senden Sie sich den Freigabe-Link, um diese Route auf jedem Telefon oder Computer zu öffnen.","pl":"Zapisano na tym urządzeniu — wyślij sobie link, aby otworzyć tę trasę na dowolnym telefonie lub komputerze.","ru":"Сохранено на этом устройстве — отправьте себе ссылку, чтобы открыть этот маршрут на любом телефоне или компьютере.","nl":"Opgeslagen op dit apparaat — stuur jezelf de deellink om deze route op elke telefoon of computer te openen.","lt":"Išsaugota šiame įrenginyje – persiųskite sau nuorodą, kad atidarytumėte šį maršrutą bet kuriame telefone ar kompiuteryje."})}
            </p>

            <button
              type="button"
              onClick={onClearRoute}
              className="w-full rounded-xl py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            >
              {t(language, {"tr":"Bu Şehrin Rotasını Temizle","en":"Clear Route","de":"Route löschen","pl":"Wyczyść trasę","ru":"Очистить маршрут","nl":"Route wissen","lt":"Išvalyti maršrutą"})}
            </button>
          </div>
        )}
      </motion.aside>
    </div>
    )}
    </AnimatePresence>
  );
}
