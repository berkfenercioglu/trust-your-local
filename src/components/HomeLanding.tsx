"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  Compass,
  Flame,
  Globe,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Utensils,
  X,
} from "lucide-react";
import { REGIONS } from "@/data/cities";
import { City, Language, RegionId } from "@/types/guide";

type SidebarTab = "places" | "dishes" | "history" | "facts" | "transit";

interface HomeLandingProps {
  cities: City[];
  placesCountByCity: Record<string, number>;
  dishesCountByCity: Record<string, number>;
  factsCountByCity: Record<string, number>;
  totalPlaces: number;
  totalDishes: number;
  totalFacts: number;
  language: Language;
  onToggleLanguage: () => void;
  onSelectCity: (cityId: string, tab?: SidebarTab) => void;
  onOpenCityPicker: () => void;
  onOpenCurrency: () => void;
  onOpenPrivacySettings: () => void;
}

const FEATURED_CITY_IDS = [
  "denizli",
  "istanbul",
  "nevsehir",
  "antalya",
  "izmir",
  "gaziantep",
  "ankara",
  "trabzon",
];

const SEARCH_ALIASES: Record<string, string[]> = {
  denizli: ["pamukkale", "hierapolis", "laodikeia", "horoz"],
  nevsehir: ["kapadokya", "cappadocia", "goreme", "urgup"],
  izmir: ["efes", "ephesus", "cesme", "alacati", "sirince"],
  mugla: ["bodrum", "fethiye", "marmaris", "datca", "oludeniz"],
  antalya: ["kas", "alanya", "side", "kaleici", "olympos"],
  sanliurfa: ["gobeklitepe", "balikli", "urfa"],
  trabzon: ["sumela", "uzungol"],
  karabuk: ["safranbolu"],
  canakkale: ["truva", "troy", "bozcaada", "assos"],
  balikesir: ["ayvalik", "cunda"],
  aydin: ["kusadasi", "didim"],
  bursa: ["uludag", "cumalikizik"],
};

function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

