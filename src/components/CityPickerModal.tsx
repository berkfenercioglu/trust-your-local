"use client";

import { t } from "@/lib/i18n";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, MapPin, Search, X } from "lucide-react";
import { REGIONS } from "@/data/cities";
import { City, CityHistory, Language, RegionId } from "@/types/guide";

interface CityPickerModalProps {
  isOpen: boolean;
  cities: City[];
  activeCityId: string;
  histories: Record<string, CityHistory>;
  placeCounts: Record<string, number>;
  language: Language;
  onSelectCity: (cityId: string) => void;
  onClose: () => void;
}

export default function CityPickerModal({
  isOpen,
  cities,
  activeCityId,
  histories,
  placeCounts,
  language,
  onSelectCity,
  onClose,
}: CityPickerModalProps) {
  const [query, setQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState<RegionId>("all");

  const filteredCities = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return cities.filter((city) => {
      if (activeRegion !== "all" && city.regionId !== activeRegion) {
        return false;
      }
      if (!q) return true;
      const hay = `${city.plateCode} ${city.name.tr} ${city.name.en} ${city.region.tr} ${city.region.en}`.toLocaleLowerCase("tr");
      return hay.includes(q);
    });
  }, [cities, activeRegion, query]);

  return (
    <AnimatePresence>
    {isOpen && (
    <div className="fixed inset-0 z-[950] flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#FAF8F5] glass-elevated shadow-2xl ring-1 ring-slate-900/10"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#14212E]">
              {t(language, {"tr":"Şehirleri Keşfet","en":"Explore Cities","de":"Städte entdecken","pl":"Odkryj miasta","ru":"Исследуйте города","nl":"Verken steden","lt":"Naršykite miestus"})}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t(language, {"tr":"Gitmek istediğin şehri ara ve keşfetmeye başla.","en":"Search any city and start exploring like a local.","de":"Suche eine Stadt und entdecke sie wie ein Einheimischer.","pl":"Wyszukaj dowolne miasto i zacznij odkrywać jak lokalny mieszkaniec.","ru":"Найдите любой город и исследуйте его как местный житель.","nl":"Zoek een stad en ontdek haar als een local.","lt":"Ieškokite bet kurio miesto ir atraskite jį kaip vietinis."})}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Search Bar */}
        <div className="border-b border-slate-200/80 bg-white/80 px-5 py-3.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                t(language, {"tr":"Şehir ara... (İstanbul, Denizli, Kapadokya, Antalya)","en":"Search city... (Istanbul, Denizli, Cappadocia, Antalya)","de":"Stadt suchen... (Istanbul, Denizli, Kappadokien, Antalya)","pl":"Szukaj miasta... (Stambuł, Denizli, Kapadocja, Antalya)","ru":"Поиск города... (Стамбул, Денизли, Каппадокия, Анталья)","nl":"Zoek stad... (Istanbul, Denizli, Cappadocië, Antalya)","lt":"Ieškoti miesto... (Stambulas, Denizli, Kapadokija, Antalija)"})
              }
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-base sm:text-sm text-[#14212E] placeholder:text-slate-400 outline-none focus:border-[#D95D39] focus:ring-2 focus:ring-[#D95D39]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 81-City Visual Card Grid */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5">
          {filteredCities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm font-bold text-[#14212E]">
                {t(language, {"tr":"Aramanıza uygun şehir bulunamadı.","en":"No matching cities found.","de":"Keine passenden Städte gefunden.","pl":"Nie znaleziono pasujących miast.","ru":"Совпадений не найдено.","nl":"Geen overeenkomende steden gevonden.","lt":"Atitinkančių miestų nerasta."})}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredCities.map((city) => {
                const isSelected = city.id === activeCityId;
                const placesCount = placeCounts[city.id] ?? 0;
                const erasCount = histories[city.id]?.eras.length ?? 0;

                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onSelectCity(city.id);
                      onClose();
                    }}
                    className={`group relative h-28 w-full overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-[#F56A00] shadow-md shadow-[#F56A00]/20"
                        : "ring-1 ring-white/15 shadow-sm"
                    }`}
                    style={
                      !city.heroImage
                        ? {
                            background: `linear-gradient(135deg, #0F2233 0%, ${city.accentColor}cc 100%)`,
                          }
                        : { backgroundColor: "#0F2233" }
                    }
                  >
                    {city.heroImage && (
                      <img
                        src={city.heroImage}
                        alt={city.name[language]}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08131E]/95 via-[#0F2233]/40 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <div className="truncate font-[family-name:var(--font-display)] text-base font-bold leading-tight tracking-tight">
                        {city.name[language]}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-white/80">
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          <MapPin className="w-3 h-3 text-[#F56A00]" />
                          {placesCount}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          <BookOpen className="w-3 h-3 text-white/70" />
                          {erasCount}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </div>
    )}
    </AnimatePresence>
  );
}
