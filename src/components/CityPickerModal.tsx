"use client";

import { t } from "@/lib/i18n";
import { useMemo, useState } from "react";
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[950] flex items-center justify-center p-3 sm:p-6">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#FAF8F5] shadow-2xl ring-1 ring-slate-900/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#14212E]">
              {t(language, {"tr":"Türkiye’nin 81 İlini Keşfet","en":"Explore All 81 Provinces of Turkey","de":"Alle 81 Provinzen der Türkei entdecken","pl":"Odkryj wszystkie 81 prowincji Turcji","ru":"Исследуйте все 81 провинцию Турции","nl":"Verken alle 81 provincies van Turkije","lt":"Naršykite visas 81 Turkijos provincijas"})}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t(language, {"tr":"Şehir adı veya plaka kodu (ör. 20, 34, 63) ile arayın ya da bölgeye göre filtreleyin.","en":"Search by city name or plate code (e.g. 20, 34, 63), or filter by region.","de":"Nach Stadtname oder Kfz-Kennzeichen suchen (z. B. 20, 34, 63) oder nach Region filtern.","pl":"Szukaj według nazwy miasta lub kodu tablicy (np. 20, 34, 63) lub filtruj według regionu.","ru":"Поиск по названию города или коду (напр. 20, 34, 63) или фильтр по региону.","nl":"Zoek op stadsnaam of kentekencode (bijv. 20, 34, 63), of filter op regio.","lt":"Ieškokite pagal miesto pavadinimą arba valstybinį kodą (pvz., 20, 34, 63) arba filtruokite pagal regioną."})}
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

        {/* Search + Region Filters */}
        <div className="border-b border-slate-200/80 bg-white/80 px-5 py-3.5 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                t(language, {"tr":"İl adı veya plaka ara... (Denizli, 20, Mardin, Trabzon)","en":"Search province or plate code... (Denizli, 20, Mardin)","de":"Provinz oder Kfz-Kennzeichen suchen... (Denizli, 20, Mardin)","pl":"Szukaj prowincji lub kodu... (Denizli, 20, Mardin)","ru":"Поиск провинции или кода... (Денизли, 20, Мардин)","nl":"Zoek provincie of kentekencode... (Denizli, 20, Mardin)","lt":"Ieškoti provincijos ar kodo... (Denizli, 20, Mardin)"})
              }
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-[#14212E] placeholder:text-slate-400 outline-none focus:border-[#D95D39] focus:ring-2 focus:ring-[#D95D39]/15"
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

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {REGIONS.map((region) => {
              const isActive = activeRegion === region.id;
              const count =
                region.id === "all"
                  ? cities.length
                  : cities.filter((c) => c.regionId === region.id).length;

              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveRegion(region.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? "bg-[#14212E] text-white shadow-xs"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#14212E]"
                  }`}
                >
                  <span>{region.label[language]}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-white/70" : "text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 81-Province Grid */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5">
          {filteredCities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm font-bold text-[#14212E]">
                {t(language, {"tr":"Aramanıza uygun şehir bulunamadı.","en":"No matching provinces found.","de":"Keine passenden Provinzen gefunden.","pl":"Nie znaleziono pasujących prowincji.","ru":"Совпадений не найдено.","nl":"Geen overeenkomende provincies gevonden.","lt":"Atitinkančių provincijų nerasta."})}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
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
                    className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition cursor-pointer ${
                      isSelected
                        ? "border-[#D95D39] bg-[#FDF5F0] ring-2 ring-[#D95D39]/20"
                        : "border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-sm"
                    }`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-2xs"
                      style={{
                        backgroundColor: isSelected
                          ? "#D95D39"
                          : city.accentColor,
                      }}
                    >
                      {city.plateCode}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-[#14212E] group-hover:text-[#D95D39] transition-colors">
                        {city.name[language]}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="truncate">{city.region[language]}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {placesCount}
                        </span>
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          <BookOpen className="w-3 h-3 text-slate-400" />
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
      </div>
    </div>
  );
}