export default function HomeLanding({
  cities,
  placesCountByCity,
  dishesCountByCity,
  factsCountByCity,
  totalPlaces,
  totalDishes,
  totalFacts,
  language,
  onToggleLanguage,
  onSelectCity,
  onOpenCityPicker,
  onOpenCurrency,
  onOpenPrivacySettings,
}: HomeLandingProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeRegion, setActiveRegion] = useState<RegionId>("all");

  const featuredCities = useMemo(() => {
    const map = new Map(cities.map((c) => [c.id, c]));
    return FEATURED_CITY_IDS.map((id) => map.get(id)).filter(
      (c): c is City => Boolean(c)
    );
  }, [cities]);

  const searchResults = useMemo(() => {
    const q = normalizeTr(searchQuery.trim());
    if (!q) return [];
    return cities
      .filter((city) => {
        const aliases = SEARCH_ALIASES[city.id] ?? [];
        const haystack = normalizeTr(
          `${city.plateCode} ${city.name.tr} ${city.name.en} ${city.region.tr} ${city.region.en} ${city.tagline.tr} ${aliases.join(" ")}`
        );
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [cities, searchQuery]);

  const regionCities = useMemo(() => {
    const filtered =
      activeRegion === "all"
        ? cities
        : cities.filter((c) => c.regionId === activeRegion);
    return [...filtered].sort((a, b) => a.plateCode.localeCompare(b.plateCode));
  }, [cities, activeRegion]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      onSelectCity(searchResults[0].id);
    } else if (searchQuery.trim() === "") {
      onOpenCityPicker();
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#14212E] flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-[400] border-b border-slate-200/80 bg-white/90 backdrop-blur-md safe-top">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/logo.png"
              alt="Trust Your Local"
              className="h-11 sm:h-12 w-auto object-contain select-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCurrency}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200/80 transition hover:bg-emerald-100 cursor-pointer"
            >
              <Banknote className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">
                {language === "tr" ? "TCMB Döviz" : "Official FX"}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCityPicker}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14212E] px-3 sm:px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#1f3347] cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#F56A00]" />
              <span>{language === "tr" ? "81 İl" : "81 Cities"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLanguage}
              title="Dil / Language"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-[#14212E] transition hover:bg-slate-50 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{language.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-[#FAF8F5] to-[#F4EFE8]">
          {/* Subtle decorative blobs */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F56A00]/8 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0F2233]/6 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy & Instant City Search */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D95D39]/25 bg-[#FDF0EB] px-3.5 py-1.5 text-xs font-bold text-[#B84726]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {language === "tr"
                      ? "Türkiye’nin 81 İli • %100 Yerel Rehber"
                      : "All 81 Provinces of Turkey • 100% Local Guide"}
                  </span>
                </div>

                <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F2233] leading-[1.12]">
                  {language === "tr" ? (
                    <>
                      Türkiye’yi turist gibi değil,{" "}
                      <span className="text-[#D95D39]">yerlisi gibi</span>{" "}
                      keşfet.
                    </>
                  ) : (
                    <>
                      Explore Turkey{" "}
                      <span className="text-[#D95D39]">like a local</span>, not
                      a tourist.
                    </>
                  )}
                </h1>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "81 il için interaktif harita, gerçek fotoğraf ve yerel tüyolarla seçilmiş mekanlar, yöresel lezzetler, şehir tarihçeleri, ortam bilgileri, toplu ulaşım kartları ve TCMB resmi döviz kalkanı tek ekranda."
                    : "Interactive maps across all 81 provinces, real-photo curated landmarks, local dishes, chronological histories, conversation-starter facts, public transit cards, and an official Central Bank FX scam shield."}
                </p>

                {/* Instant City Search Box */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative max-w-xl z-20"
                >
                  <div className="flex items-center rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-lg shadow-slate-900/5 focus-within:border-[#D95D39] focus-within:ring-2 focus-within:ring-[#D95D39]/15 transition">
                    <Search className="ml-3 h-4 w-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() =>
                        setTimeout(() => setIsSearchFocused(false), 180)
                      }
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        language === "tr"
                          ? "Şehir, plaka veya bölge ara (ör. Denizli, 20, Kapadokya...)"
                          : "Search city, plate code, or place (e.g. Denizli, Istanbul, Cappadocia...)"
                      }
                      className="w-full bg-transparent px-3 py-2.5 text-sm text-[#14212E] placeholder:text-slate-400 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="mr-1 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition hover:bg-[#c24f2d] shrink-0 cursor-pointer"
                    >
                      <span>{language === "tr" ? "Keşfet" : "Explore"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Instant Autocomplete Dropdown */}
                  {isSearchFocused && searchQuery.trim().length > 0 && (
                    <div className="absolute left-0 right-0 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                      {searchResults.length > 0 ? (
                        <ul className="divide-y divide-slate-100">
                          {searchResults.map((city) => (
                            <li key={city.id}>
                              <button
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  onSelectCity(city.id);
                                }}
                                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#FAF8F5] cursor-pointer"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#14212E] text-xs font-extrabold text-white">
                                    {city.plateCode}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#14212E] truncate">
                                      {city.name[language]}
                                    </div>
                                    <div className="text-xs text-slate-500 truncate">
                                      {city.region[language]} •{" "}
                                      {city.tagline[language]}
                                    </div>
                                  </div>
                                </div>
                                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                                  {placesCountByCity[city.id] ?? 0}{" "}
                                  {language === "tr" ? "mekan" : "spots"}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="px-4 py-4 text-xs text-slate-500 text-center">
                          {language === "tr"
                            ? "Eşleşen il bulunamadı. 81 ilin tamamına göz atabilirsiniz."
                            : "No matching province found. Browse all 81 provinces below."}
                        </div>
                      )}
                    </div>
                  )}
                </form>

                {/* Quick Jump Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-slate-500 mr-1">
                    {language === "tr" ? "Hızlı Başla:" : "Quick Jump:"}
                  </span>
                  {featuredCities.slice(0, 6).map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => onSelectCity(city.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-bold text-[#14212E] shadow-2xs transition hover:border-[#D95D39]/50 hover:bg-[#FDF0EB] hover:text-[#B84726] cursor-pointer"
                    >
                      <span className="text-[10px] font-extrabold text-[#D95D39]">
                        {city.plateCode}
                      </span>
                      <span>{city.name[language]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Visual Editorial Collage */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl border border-slate-200/90 bg-white p-3 shadow-xl shadow-slate-900/8">
                  {/* Primary Denizli Cartoon Card */}
                  <button
                    type="button"
                    onClick={() => onSelectCity("denizli")}
                    className="group relative block w-full overflow-hidden rounded-2xl text-left cursor-pointer"
                  >
                    <img
                      src="/images/cities/denizli.jpg"
                      alt="Denizli — Trust Your Local"
                      className="h-56 sm:h-64 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2233]/90 via-[#0F2233]/25 to-transparent" />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-[#0F2233] shadow-xs">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#D95D39] text-[9px] text-white">
                        20
                      </span>
                      <span>
                        {language === "tr"
                          ? "Başlangıç Şehri • Denizli"
                          : "Featured Start • Denizli"}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <div>
                        <div className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight">
                          Denizli &amp; Pamukkale
                        </div>
                        <div className="mt-0.5 text-xs text-white/80">
                          {placesCountByCity["denizli"] ?? 0}{" "}
                          {language === "tr" ? "mekan" : "places"} •{" "}
                          {dishesCountByCity["denizli"] ?? 0}{" "}
                          {language === "tr" ? "yöresel yemek" : "local dishes"}
                        </div>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D95D39] text-white shadow-sm transition group-hover:translate-x-0.5">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  {/* Mini Stat Row */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-[#0F2233]">
                        81
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {language === "tr" ? "İl Rehberi" : "Provinces"}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-[#D95D39]">
                        {totalPlaces}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {language === "tr" ? "Yerel Mekan" : "Curated Spots"}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-emerald-700">
                        {totalDishes}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {language === "tr" ? "Yöresel Tat" : "Local Dishes"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Illustrated Cities */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F2233]">
                {language === "tr"
                  ? "Öne Çıkan Rotalar"
                  : "Featured Destinations"}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {language === "tr"
                  ? "Bir şehir seç, interaktif harita ve yerel rehber anında açılsın."
                  : "Pick a city to launch its interactive map, local food guide, and transit tips."}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCityPicker}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#14212E] shadow-2xs transition hover:border-[#D95D39]/50 hover:text-[#D95D39] cursor-pointer"
            >
              <span>
                {language === "tr"
                  ? "81 İlin Tamamını Ara"
                  : "Search All 81 Provinces"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCities.map((city) => {
              const pCount = placesCountByCity[city.id] ?? 0;
              const dCount = dishesCountByCity[city.id] ?? 0;
              const fCount = factsCountByCity[city.id] ?? 0;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectCity(city.id)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-[#D95D39]/40 hover:shadow-lg cursor-pointer"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[#0F2233]">
                    {city.heroImage && (
                      <img
                        src={city.heroImage}
                        alt={city.name[language]}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2233]/85 via-[#0F2233]/15 to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#D95D39] px-1.5 text-[11px] font-extrabold text-white shadow-xs">
                      {city.plateCode}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="font-[family-name:var(--font-display)] text-lg font-bold leading-tight">
                        {city.name[language]}
                      </div>
                      <div className="text-[11px] text-white/80">
                        {city.region[language]}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {city.tagline[language]}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-slate-500">
                      <span>
                        {pCount} {language === "tr" ? "mekan" : "spots"} •{" "}
                        {dCount} {language === "tr" ? "yemek" : "dishes"}
                        {fCount > 0 ? ` • ${fCount}` : ""}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D95D39] transition group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6-Pillar Feature Highlights */}
        <section className="border-y border-slate-200/70 bg-white/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="max-w-2xl mb-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F2233]">
                {language === "tr"
                  ? "Bir Gezginin İhtiyacı Olan Her Şey Tek Yerde"
                  : "Everything a Traveler Needs in One Place"}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {language === "tr"
                  ? "Üyelik zorunluluğu yok, reklam çerezi yok — sadece gerçek yerel bilgi."
                  : "No sign-up wall, no ad tracking — just honest local guidance."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onSelectCity("denizli", "places")}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAF8F5] p-5 text-left transition hover:border-[#D95D39]/40 hover:bg-white hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FDF0EB] text-[#D95D39]">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? "İnteraktif Harita & Rota Planlayıcı"
                    : "Interactive Map & Route Planner"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "OpenStreetMap ve uydu görünümü, canlı GPS konumu, yürüyüş/araç süreleri ve tek tıkla rota oluşturma."
                    : "OpenStreetMap & satellite toggle, live GPS location, walking/driving ETAs, and one-tap route planning."}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectCity("denizli", "dishes")}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAF8F5] p-5 text-left transition hover:border-[#D95D39]/40 hover:bg-white hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                  <Utensils className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? `Ne Yenir? (${totalDishes} Yöresel Lezzet)`
                    : `Local Food (${totalDishes} Regional Dishes)`}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "Sponsorlu restoran listesi yerine her ilin gerçek coğrafi işaretli yemekleri ve 'Nasıl yenir?' tüyoları."
                    : "Skip tourist traps: discover authentic regional dishes with real photos and local eating tips."}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectCity("denizli", "history")}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAF8F5] p-5 text-left transition hover:border-[#D95D39]/40 hover:bg-white hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? "Kronolojik Şehir Tarihçesi"
                    : "Chronological City History"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "Antik çağlardan günümüze şehirlerin hikayesini dönem dönem oku, ilgili kalıntıyı haritada gör."
                    : "Read each city's timeline from antiquity to today and jump straight to its landmarks on the map."}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectCity("denizli", "facts")}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAF8F5] p-5 text-left transition hover:border-[#D95D39]/40 hover:bg-white hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? `Ortam Bilgisi (${totalFacts} Yerel Gerçek)`
                    : `Fun Facts (${totalFacts} Local Secrets)`}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "Gezerken arkadaşlarına anlatabileceğin şaşırtıcı yerel bilgiler, karıştır kartı ve paylaşım desteği."
                    : "Surprising conversation-starter facts you can shuffle, share, and pinpoint on the city map."}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectCity("denizli", "transit")}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAF8F5] p-5 text-left transition hover:border-[#D95D39]/40 hover:bg-white hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                  <TrainFront className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? "81 İl Ulaşım Kartları"
                    : "81-Province Transit Cards"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "Her ilin toplu taşıma kartı, temassız kredi kartı durumu, resmi mobil uygulamaları ve dolmuş/nakit rehberi."
                    : "Every province's transit card name, contactless card support, official app links, and cash instructions."}
                </p>
              </button>

              <button
                type="button"
                onClick={onOpenCurrency}
                className="group rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-5 text-left transition hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md cursor-pointer"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                  <Banknote className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0F2233]">
                  {language === "tr"
                    ? "TCMB Döviz & Dolandırıcılık Kalkanı"
                    : "Central Bank FX & Scam Shield"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {language === "tr"
                    ? "Canlı T.C. Merkez Bankası kurlarıyla döviz bürosunun verdiği teklifin adil olup olmadığını anında kontrol et."
                    : "Compare any exchange booth quote against live Turkish Central Bank rates to avoid tourist markups."}
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* All 81 Provinces Directory */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F2233]">
                {language === "tr"
                  ? "Türkiye’nin 81 İli"
                  : "All 81 Provinces of Turkey"}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {language === "tr"
                  ? "Bölgeye göre filtrele, 01 Adana’dan 81 Düzce’ye dilediğin şehri aç."
                  : "Filter by region and jump into any province from 01 Adana to 81 Düzce."}
              </p>
            </div>
          </div>

          {/* Region Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {REGIONS.map((region) => {
              const active = activeRegion === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveRegion(region.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#14212E] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#14212E]"
                  }`}
                >
                  {region.label[language]}
                </button>
              );
            })}
          </div>

          {/* Compact 81-City Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {regionCities.map((city) => {
              const pCount = placesCountByCity[city.id] ?? 0;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectCity(city.id)}
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5 text-left transition hover:border-[#D95D39]/50 hover:bg-[#FDF0EB]/50 cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#14212E]/90 text-[10px] font-extrabold text-white group-hover:bg-[#D95D39] transition">
                      {city.plateCode}
                    </span>
                    <span className="text-xs font-bold text-[#14212E] truncate">
                      {city.name[language]}
                    </span>
                  </div>
                  {pCount > 0 && (
                    <span className="shrink-0 text-[10px] font-semibold text-slate-400">
                      {pCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer with KVKK & GDPR Links */}
      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-6 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Trust Your Local"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>
              {language === "tr"
                ? "81 İl İçin Bağımsız Yerel Şehir Rehberi"
                : "Independent Local City Guide for All 81 Provinces"}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
            <button
              type="button"
              onClick={onOpenPrivacySettings}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-[#14212E] cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {language === "tr" ? "Gizlilik Ayarları" : "Privacy Settings"}
              </span>
            </button>
            <Link
              href="/privacy"
              className="text-slate-600 hover:text-[#D95D39] hover:underline"
            >
              {language === "tr"
                ? "KVKK & GDPR Aydınlatma Metni"
                : "KVKK & GDPR Privacy Policy"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
