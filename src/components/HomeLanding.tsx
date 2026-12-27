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
import { t } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import TravelerEssentialsCard from "@/components/TravelerEssentialsCard";
import PackerMascot from "@/components/PackerMascot";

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
  onChangeLanguage: (lang: Language) => void;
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
  onChangeLanguage,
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
    <div className="h-[100dvh] w-full overflow-hidden bg-[#FAF8F5] text-[#14212E] flex flex-col">
      <div
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain custom-scroll"
        style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
      >
      <main>
        {/* Cinematic Full-Bleed Travel Hero Section (Seamless with Header) */}
        <section className="relative overflow-hidden bg-[#08131E]">
          {/* Full-bleed Cappadocia illustrated backdrop */}
          <img
            src="/images/cities/nevsehir.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08131E]/80 via-[#0F2233]/72 to-[#08131E]/95" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(245,106,0,0.22),transparent_55%)]" />

          {/* Seamless Integrated Transparent Header */}
          <header className="relative z-[400] safe-top">
            <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 pt-2">
              <div className="flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md px-3 py-1.5 shadow-md ring-1 ring-white/30">
                <img
                  src="/images/logo.png"
                  alt="Trust Your Local"
                  className="h-9 sm:h-10 w-auto object-contain select-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenCurrency}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 backdrop-blur-md px-3 py-2 text-xs font-bold text-emerald-200 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30 cursor-pointer"
                >
                  <Banknote className="w-4 h-4 text-emerald-300" />
                  <span className="hidden sm:inline">
                    {t(language, {
                      tr: "TCMB Döviz",
                      en: "Official FX",
                      de: "Wechselkurse",
                      pl: "Kursy walut",
                      ru: "Курсы ЦБ",
                      nl: "Wisselkoersen",
                      lt: "Valiutų kursai",
                    })}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCityPicker}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 backdrop-blur-md px-3 sm:px-3.5 py-2 text-xs font-bold text-white ring-1 ring-white/25 shadow-sm transition hover:bg-[#F56A00] hover:ring-[#F56A00] cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#F56A00]" />
                  <span>
                    {t(language, {
                      tr: "81 İl",
                      en: "81 Cities",
                      de: "81 Städte",
                      pl: "81 miast",
                      ru: "81 город",
                      nl: "81 steden",
                      lt: "81 miestas",
                    })}
                  </span>
                </button>

                <ThemeToggle />
                <LanguageSwitcher lang={language} onChange={onChangeLanguage} />
              </div>
            </div>
          </header>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy & Instant City Search */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md pl-1.5 pr-4 py-1 text-xs font-bold text-white shadow-lg">
                  <PackerMascot size={28} />
                  <span>
                    {t(language, {
                      tr: "Türkiye’nin 81 İli • %100 Yerel Rehber",
                      en: "All 81 Provinces of Turkey • 100% Local Guide",
                      de: "Alle 81 Provinzen der Türkei • 100 % Lokaler Guide",
                      pl: "Wszystkie 81 prowincji Turcji • 100% lokalny przewodnik",
                      ru: "Все 81 провинция Турции • 100% локальный гид",
                      nl: "Alle 81 provincies van Turkije • 100% lokale gids",
                      lt: "Visos 81 Turkijos provincijos • 100 % vietinis gidas",
                    })}
                  </span>
                </div>

                <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08] drop-shadow-sm">
                  {language === "tr" ? (
                    <>
                      Türkiye’yi turist gibi değil,{" "}
                      <span className="text-[#F56A00]">yerlisi gibi</span>{" "}
                      keşfet.
                    </>
                  ) : language === "de" ? (
                    <>
                      Entdecke die Türkei{" "}
                      <span className="text-[#F56A00]">wie ein Einheimischer</span>,
                      nicht wie ein Tourist.
                    </>
                  ) : language === "pl" ? (
                    <>
                      Odkrywaj Turcję{" "}
                      <span className="text-[#F56A00]">jak lokalny mieszkaniec</span>,
                      nie jak turysta.
                    </>
                  ) : language === "ru" ? (
                    <>
                      Откройте Турцию{" "}
                      <span className="text-[#F56A00]">как местный житель</span>,
                      а не как турист.
                    </>
                  ) : language === "nl" ? (
                    <>
                      Ontdek Turkije{" "}
                      <span className="text-[#F56A00]">als een local</span>, niet
                      als een toerist.
                    </>
                  ) : language === "lt" ? (
                    <>
                      Atraskite Turkiją{" "}
                      <span className="text-[#F56A00]">kaip vietinis</span>, o ne
                      kaip turistas.
                    </>
                  ) : (
                    <>
                      Explore Turkey{" "}
                      <span className="text-[#F56A00]">like a local</span>, not
                      a tourist.
                    </>
                  )}
                </h1>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-200/90">
                  {t(language, {
                    tr: "Merhaba, ben Packer! 81 ilde turist tuzaklarından uzak, gerçek fotoğraflı mekanlar, yöresel tatlar, ulaşım kartları ve canlı TCMB döviz kalkanıyla Türkiye’yi birlikte keşfedelim.",
                    en: "Hi, I’m Packer! Let’s explore all 81 provinces of Turkey together—real-photo local spots, regional food, transit cards, and a live Central Bank FX scam shield, zero tourist traps.",
                    de: "Hi, ich bin Packer! Entdecken wir gemeinsam alle 81 Provinzen der Türkei – echte lokale Orte, regionale Küche, ÖPNV-Karten und Live-Wechselkurse ganz ohne Touristenfallen.",
                    pl: "Cześć, jestem Packer! Odkryjmy razem wszystkie 81 prowincji Turcji – sprawdzone lokalne miejsca, kuchnia regionalna, karty komunikacji i oficjalne kursy walut bez pułapek.",
                    ru: "Привет, я Пакер! Давай вместе откроем все 81 провинцию Турции — честные местные места, кухня, транспортные карты и официальный курс ЦБ без туристических ловушек.",
                    nl: "Hoi, ik ben Packer! Laten we samen alle 81 provincies van Turkije ontdekken – echte lokale plekken, streekgerechten, OV-kaarten en live wisselkoersen zonder toeristenvallen.",
                    lt: "Labas, aš Packer! Atraskime kartu visas 81 Turkijos provincijas – tikros vietinės vietos, tradicinė virtuvė, transporto kortelės ir oficialūs valiutų kursai be spąstų turistams.",
                  })}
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
                      placeholder={t(language, {
                        tr: "Şehir, plaka veya bölge ara (ör. Denizli, 20, Kapadokya...)",
                        en: "Search city, plate code, or place (e.g. Denizli, Istanbul, Cappadocia...)",
                        de: "Stadt, Kennzeichen oder Region suchen (z. B. Denizli, Istanbul, Kappadokien...)",
                        pl: "Szukaj miasta, kodu lub regionu (np. Denizli, Stambuł, Kapadocja...)",
                  ru: "Поиск города, кода региона или места (напр. Денизли, Стамбул, Каппадокия...)",
                  nl: "Zoek stad, kenteken of plaats (bijv. Denizli, Istanbul, Cappa­docië...)",
                  lt: "Ieškoti miesto, valstybinio numerio kodo arba vietos (pvz., Denizli, Stambulas, Kapadokija...)",
                      })}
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
                      <span>
                        {t(language, {
                          tr: "Keşfet",
                          en: "Explore",
                          de: "Entdecken",
                          pl: "Odkryj",
                  ru: "Исследовать",
                  nl: "Verkennen",
                  lt: "Naršyti",
                        })}
                      </span>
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
                                  {t(language, {
                                    tr: "mekan",
                                    en: "spots",
                                    de: "Orte",
                                    pl: "miejsc",
                  ru: "мест",
                  nl: "plaatsen",
                  lt: "vietos",
                                  })}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="px-4 py-4 text-xs text-slate-500 text-center">
                          {t(language, {
                            tr: "Eşleşen il bulunamadı. 81 ilin tamamına göz atabilirsiniz.",
                            en: "No matching province found. Browse all 81 provinces below.",
                            de: "Keine passende Provinz gefunden. Unten findest du alle 81 Provinzen.",
                            pl: "Nie znaleziono prowincji. Przeglądaj wszystkie 81 prowincji poniżej.",
                  ru: "Подходящая провинция не найдена. Просмотрите все 81 провинцию ниже.",
                  nl: "Geen overeenkomende provincie gevonden. Blader hieronder door alle 81 provincies.",
                  lt: "Atitinkančios provincijos nerasta. Naršykite visas 81 provinciją žemiau.",
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </form>

                {/* Quick Jump Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-slate-300 mr-1">
                    {t(language, {
                      tr: "Hızlı Başla:",
                      en: "Quick Jump:",
                      de: "Schnellstart:",
                      pl: "Szybki wybór:",
                  ru: "Быстрый переход:",
                  nl: "Snelle sprong:",
                  lt: "Greitasis perėjimas:",
                    })}
                  </span>
                  {featuredCities.slice(0, 6).map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => onSelectCity(city.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:border-[#F56A00] hover:bg-[#F56A00] cursor-pointer"
                    >
                      <span className="text-[10px] font-extrabold text-[#F56A00] group-hover:text-white">
                        {city.plateCode}
                      </span>
                      <span>{city.name[language]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Visual — Meet Packer Glassmorphic Showcase */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[32px] border border-white/20 bg-white/10 backdrop-blur-xl p-4 shadow-2xl shadow-black/40">
                  <div
                    className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl px-4 pt-5 pb-4 text-center border border-[#F3D8C8]/70"
                    style={{ backgroundColor: "#FFFFFF" }}
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#B84726] ring-1 ring-[#F3D8C8] shadow-2xs">
                      <span>
                        {t(language, {
                          tr: "Packer ile Tanış! 🐾",
                          en: "Meet Packer! 🐾",
                          de: "Lern Packer kennen! 🐾",
                          pl: "Poznaj Packera! 🐾",
                          ru: "Познакомься с Пакером! 🐾",
                          nl: "Maak kennis met Packer! 🐾",
                          lt: "Susipažink su Packer! 🐾",
                        })}
                      </span>
                    </div>
                    <img
                      src="/images/packer-wave.jpg"
                      alt="Packer — Trust Your Local"
                      className="mt-2 h-52 w-52 sm:h-60 sm:w-60 object-contain mix-blend-multiply select-none transition duration-300 hover:scale-[1.03]"
                    />
                    <p className="mt-1 max-w-xs text-xs font-medium leading-snug text-[#6B3220]">
                      {t(language, {
                        tr: "81 ilde turist tuzaklarından uzak, en samimi yerel tavsiyeler benden sorulur!",
                        en: "Your friendly calico buddy for honest local tips across all 81 provinces!",
                        de: "Dein freundlicher Reisebegleiter für ehrliche lokale Tipps in allen 81 Provinzen!",
                        pl: "Twój przyjazny koci przewodnik po lokalnych perełkach w całych 81 prowincjach!",
                        ru: "Твой дружелюбный кот-гид с честными местными советами по всем 81 провинциям!",
                        nl: "Jouw gezellige reismaatje voor eerlijke lokale tips in alle 81 provincies!",
                        lt: "Tavo draugiškas kelionių bičiulis su tikrais vietiniais patarimais visose 81 provincijose!",
                      })}
                    </p>
                  </div>

                  {/* Mini Stat Row */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-[#0F2233]">
                        81
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {t(language, {
                          tr: "İl Rehberi",
                          en: "Provinces",
                          de: "Provinzen",
                          pl: "Prowincji",
                  ru: "Провинции",
                  nl: "Provincies",
                  lt: "Provincijos",
                        })}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-[#D95D39]">
                        {totalPlaces}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {t(language, {
                          tr: "Yerel Mekan",
                          en: "Curated Spots",
                          de: "Ausgewählte Orte",
                          pl: "Wybrane miejsca",
                  ru: "Избранные места",
                  nl: "Uitgelichte plekken",
                  lt: "Saugomos vietos",
                        })}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF8F5] px-3 py-2.5 text-center border border-slate-100">
                      <div className="text-lg font-extrabold text-emerald-700">
                        {totalDishes}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {t(language, {
                          tr: "Yöresel Tat",
                          en: "Local Dishes",
                          de: "Lokale Gerichte",
                          pl: "Lokalne dania",
                  ru: "Местные блюда",
                  nl: "Lokale gerechten",
                  lt: "Vietiniai patiekalai",
                        })}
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
                {t(language, {
                  tr: "Öne Çıkan Rotalar",
                  en: "Featured Destinations",
                  de: "Beliebte Reiseziele",
                  pl: "Polecane kierunki",
                  ru: "Популярные направления",
                  nl: "Uitgelichte bestemmingen",
                  lt: "Populiariausios kryptys",
                })}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t(language, {
                  tr: "Bir şehir seç, interaktif harita ve yerel rehber anında açılsın.",
                  en: "Pick a city to launch its interactive map, local food guide, and transit tips.",
                  de: "Wähle eine Stadt für die interaktive Karte, lokale Küche und ÖPNV-Tipps.",
                  pl: "Wybierz miasto, aby otworzyć interaktywną mapę, lokalną kuchnię i porady o transporcie.",
                  ru: "Выберите город, чтобы открыть интерактивную карту, гид по местной кухне и советы по транспорту.",
                  nl: "Kies een stad om de interactieve kaart, lokale gids en reistips te openen.",
                  lt: "Pasirinkite miestą, kad atidarytumėte jo interaktyvų žemėlapį, vietinio maisto gidą ir kelionės patarimus.",
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCityPicker}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#14212E] shadow-2xs transition hover:border-[#D95D39]/50 hover:text-[#D95D39] cursor-pointer"
            >
              <span>
                {t(language, {
                  tr: "81 İlin Tamamını Ara",
                  en: "Search All 81 Provinces",
                  de: "Alle 81 Provinzen durchsuchen",
                  pl: "Przeszukaj wszystkie 81 prowincji",
                  ru: "Поиск по всем 81 провинциям",
                  nl: "Doorzoek alle 81 provincies",
                  lt: "Ieškoti visose 81 provincijoje",
                })}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredCities.map((city) => {
              const pCount = placesCountByCity[city.id] ?? 0;
              const dCount = dishesCountByCity[city.id] ?? 0;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectCity(city.id)}
                  className="group relative h-72 w-full overflow-hidden rounded-[28px] bg-[#0F2233] text-left shadow-md shadow-slate-950/15 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
                >
                  {city.heroImage && (
                    <img
                      src={city.heroImage}
                      alt={city.name[language]}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-108"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08131E]/95 via-[#0F2233]/35 to-[#0F2233]/20" />

                  {/* Top-left Frosted Glass Plate + Region Pill */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2233]/65 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20">
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F56A00] px-1 text-[9px] font-extrabold text-white">
                        {city.plateCode}
                      </span>
                      <span className="uppercase tracking-wider text-[10px]">
                        {city.region[language]}
                      </span>
                    </span>
                  </div>

                  {/* Bottom Full-Bleed Editorial Content + Circular Arrow Button */}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-tight">
                          {city.name[language]}
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-white/80 line-clamp-2">
                          {city.tagline[language]}
                        </p>
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-white/95 ring-1 ring-white/15">
                          <span>
                            {pCount}{" "}
                            {t(language, {
                              tr: "mekan",
                              en: "spots",
                              de: "Orte",
                              pl: "miejsc",
                              ru: "мест",
                              nl: "plaatsen",
                              lt: "vietos",
                            })}
                          </span>
                          <span>·</span>
                          <span>
                            {dCount}{" "}
                            {t(language, {
                              tr: "yemek",
                              en: "dishes",
                              de: "Gerichte",
                              pl: "dań",
                              ru: "блюд",
                              nl: "gerechten",
                              lt: "patiekalai",
                            })}
                          </span>
                        </div>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0F2233] shadow-lg transition duration-300 group-hover:bg-[#F56A00] group-hover:text-white group-hover:scale-105">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <TravelerEssentialsCard language={language} />

        {/* 6-Pillar Feature Highlights */}
        <section className="border-y border-slate-200/70 bg-white/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="max-w-2xl mb-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F2233]">
                {t(language, {
                  tr: "Bir Gezginin İhtiyacı Olan Her Şey Tek Yerde",
                  en: "Everything a Traveler Needs in One Place",
                  de: "Alles, was Reisende brauchen – an einem Ort",
                  pl: "Wszystko, czego potrzebuje podróżnik, w jednym miejscu",
                  ru: "Все, что нужно путешественнику, в одном месте",
                  nl: "Alles wat een reiziger nodig heeft op één plek",
                  lt: "Viskas, ko reikia keliautojui, vienoje vietoje",
                })}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {t(language, {
                  tr: "Üyelik zorunluluğu yok, reklam çerezi yok — sadece gerçek yerel bilgi.",
                  en: "No sign-up wall, no ad tracking — just honest local guidance.",
                  de: "Keine Registrierungspflicht, kein Werbe-Tracking – nur ehrliche lokale Tipps.",
                  pl: "Bez obowiązku rejestracji i bez śledzenia reklamowego – tylko rzetelne lokalne wskazówki.",
                  ru: "Никаких регистраций и рекламной слежки — только честные местные советы.",
                  nl: "Geen registratiemuur, geen advertentietracking — alleen eerlijk lokaal advies.",
                  lt: "Jokių registracijos sienų, jokių skelbimų sekių — tik sąžiningi vietiniai patarimai.",
                })}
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
                  {t(language, {
                    tr: "İnteraktif Harita & Rota Planlayıcı",
                    en: "Interactive Map & Route Planner",
                    de: "Interaktive Karte & Routenplaner",
                    pl: "Interaktywna mapa i planer trasy",
                  ru: "Интерактивная карта и планировщик маршрутов",
                  nl: "Interactieve kaart en routeplanner",
                  lt: "Interaktyvus žemėlapis ir maršrutų planuoklis",
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "OpenStreetMap ve uydu görünümü, canlı GPS konumu, yürüyüş/araç süreleri ve tek tıkla rota oluşturma.",
                    en: "OpenStreetMap & satellite toggle, live GPS location, walking/driving ETAs, and one-tap route planning.",
                    de: "OpenStreetMap & Satellitenansicht, Live-GPS, Geh-/Fahrzeiten und Routenplanung mit einem Klick.",
                    pl: "OpenStreetMap i widok satelitarny, lokalizacja GPS na żywo, czasy przejścia/dojazdu i szybkie planowanie trasy.",
                  ru: "Переключение OpenStreetMap и спутника, GPS в реальном времени, время в пути пешком/на машине и построение маршрута в один клик.",
                  nl: "OpenStreetMap- en satellietweergave, live GPS-locatie, wandel-/rijtijden en routeplanning met één tik.",
                  lt: "OpenStreetMap ir palydovo perjungimas, tiesioginė GPS vieta, pėsčiųjų / automobilių laikas ir maršrutas vienu paspaudimu.",
                  })}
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
                  {t(language, {
                    tr: `Ne Yenir? (${totalDishes} Yöresel Lezzet)`,
                    en: `Local Food (${totalDishes} Regional Dishes)`,
                    de: `Lokale Küche (${totalDishes} Spezialitäten)`,
                    pl: `Lokalna kuchnia (${totalDishes} dań regionalnych)`,
                  ru: `Местная еда (${totalDishes} региональных блюд)`,
                  nl: `Lokaal eten (${totalDishes} regionale gerechten)`,
                  lt: `Vietinis maistas (${totalDishes} regioniniai patiekalai)`,
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "Sponsorlu restoran listesi yerine her ilin gerçek coğrafi işaretli yemekleri ve 'Nasıl yenir?' tüyoları.",
                    en: "Skip tourist traps: discover authentic regional dishes with real photos and local eating tips.",
                    de: "Keine Touristenfallen: authentische regionale Gerichte mit echten Fotos und lokalen Genusstipps.",
                    pl: "Bez pułapek na turystów: autentyczne dania regionalne z prawdziwymi zdjęciami i lokalnymi poradami.",
                  ru: "Избегайте туристических ловушек: открывайте подлинные региональные блюда с реальными фото и советами от местных.",
                  nl: "Vermijd toeristenvallen: ontdek authentieke regionale gerechten met echte foto's en lokale eettips.",
                  lt: "Venkite turistinių vietų: atraskite autentiškus regioninius patiekalus su realiomis nuotraukomis ir vietinių patarimais.",
                  })}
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
                  {t(language, {
                    tr: "Kronolojik Şehir Tarihçesi",
                    en: "Chronological City History",
                    de: "Chronologische Stadtgeschichte",
                    pl: "Chronologiczna historia miast",
                  ru: "Хронологическая история города",
                  nl: "Chronologische stadsheschiedenis",
                  lt: "Chronologinė miesto istorija",
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "Antik çağlardan günümüze şehirlerin hikayesini dönem dönem oku, ilgili kalıntıyı haritada gör.",
                    en: "Read each city's timeline from antiquity to today and jump straight to its landmarks on the map.",
                    de: "Lies die Geschichte jeder Stadt von der Antike bis heute und spring direkt zu den Orten auf der Karte.",
                    pl: "Poznaj historię każdego miasta od starożytności po dziś i przejdź od razu do zabytków na mapie.",
                  ru: "Читайте хронику каждого города от античности до наших дней и переходите к его достопримечательностям на карте.",
                  nl: "Lees de tijdlijn van elke stad van de oudheid tot nu en spring direct naar de bezienswaardigheden op de kaart.",
                  lt: "Skaitykite kiekvieno miesto laiko juostą nuo senovės iki dabar ir keliaukite tiesiai prie jo lankytinų vietų žemėlapyje.",
                  })}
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
                  {t(language, {
                    tr: `Biliyor muydun? (${totalFacts} Yerel Gerçek)`,
                    en: `Did You Know? (${totalFacts} Local Facts)`,
                    de: `Wusstest du schon? (${totalFacts} Fakten)`,
                    pl: `Czy wiesz, że? (${totalFacts} faktów)`,
                    ru: `Знаете ли вы? (${totalFacts} фактов)`,
                    nl: `Wist je dat? (${totalFacts} feiten)`,
                    lt: `Ar žinojote? (${totalFacts} faktų)`,
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "Gezerken arkadaşlarına anlatabileceğin şaşırtıcı yerel bilgiler, karıştır kartı ve paylaşım desteği.",
                    en: "Surprising conversation-starter facts you can shuffle, share, and pinpoint on the city map.",
                    de: "Überraschende lokale Fakten zum Mischen, Teilen und direkten Anzeigen auf der Stadtkarte.",
                    pl: "Zaskakujące lokalne fakty, które możesz losować, udostępniać i odnaleźć na mapie miasta.",
                  ru: "Удивительные факты для беседы, которые можно перетасовывать, делиться ими и находить на карте города.",
                  nl: "Verrassende gespreksonderwerpen die je kunt schudden, delen en aanwijzen op de stadsplattegrond.",
                  lt: "Stebinantys pokalbių faktai, kuriais galite dalintis ir rasti juos miesto žemėlapyje.",
                  })}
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
                  {t(language, {
                    tr: "81 İl Ulaşım Kartları",
                    en: "81-Province Transit Cards",
                    de: "ÖPNV-Karten für alle 81 Provinzen",
                    pl: "Karty komunikacji dla 81 prowincji",
                  ru: "Транспортные карты 81 провинции",
                  nl: "OV-kaarten van 81 provincies",
                  lt: "81 provincijos transporto kortelės",
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "Her ilin toplu taşıma kartı, temassız kredi kartı durumu, resmi mobil uygulamaları ve dolmuş/nakit rehberi.",
                    en: "Every province's transit card name, contactless card support, official app links, and cash instructions.",
                    de: "ÖPNV-Karte jeder Provinz, kontaktloses Bezahlen, offizielle Apps und Hinweise zu Dolmuş & Bargeld.",
                    pl: "Nazwa karty miejskiej każdej prowincji, płatności zbliżeniowe, oficjalne aplikacje i wskazówki o gotówce.",
                  ru: "Названия транспортных карт всех провинций, поддержка бесконтактных карт, ссылки на официальные приложения и инструкции по оплате наличными.",
                  nl: "De naam van de OV-kaart van elke provincie, ondersteuning voor contactloze kaarten, links naar officiële apps en contant-instructies.",
                  lt: "Kiekvienos provincijos transporto kortelės pavadinimas, bekontakčių kortelių palaikymas, oficialios programėlės nuorodos ir grynųjų pinigų instrukcijos.",
                  })}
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
                  {t(language, {
                    tr: "TCMB Döviz & Dolandırıcılık Kalkanı",
                    en: "Central Bank FX & Scam Shield",
                    de: "Zentralbank-Kurse & Abzock-Schutz",
                    pl: "Kursy Banku Centralnego i ochrona przed zawyżaniem",
                  ru: "Курс Центробанка и защита от мошенничества",
                  nl: "Centrale Bank FX & Scam Shield",
                  lt: "Centrinio banko valiuta ir apsauga nuo sukčiavimo",
                  })}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(language, {
                    tr: "Canlı T.C. Merkez Bankası kurlarıyla döviz bürosunun verdiği teklifin adil olup olmadığını anında kontrol et.",
                    en: "Compare any exchange booth quote against live Turkish Central Bank rates to avoid tourist markups.",
                    de: "Vergleiche Wechselstuben-Kurse sofort mit den Live-Kursen der türkischen Zentralbank.",
                    pl: "Porównuj oferty kantorów z oficjalnymi kursami Banku Centralnego Turcji, aby uniknąć przepłacania.",
                  ru: "Сравнивайте предложения любых обменников с актуальными курсами Центрального банка Турции, чтобы избежать туристических наценок.",
                  nl: "Vergelijk de offerte van elk wisselkantoor met de live tarieven van de Turkse Centrale Bank om toeristentoeslagen te vermijden.",
                  lt: "Palyginkite bet kurio keityklos pasiūlymą su gyvais Turkijos centrinio banko kursais, kad išvengtumėte turistinių antkainių.",
                  })}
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
                {t(language, {
                  tr: "Türkiye’nin 81 İli",
                  en: "All 81 Provinces of Turkey",
                  de: "Alle 81 Provinzen der Türkei",
                  pl: "Wszystkie 81 prowincji Turcji",
                  ru: "Все 81 провинция Турции",
                  nl: "Alle 81 provincies van Turkije",
                  lt: "Visos 81 Turkijos provincijos",
                })}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t(language, {
                  tr: "Bölgeye göre filtrele, 01 Adana’dan 81 Düzce’ye dilediğin şehri aç.",
                  en: "Filter by region and jump into any province from 01 Adana to 81 Düzce.",
                  de: "Nach Region filtern und jede Provinz von 01 Adana bis 81 Düzce öffnen.",
                  pl: "Filtruj według regionu i otwórz dowolną prowincję od 01 Adana po 81 Düzce.",
                  ru: "Фильтруйте по регионам и переходите к любой провинции от 01 Адана до 81 Дюздже.",
                  nl: "Filter op regio en spring naar elke provincie van 01 Adana tot 81 Düzce.",
                  lt: "Filtruokite pagal regioną ir pereikite į bet kurią provinciją nuo 01 Adanos iki 81 Düzce.",
                })}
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
      <footer className="border-t border-slate-200/80 bg-white pb-8 safe-bottom">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-6 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Trust Your Local"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>
              {t(language, {
                tr: "81 İl İçin Bağımsız Yerel Şehir Rehberi",
                en: "Independent Local City Guide for All 81 Provinces",
                de: "Unabhängiger lokaler Stadtführer für alle 81 Provinzen",
                pl: "Niezależny lokalny przewodnik po wszystkich 81 prowincjach",
                  ru: "Независимый местный путеводитель по всем 81 провинциям",
                  nl: "Onafhankelijke lokale stadsgids voor alle 81 provincies",
                  lt: "Nepriklausomas vietinis miesto gidas visoms 81 provincijoms",
              })}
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
                {t(language, {
                  tr: "Gizlilik Ayarları",
                  en: "Privacy Settings",
                  de: "Datenschutzeinstellungen",
                  pl: "Ustawienia prywatności",
                  ru: "Настройки конфиденциальности",
                  nl: "Privacy-instellingen",
                  lt: "Privatumo nustatymai",
                })}
              </span>
            </button>
            <Link
              href="/privacy"
              className="text-slate-600 hover:text-[#D95D39] hover:underline"
            >
              {t(language, {
                tr: "KVKK & GDPR Aydınlatma Metni",
                en: "KVKK & GDPR Privacy Policy",
                de: "Datenschutzerklärung (DSGVO)",
                pl: "Polityka prywatności (RODO)",
                  ru: "Политика конфиденциальности KVKK и GDPR",
                  nl: "KVKK & GDPR-privacybeleid",
                  lt: "KVKK ir BDAR privatumo politika",
              })}
            </Link>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
