"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  Compass,
  Landmark,
  MapPin,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrainFront,
  Utensils,
  X,
} from "lucide-react";
import { City, Language } from "@/types/guide";
import { t } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import TravelerEssentialsCard from "@/components/TravelerEssentialsCard";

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

interface ShowcaseItem {
  cityId: string;
  heroBg: string;
  image: string;
  dishImage: string;
  title: Record<Language, string>;
  badge: Record<Language, string>;
  dish: Record<Language, string>;
  trapTitle: Record<Language, string>;
  trapLine1: Record<Language, string>;
  trapLine2: Record<Language, string>;
  packerTip: Record<Language, string>;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    cityId: "nevsehir",
    heroBg: "/images/hero-sky-cappadocia.jpg",
    image: "/images/cities/nevsehir.jpg",
    dishImage:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/TestiKebabGoreme.jpg/960px-TestiKebabGoreme.jpg",
    title: {
      tr: "Kapadokya",
      en: "Cappadocia",
      de: "Kappadokien",
      pl: "Kapadocja",
      ru: "Каппадокия",
      nl: "Cappadocië",
      lt: "Kapadokija",
    },
    badge: {
      tr: "UNESCO · 12 Mekan",
      en: "UNESCO · 12 Spots",
      de: "UNESCO · 12 Orte",
      pl: "UNESCO · 12 Miejsc",
      ru: "ЮНЕСКО · 12 Мест",
      nl: "UNESCO · 12 Plekken",
      lt: "UNESCO · 12 Vietų",
    },
    dish: {
      tr: "Testi Kebabı · Ürgüp",
      en: "Pottery Kebab · Ürgüp",
      de: "Testi-Kebab · Ürgüp",
      pl: "Testi Kebab · Ürgüp",
      ru: "Тести-кебаб · Ургюп",
      nl: "Testi Kebab · Ürgüp",
      lt: "Testi kebabas · Ürgüp",
    },
    trapTitle: {
      tr: "Sponsorlu Tur Listesi",
      en: "Sponsored Top-10 List",
      de: "Gesponserte Top-10-Liste",
      pl: "Sponsorowana lista Top 10",
      ru: "Рекламный список Топ-10",
      nl: "Gesponsorde Top-10 lijst",
      lt: "Remiamas Top 10 sąrašas",
    },
    trapLine1: {
      tr: "Komisyonlu halı & hediyelik durakları",
      en: "Commission-heavy souvenir stops",
      de: "Überteuerte Souvenir-Stopps",
      pl: "Drogie przystanki z pamiątkami",
      ru: "Дорогие сувенирные ловушки",
      nl: "Dure souvenir-stops op commissie",
      lt: "Brangios suvenyrų stotelės",
    },
    trapLine2: {
      tr: "Gerçek kurdan %18 pahalı döviz bürosu",
      en: "Exchange booth 18% above real rate",
      de: "Wechselstube 18 % über echtem Kurs",
      pl: "Kantor o 18% droższy od kursu",
      ru: "Обменник на 18% выше курса ЦБ",
      nl: "Wisselkantoor 18% boven echte koers",
      lt: "Valiutos keitykla 18 % brangesnė",
    },
    packerTip: {
      tr: "Gün doğumunda Kızılçukur seyir tepesine 05:30’da çık, Göreme Açık Hava Müzesi’nde MüzeKart kullan ve testi kebabını ana cadde yerine Ürgüp’ün ara sokaklarında dene.",
      en: "Climb Red Valley viewpoint by 05:30 for sunrise balloons, use MuseumPass at Göreme Open Air Museum, and try pottery kebab on Ürgüp’s backstreets instead of the main strip.",
      de: "Sei um 05:30 am Red Valley Aussichtspunkt für die Ballons, nutze den MuseumPass in Göreme und probiere Testi-Kebab in Ürgüps Seitenstraßen.",
      pl: "Wejdź na punkt widokowy w Czerwonej Dolinie o 05:30, użyj MuseumPass w Göreme i spróbuj testi kebabu w bocznych uliczkach Ürgüp.",
      ru: "Поднимись на смотровую Красной долины к 05:30 ради шаров, используй MuseumPass в Гёреме и попробуй тести-кебаб в тихих переулках Ургюпа.",
      nl: "Ga om 05:30 naar Red Valley voor de luchtballonnen, gebruik MuseumPass in Göreme en eet testi kebab in de zijstraatjes van Ürgüp.",
      lt: "05:30 užlipk į Raudonojo slėnio apžvalgos aikštelę, naudok MuseumPass Göreme ir paragauk testi kebabo Ürgüp skersgatviuose.",
    },
  },
  {
    cityId: "istanbul",
    heroBg: "/images/hero-sky-istanbul.jpg",
    image: "/images/cities/istanbul.jpg",
    dishImage:
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Fish_sandwich%2C_Istanbul%2C_Turkey.JPG",
    title: {
      tr: "İstanbul",
      en: "Istanbul",
      de: "Istanbul",
      pl: "Stambuł",
      ru: "Стамбул",
      nl: "Istanbul",
      lt: "Stambulas",
    },
    badge: {
      tr: "UNESCO · 22 Mekan",
      en: "UNESCO · 22 Spots",
      de: "UNESCO · 22 Orte",
      pl: "UNESCO · 22 Miejsca",
      ru: "ЮНЕСКО · 22 Места",
      nl: "UNESCO · 22 Plekken",
      lt: "UNESCO · 22 Vietos",
    },
    dish: {
      tr: "Islak Hamburger & Balık Ekmek",
      en: "Balık Ekmek & Simit · Karaköy",
      de: "Balık Ekmek & Simit · Karaköy",
      pl: "Balık Ekmek & Simit · Karaköy",
      ru: "Балык Экмек · Каракёй",
      nl: "Balık Ekmek & Simit · Karaköy",
      lt: "Balık Ekmek · Karaköy",
    },
    trapTitle: {
      tr: "Klasik Turist Rehberi",
      en: "Generic Travel Blog",
      de: "Standard-Reiseblog",
      pl: "Zwykły blog turystyczny",
      ru: "Шаблонный тревел-блог",
      nl: "Standaard reisblog",
      lt: "Įprastas kelionių tinklaraštis",
    },
    trapLine1: {
      tr: "Sultanahmet’te 3 katı fiyatlı menüler",
      en: "3x inflated menus near Sultanahmet",
      de: "3x überteuerte Menüs am Sultanahmet",
      pl: "3x zawyżone ceny przy Sultanahmet",
      ru: "Меню в 3 раза дороже у Султанахмета",
      nl: "3x te dure menu’s rond Sultanahmet",
      lt: "3 kartus brangesni meniu centre",
    },
    trapLine2: {
      tr: "Taksi yerine vapur & İstanbulkart belirsiz",
      en: "No clue about ferries or Istanbulkart",
      de: "Keine Infos zu Fähren & Istanbulkart",
      pl: "Brak porad o promach i Istanbulkart",
      ru: "Ни слова про паромы и Istanbulkart",
      nl: "Geen uitleg over veerboten of OV-kaart",
      lt: "Jokių patarimų apie keltus ir korteles",
    },
    packerTip: {
      tr: "Eminönü’nden Kadıköy’e şehir hatları vapuruyla geç, İstanbulkart’ı sarı biletmatikten al ve gün batımında Galata yerine Salacak sahilinde çay iç.",
      en: "Take the public ferry from Eminönü to Kadıköy with an Istanbulkart from yellow kiosks, and watch sunset over tea on the Salacak waterfront.",
      de: "Nimm die öffentliche Fähre von Eminönü nach Kadıköy mit der Istanbulkart und genieße den Sonnenuntergang bei Tee am Ufer von Salacak.",
      pl: "Popłyń miejskim promem z Eminönü do Kadıköy z kartą Istanbulkart i obejrzyj zachód słońca przy herbacie na nabrzeżu Salacak.",
      ru: "Переплыви Босфор на городском пароме из Эминёню в Кадыкёй по Istanbulkart и встреть закат с чаем на набережной Саладжак.",
      nl: "Neem de openbare veerboot van Eminönü naar Kadıköy met een Istanbulkart en drink thee bij zonsondergang aan de kade van Salacak.",
      lt: "Plauk viešuoju keltu iš Eminönü į Kadıköy su Istanbulkart ir stebėk saulėlydį su arbata Salacak krantinėje.",
    },
  },
  {
    cityId: "denizli",
    heroBg: "/images/hero-sky-pamukkale.jpg",
    image: "/images/cities/denizli.jpg",
    dishImage:
      "https://iasbh.tmgrup.com.tr/3e3561/1200/627/0/167/2048/1237?u=https://isbh.tmgrup.com.tr/sbh/2019/05/17/denizli-kebabi-nasil-yapilir-denizli-kebabi-nasil-yenir-1558100749620.jpg",
    title: {
      tr: "Pamukkale & Denizli",
      en: "Pamukkale & Denizli",
      de: "Pamukkale & Denizli",
      pl: "Pamukkale i Denizli",
      ru: "Памуккале и Денизли",
      nl: "Pamukkale & Denizli",
      lt: "Pamukalė ir Denizlis",
    },
    badge: {
      tr: "UNESCO · 16 Mekan",
      en: "UNESCO · 16 Spots",
      de: "UNESCO · 16 Orte",
      pl: "UNESCO · 16 Miejsc",
      ru: "ЮНЕСКО · 16 Мест",
      nl: "UNESCO · 16 Plekken",
      lt: "UNESCO · 16 Vietų",
    },
    dish: {
      tr: "Denizli Tandır Kebabı · Kaleiçi",
      en: "Denizli Tandır Kebab · Kaleiçi",
      de: "Denizli Tandır-Kebab · Kaleiçi",
      pl: "Denizli Tandır Kebab · Kaleiçi",
      ru: "Денизли Тандыр Кебаб · Калеичи",
      nl: "Denizli Tandır Kebab · Kaleiçi",
      lt: "Denizli Tandır kebabas · Kaleiçi",
    },
    trapTitle: {
      tr: "Günübirlik Otobüs Turu",
      en: "Rushed Day-Trip Bus",
      de: "Gehetzte Bustour",
      pl: "Pośpieszna wycieczka autokarowa",
      ru: "Спешная автобусная экскурсия",
      nl: "Gehaste dagtrip-bus",
      lt: "Skubota dienos ekskursija",
    },
    trapLine1: {
      tr: "Öğle sıcağında kalabalık traverten kuyruğu",
      en: "Midday crowd bottleneck at travertines",
      de: "Mittagshitze & Menschenmassen",
      pl: "Tłumy w samo południe na tarasach",
      ru: "Толпы и жара в полдень на травертинах",
      nl: "Middagdrukte bij de kalkterrassen",
      lt: "Vidurdienio minios prie terasų",
    },
    trapLine2: {
      tr: "Laodikeia ve Kaleiçi tandırı tamamen atlanır",
      en: "Misses Laodicea & authentic Kaleiçi kebab",
      de: "Verpasst Laodikeia & echtes Tandır-Kebab",
      pl: "Omija Laodyceę i prawdziwy kebab",
      ru: "Пропускает Лаодикию и настоящий кебаб",
      nl: "Mist Laodicea & authentieke kebab",
      lt: "Praleidžia Laodikėją ir tikrą kebabą",
    },
    packerTip: {
      tr: "Travertenlere Güney Kapısı’ndan sabah 08:00’de gir, Hierapolis Antik Tiyatro’yu gez ve öğle yemeği için Denizli Kaleiçi’nde taş fırın tandır kebabı ye.",
      en: "Enter the travertines via South Gate at 08:00, explore Hierapolis Theatre before the tour buses, then head to Denizli Kaleiçi for wood-fired tandır kebab.",
      de: "Betritt die Terrassen um 08:00 durch das Südtor, erkunde Hierapolis vor den Bussen und iss mittags Tandır-Kebab in Denizli Kaleiçi.",
      pl: "Wejdź na tarasy Bramą Południową o 08:00, zwiedź Hierapolis przed autokarami i zjedz tandır kebab w Denizli Kaleiçi.",
      ru: "Заходи на травертины через Южные ворота в 08:00, посмотри Иераполис до автобусов, а на обед отправляйся за тандыр-кебабом в Калеичи.",
      nl: "Ga om 08:00 via de Zuidpoort naar binnen, verken Hierapolis vóór de bussen en eet tandır kebab in Denizli Kaleiçi.",
      lt: "Įeik pro Pietų vartus 08:00, apžiūrėk Hierapolį prieš autobusus ir paragauk tandır kebabo Denizli Kaleiçi.",
    },
  },
  {
    cityId: "gaziantep",
    heroBg: "/images/hero-sky-landscape.jpg",
    image: "/images/cities/gaziantep.jpg",
    dishImage:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Baklava_and_ice_cream.jpg/960px-Baklava_and_ice_cream.jpg",
    title: {
      tr: "Gaziantep",
      en: "Gaziantep",
      de: "Gaziantep",
      pl: "Gaziantep",
      ru: "Газиантеп",
      nl: "Gaziantep",
      lt: "Gaziantepas",
    },
    badge: {
      tr: "UNESCO Gastronomi · 10 Mekan",
      en: "UNESCO Gastronomy · 10 Spots",
      de: "UNESCO Gastronomie · 10 Orte",
      pl: "UNESCO Gastronomia · 10 Miejsc",
      ru: "ЮНЕСКО Гастрономия · 10 Мест",
      nl: "UNESCO Gastronomie · 10 Plekken",
      lt: "UNESCO Gastronomija · 10 Vietų",
    },
    dish: {
      tr: "Beyran, Katmer & Fıstıklı Baklava",
      en: "Beyran, Katmer & Pistachio Baklava",
      de: "Beyran, Katmer & Pistazien-Baklava",
      pl: "Beyran, Katmer i Baklawa",
      ru: "Бейран, Катмер и Баклава",
      nl: "Beyran, Katmer & Pistache Baklava",
      lt: "Beyran, Katmer ir Baklava",
    },
    trapTitle: {
      tr: "Rastgele Restoran Araması",
      en: "Random Restaurant Search",
      de: "Zufällige Restaurantsuche",
      pl: "Przypadkowe szukanie lokali",
      ru: "Случайный поиск ресторанов",
      nl: "Willekeurig restaurant zoeken",
      lt: "Atsitiktinė restoranų paieška",
    },
    trapLine1: {
      tr: "Kahvaltıda katmer saatini kaçırmak",
      en: "Missing morning-only katmer hours",
      de: "Morgendliche Katmer-Zeiten verpassen",
      pl: "Przegapienie porannych godzin na katmer",
      ru: "Опоздать на утренний катмер",
      nl: "De vroege katmer-uren missen",
      lt: "Praleisti rytines katmer valandas",
    },
    trapLine2: {
      tr: "Zeugma Mozaik Müzesi’ni plansız gezmek",
      en: "Arriving at Zeugma without local tips",
      de: "Zeugma-Museum ohne Tipps besuchen",
      pl: "Wizyta w Zeugma bez lokalnych porad",
      ru: "Визит в Зеугму без подсказок",
      nl: "Zeugma bezoeken zonder lokale tips",
      lt: "Apsilankymas Zeugmoje be patarimų",
    },
    packerTip: {
      tr: "Güne sabah 07:30’da beyran çorbasıyla başla, Bakırcılar Çarşısı’nda menengiç kahvesi iç ve Zeugma Mozaik Müzesi’nde Çingene Kızı’nı mutlaka gör.",
      en: "Start your morning at 07:30 with sizzling beyran soup, sip menengiç coffee in the Coppersmith Bazaar, and visit the Gypsy Girl mosaic at Zeugma.",
      de: "Starte um 07:30 mit Beyran-Suppe, trink Menengiç-Kaffee auf dem Kupferschmiedebasar und sieh das Zigeunermädchen-Mosaik im Zeugma-Museum.",
      pl: "Zacznij dzień o 07:30 od zupy beyran, wypij kawę menengiç na Bazarze Miedzi i zobacz mozaikę w Muzeum Zeugma.",
      ru: "Начни утро в 07:30 с горячего супа бейран, выпей кофе менингич на Базаре медников и посмотри мозаику в музее Зеугмы.",
      nl: "Begin om 07:30 met beyran-soep, drink menengiç-koffie op de koperslagersbazaar en bekijk het mozaïek in het Zeugma Museum.",
      lt: "Pradėk rytą 07:30 su beyran sriuba, išgerk menengiç kavos Varininkų turguje ir aplankyk Zeugmos mozaikų muziejų.",
    },
  },
];

const SKY_BIRDS = [
  { top: "11%", size: 22, dur: "29s", delay: "-4s", flap: "0.75s" },
  { top: "16%", size: 17, dur: "34s", delay: "-14s", flap: "0.68s" },
  { top: "9%", size: 15, dur: "38s", delay: "-22s", flap: "0.82s" },
  { top: "22%", size: 19, dur: "26s", delay: "-9s", flap: "0.7s" },
  { top: "19%", size: 14, dur: "32s", delay: "-19s", flap: "0.65s" },
  { top: "14%", size: 16, dur: "41s", delay: "-28s", flap: "0.78s" },
];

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
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentShowcase = SHOWCASE_ITEMS[activeSlide];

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      onSelectCity(searchResults[0].id);
    } else if (searchQuery.trim() === "") {
      onOpenCityPicker();
    }
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  };

  return (
    <div className="tyl-paper h-[100dvh] w-full overflow-hidden bg-[#fafaf6] text-[#101e24] flex flex-col">
      <div
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain custom-scroll"
        style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
      >
        <main>
          {/* ================================================================
              1. AIRY WATERCOLOR SKY HERO + FLYING BIRDS + TILTED PHONES
              ================================================================ */}
          <section className="relative z-30">
            {/* Full-bleed Ghibli/Alpine Watercolor Regional Backdrops (Silky Crossfade) */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#d8ebfa]">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <img
                  key={item.cityId}
                  src={item.heroBg}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ease-in-out ${
                    idx === activeSlide ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              {/* Soft fade into warm paper at bottom */}
              <div className="tyl-hero-fade absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#fafaf6] via-[#fafaf6]/85 to-transparent" />
              {/* Subtle top airy haze for ultra-crisp header legibility */}
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#d8ebfa]/55 to-transparent" />

              {/* Animated Flying Sky Birds */}
              <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                {SKY_BIRDS.map((b, i) => (
                  <span
                    key={i}
                    className="tyl-bird"
                    style={
                      {
                        top: b.top,
                        "--bird-dur": b.dur,
                        "--bird-delay": b.delay,
                        "--flap-dur": b.flap,
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      width={b.size}
                      height={Math.round(b.size * 0.45)}
                      viewBox="0 0 28 12"
                      fill="none"
                    >
                      <path
                        d="M1 9C5 2 10 2 14 7C18 2 23 2 27 9"
                        stroke="#1e3a46"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                ))}
              </div>
            </div>

            {/* Clean Integrated Header */}
            <header className="tyl-hero-header relative z-[400] safe-top">
              <div className="mx-auto flex h-[76px] sm:h-[88px] max-w-[1120px] items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex items-center gap-7">
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <img
                      src="/images/logo.png"
                      alt="Trust Your Local"
                      className="h-12 sm:h-14 w-auto object-contain select-none drop-shadow-[0_3px_10px_rgba(16,30,36,0.14)]"
                    />
                  </button>

                  <nav className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[#253943]">
                    <a
                      href="#destinations"
                      className="transition hover:text-[#101e24]"
                    >
                      {t(language, {
                        tr: "Rotalar",
                        en: "Destinations",
                        de: "Reiseziele",
                        pl: "Kierunki",
                        ru: "Направления",
                        nl: "Bestemmingen",
                        lt: "Kryptys",
                      })}
                    </a>
                    <a href="#how" className="transition hover:text-[#101e24]">
                      {t(language, {
                        tr: "Nasıl Çalışır?",
                        en: "How it works",
                        de: "So funktioniert’s",
                        pl: "Jak to działa",
                        ru: "Как это работает",
                        nl: "Hoe het werkt",
                        lt: "Kaip tai veikia",
                      })}
                    </a>
                    <a
                      href="#features"
                      className="transition hover:text-[#101e24]"
                    >
                      {t(language, {
                        tr: "Özellikler",
                        en: "Features",
                        de: "Funktionen",
                        pl: "Funkcje",
                        ru: "Возможности",
                        nl: "Functies",
                        lt: "Funkcijos",
                      })}
                    </a>
                  </nav>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenCurrency}
                    className="tyl-hero-ghost inline-flex items-center gap-1.5 rounded-[10px] border border-[#223f51]/18 bg-white/80 backdrop-blur-xs px-3 py-2 text-xs font-semibold text-[#101e24] shadow-[0_2px_3px_rgba(26,66,98,0.08)] transition hover:bg-white cursor-pointer"
                  >
                    <Banknote className="w-3.5 h-3.5 text-emerald-500" />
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
                    className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#101b20] px-3.5 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.2),0_3px_5px_rgba(19,51,66,0.18)] transition hover:-translate-y-0.5 hover:bg-[#254253] cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#8ce5cb]" />
                    <span>
                      {t(language, {
                        tr: "Şehirler",
                        en: "Cities",
                        de: "Städte",
                        pl: "Miasta",
                        ru: "Города",
                        nl: "Steden",
                        lt: "Miestai",
                      })}
                    </span>
                  </button>

                  <ThemeToggle />
                  <LanguageSwitcher lang={language} onChange={onChangeLanguage} />
                </div>
              </div>
            </header>

            {/* Centered Editorial Headline + Search + Tilted Phone Showcase */}
            <div className="relative mx-auto max-w-[1120px] px-4 sm:px-6 pt-8 sm:pt-12 pb-10 sm:pb-16">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-3xl text-center"
              >
                <h1
                  className="font-editorial text-[40px] sm:text-[58px] lg:text-[74px] font-semibold tracking-[-0.048em] leading-[1.04] text-[#101e24]"
                  style={{ textWrap: "balance" }}
                >
                  {language === "tr" ? (
                    <>Türkiye’yi turist gibi değil, yerlisi gibi keşfet.</>
                  ) : language === "de" ? (
                    <>Entdecke die Türkei wie ein Einheimischer.</>
                  ) : language === "pl" ? (
                    <>Odkrywaj Turcję jak lokalny mieszkaniec.</>
                  ) : language === "ru" ? (
                    <>Открой Турцию глазами местных жителей.</>
                  ) : language === "nl" ? (
                    <>Ontdek Turkije zoals de locals het beleven.</>
                  ) : language === "lt" ? (
                    <>Atrask Turkiją taip, kaip ją mato vietiniai.</>
                  ) : (
                    <>Explore Turkey through a local’s eyes.</>
                  )}
                </h1>

                <p className="mx-auto mt-4 sm:mt-5 max-w-[560px] text-[15px] sm:text-[18px] leading-[1.55] text-[#253943]">
                  {t(language, {
                    tr: "Merhaba, ben Packer! Turist tuzaklarından uzak gerçek mekanlar, yöresel lezzetler, UNESCO rotaları ve canlı TCMB döviz kalkanı hep cebinde.",
                    en: "Hi, I’m Packer! Real local spots, authentic regional food, UNESCO highlights, transit guides, and a live Central Bank FX shield right in your pocket.",
                    de: "Hi, ich bin Packer! Echte Geheimtipps, regionale Küche, UNESCO-Schätze, ÖPNV-Guides und Live-Wechselkurse direkt in deiner Hosentasche.",
                    pl: "Cześć, jestem Packer! Sprawdzone lokalne miejsca, kuchnia regionalna, skarby UNESCO, transport i kursy walut na żywo zawsze pod ręką.",
                    ru: "Привет, я Packer! Проверенные местные места, региональная кухня, объекты ЮНЕСКО, советы по транспорту и живой курс ЦБ в твоем кармане.",
                    nl: "Hoi, ik ben Packer! Echte lokale plekken, streekgerechten, UNESCO-schatten, OV-tips en live wisselkoersen direct in je zak.",
                    lt: "Labas, aš Packer! Tikros vietinės vietos, regioninė virtuvė, UNESCO lobiai, transporto gidai ir gyvi valiutų kursai tavo kišenėje.",
                  })}
                </p>

                {/* Instant City Search Form */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="tyl-hero-search relative mx-auto mt-7 max-w-[560px] z-40 text-left"
                >
                  <div className="flex items-center rounded-[14px] border border-[#223f51]/18 bg-white/95 p-1.5 shadow-[0_8px_28px_rgba(16,30,36,0.10)] focus-within:border-[#101b20] focus-within:ring-2 focus-within:ring-[#101b20]/10 transition">
                    <Search className="ml-3 h-4 w-4 text-[#47565b] shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() =>
                        setTimeout(() => setIsSearchFocused(false), 180)
                      }
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t(language, {
                        tr: "Şehir veya bölge ara (Kapadokya, İstanbul, Pamukkale...)",
                        en: "Search a city or place (Cappadocia, Istanbul, Ephesus...)",
                        de: "Stadt oder Region suchen (Kappadokien, Istanbul, Antalya...)",
                        pl: "Szukaj miasta lub regionu (Kapadocja, Stambuł, Antalya...)",
                        ru: "Найди город или место (Каппадокия, Стамбул, Анталья...)",
                        nl: "Zoek een stad of streek (Cappadocië, Istanbul, Antalya...)",
                        lt: "Ieškok miesto ar vietos (Kapadokija, Stambulas, Antalija...)",
                      })}
                      className="w-full bg-transparent px-3 py-2.5 text-sm text-[#101e24] placeholder:text-slate-400 focus:outline-none"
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
                      className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#101b20] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.22),0_3px_5px_rgba(19,51,66,0.18)] transition hover:-translate-y-0.5 hover:bg-[#254253] shrink-0 cursor-pointer"
                    >
                      <span>
                        {t(language, {
                          tr: "Keşfet",
                          en: "Explore",
                          de: "Entdecken",
                          pl: "Odkryj",
                          ru: "Открыть",
                          nl: "Ontdek",
                          lt: "Atrask",
                        })}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Instant Autocomplete Dropdown */}
                  {isSearchFocused && searchQuery.trim().length > 0 && (
                    <div className="tyl-search-dropdown absolute left-0 right-0 z-[200] mt-2 max-h-72 overflow-y-auto custom-scroll rounded-2xl border border-[#d6ddda] bg-white shadow-2xl">
                      {searchResults.length > 0 ? (
                        <ul className="divide-y divide-[#eef1ef]">
                          {searchResults.map((city) => (
                            <li key={city.id}>
                              <button
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  onSelectCity(city.id);
                                }}
                                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#fafaf6] cursor-pointer"
                              >
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-[#101e24] truncate">
                                    {city.name[language]}
                                  </div>
                                  <div className="text-xs text-[#47565b] truncate">
                                    {city.tagline[language]}
                                  </div>
                                </div>
                                <span className="shrink-0 rounded-full bg-[#e7eee8] px-2.5 py-1 text-[11px] font-semibold text-[#102c30]">
                                  {placesCountByCity[city.id] ?? 0}{" "}
                                  {t(language, {
                                    tr: "mekan",
                                    en: "spots",
                                    de: "Orte",
                                    pl: "miejsc",
                                    ru: "мест",
                                    nl: "plekken",
                                    lt: "vietų",
                                  })}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="px-4 py-4 text-xs text-[#47565b] text-center">
                          {t(language, {
                            tr: "Eşleşen şehir bulunamadı. Tüm şehirleri keşfetmek için Şehirler butonuna tıklayabilirsin.",
                            en: "No matching city found. Tap Cities above to browse all destinations.",
                            de: "Keine passende Stadt gefunden. Klicke oben auf Städte für alle Ziele.",
                            pl: "Nie znaleziono miasta. Kliknij Miasta powyżej, aby zobaczyć wszystkie.",
                            ru: "Город не найден. Нажми «Города» выше, чтобы увидеть все направления.",
                            nl: "Geen stad gevonden. Tik op Steden hierboven voor alle bestemmingen.",
                            lt: "Miestas nerastas. Spausk Miestai viršuje, kad matytum visas kryptis.",
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </form>

                {/* Sage Pill Disclaimer (ThinkUI signature) */}
                <div className="tyl-hero-pill mt-3.5 inline-flex items-center gap-2 rounded-[8px] bg-[#f5fbf0]/90 px-3 py-1 text-[12px] font-medium text-[#253943] ring-1 ring-[#102c30]/8">
                  <span>
                    {t(language, {
                      tr: `Üyelik yok · ${totalPlaces}+ mekan · ${totalDishes} yöresel lezzet · 7 dil`,
                      en: `No sign-up · ${totalPlaces}+ spots · ${totalDishes} regional dishes · 7 languages`,
                      de: `Ohne Anmeldung · ${totalPlaces}+ Orte · ${totalDishes} Gerichte · 7 Sprachen`,
                      pl: `Bez rejestracji · ${totalPlaces}+ miejsc · ${totalDishes} dań · 7 języków`,
                      ru: `Без регистрации · ${totalPlaces}+ мест · ${totalDishes} блюд · 7 языков`,
                      nl: `Geen account nodig · ${totalPlaces}+ plekken · ${totalDishes} gerechten · 7 talen`,
                      lt: `Be registracijos · ${totalPlaces}+ vietų · ${totalDishes} patiekalų · 7 kalbos`,
                    })}
                  </span>
                </div>
              </motion.div>

              {/* ============================================================
                  TILTED 2-PHONE INTERACTIVE SHOWCASE (Places & Local Food)
                  ============================================================ */}
              <div
                id="demo"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative mx-auto mt-12 sm:mt-16 max-w-[840px]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-6 sm:gap-5">
                  {/* LEFT PHONE: City Cover & UNESCO Map Guide (-3deg, clickable) */}
                  <div className="flex flex-col items-center">
                    <span className="font-hand tyl-mark-muted mb-3 -rotate-2 text-[22px] sm:text-[24px] font-bold text-[#102c30]">
                      {t(language, {
                        tr: "Keşfet & Harita",
                        en: "Explore & Map",
                        de: "Entdecken & Karte",
                        pl: "Odkrywaj i Mapa",
                        ru: "Места и Карта",
                        nl: "Ontdek & Kaart",
                        lt: "Atrask ir Žemėlapis",
                      })}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectCity(currentShowcase.cityId, "places")}
                      className="tyl-phone-frame group w-[264px] sm:w-[280px] -rotate-1 sm:-rotate-[3deg] rounded-[34px] bg-[#0b1326] p-2.5 text-left transition duration-300 hover:rotate-0 hover:-translate-y-1 cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-[26px] bg-[#0f1c2e]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`places-${currentShowcase.cityId}`}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.28 }}
                          >
                            <div className="relative h-44 w-full overflow-hidden">
                              <img
                                src={currentShowcase.image}
                                alt={currentShowcase.title[language]}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/20 to-transparent" />
                              <div
                                className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs"
                                style={{ backgroundColor: "rgba(255,255,255,0.94)", color: "#101e24" }}
                              >
                                <Landmark className="w-3 h-3 text-[#0b6e4f]" />
                                <span>{currentShowcase.badge[language]}</span>
                              </div>
                              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                                <div className="font-editorial text-xl font-bold tracking-tight">
                                  {currentShowcase.title[language]}
                                </div>
                              </div>
                            </div>

                            <div className="p-3 space-y-2.5 bg-[#101c2e] text-white">
                              <div className="flex items-center gap-2 rounded-xl bg-white/8 px-2.5 py-2 text-[11px] text-white/85">
                                <MapPin className="w-3.5 h-3.5 text-[#8ce5cb] shrink-0" />
                                <span className="truncate">
                                  {t(language, {
                                    tr: "İnteraktif harita & rota planlayıcı",
                                    en: "Interactive map & route planner",
                                    de: "Interaktive Karte & Routenplaner",
                                    pl: "Interaktywna mapa i planer trasy",
                                    ru: "Интерактивная карта и маршрут",
                                    nl: "Interactieve kaart & routeplanner",
                                    lt: "Interaktyvus žemėlapis ir maršrutas",
                                  })}
                                </span>
                              </div>

                              <div
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-[11px] font-bold"
                                style={{ backgroundColor: "#8ce5cb", color: "#101e24" }}
                              >
                                <span>
                                  {t(language, {
                                    tr: "Haritada aç",
                                    en: "Open on map",
                                    de: "Auf Karte öffnen",
                                    pl: "Otwórz na mapie",
                                    ru: "Открыть на карте",
                                    nl: "Open op kaart",
                                    lt: "Atidaryti žemėlapyje",
                                  })}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </button>
                  </div>

                  {/* CENTER CURVED ARROW + PACKER + CONTROLS */}
                  <div className="flex sm:flex-col items-center justify-center gap-3 z-20">
                    <motion.img
                      src="/images/packer-wave-transparent.png"
                      alt="Packer"
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 3.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-16 sm:h-20 w-auto object-contain select-none drop-shadow-[0_10px_18px_rgba(16,30,36,0.18)]"
                    />

                    <button
                      type="button"
                      onClick={handleNextSlide}
                      title={t(language, {
                        tr: "Sonraki şehir örneği",
                        en: "Next city example",
                        de: "Nächstes Stadtbeispiel",
                        pl: "Następne miasto",
                        ru: "Следующий город",
                        nl: "Volgende stad",
                        lt: "Kitas miestas",
                      })}
                      className="group flex flex-col items-center gap-1 cursor-pointer"
                    >
                      <svg
                        width="56"
                        height="30"
                        viewBox="0 0 64 32"
                        fill="none"
                        className="text-[#173633] transition-transform duration-200 group-hover:scale-110"
                      >
                        <path
                          d="M4 22C18 8 40 7 56 16M56 16L48 9M56 16L46 21"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-hand text-[16px] font-bold text-[#173633]">
                        {t(language, {
                          tr: "başka şehir",
                          en: "next city",
                          de: "nächste Stadt",
                          pl: "inne miasto",
                          ru: "другой город",
                          nl: "volgende stad",
                          lt: "kitas miestas",
                        })}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? "Play" : "Pause"}
                      style={{ backgroundColor: "rgba(255,255,255,0.88)", color: "#102c30" }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#102c30]/15 transition hover:scale-105 cursor-pointer"
                    >
                      {isPaused ? (
                        <Play className="w-3 h-3" />
                      ) : (
                        <Pause className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  {/* RIGHT PHONE: Local Food & Packer Insider Tip (+3deg, clickable) */}
                  <div className="flex flex-col items-center">
                    <span className="font-hand tyl-mark-mint mb-3 rotate-2 text-[22px] sm:text-[24px] font-bold text-[#102c30]">
                      {t(language, {
                        tr: "Ne Yenir? & Tüyo",
                        en: "Local Food & Tips",
                        de: "Küche & Insider-Tipp",
                        pl: "Kuchnia i Porady",
                        ru: "Кухня и Советы",
                        nl: "Eten & Lokale Tip",
                        lt: "Maistas ir Patarimai",
                      })}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectCity(currentShowcase.cityId, "dishes")}
                      className="tyl-phone-frame group w-[264px] sm:w-[280px] rotate-1 sm:rotate-[3deg] rounded-[34px] bg-[#0b1326] p-2.5 text-left transition duration-300 hover:rotate-0 hover:-translate-y-1 cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-[26px] bg-[#0f1c2e]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`tips-${currentShowcase.cityId}`}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.28 }}
                          >
                            <div className="relative h-44 w-full overflow-hidden">
                              <img
                                src={currentShowcase.dishImage}
                                alt={currentShowcase.dish[language]}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/25 to-transparent" />
                              <div
                                className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs"
                                style={{ backgroundColor: "rgba(255,255,255,0.94)", color: "#101e24" }}
                              >
                                <Utensils className="w-3 h-3 text-[#D95D39]" />
                                <span>
                                  {t(language, {
                                    tr: "Yöresel Lezzet",
                                    en: "Local Dish",
                                    de: "Spezialität",
                                    pl: "Lokalne danie",
                                    ru: "Местное блюдо",
                                    nl: "Streekgerecht",
                                    lt: "Vietinis patiekalas",
                                  })}
                                </span>
                              </div>
                              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                                <div className="font-editorial text-[18px] font-bold leading-tight tracking-tight line-clamp-1">
                                  {currentShowcase.dish[language]}
                                </div>
                              </div>
                            </div>

                            <div className="p-3 space-y-2.5 bg-[#101c2e] text-white">
                              <div className="flex items-center gap-2 rounded-xl bg-white/8 px-2.5 py-2 text-[11px] text-white/85">
                                <Sparkles className="w-3.5 h-3.5 text-[#8ce5cb] shrink-0" />
                                <span className="truncate">
                                  {currentShowcase.packerTip[language]}
                                </span>
                              </div>

                              <div
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-[11px] font-bold"
                                style={{ backgroundColor: "#8ce5cb", color: "#101e24" }}
                              >
                                <span>
                                  {t(language, {
                                    tr: "Yöresel tatları gör",
                                    en: "See local dishes",
                                    de: "Gerichte ansehen",
                                    pl: "Zobacz dania",
                                    ru: "Смотреть блюда",
                                    nl: "Bekijk gerechten",
                                    lt: "Žiūrėti patiekalus",
                                  })}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Slide dots */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  {SHOWCASE_ITEMS.map((item, idx) => (
                    <button
                      key={item.cityId}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={item.title[language]}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? "w-6 bg-[#101b20]"
                          : "w-2 bg-[#101b20]/25 hover:bg-[#101b20]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              2. MONOCHROME TRUST & CAPABILITY STRIP
              ================================================================ */}
          <section className="tyl-section tyl-hairline border-y border-[#d6ddda] bg-[#fafaf6]">
            <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-8 text-center">
              <p className="text-[13px] font-medium text-[#47565b]">
                {t(language, {
                  tr: "7 dilde, reklamsız ve her cihazda yanında",
                  en: "Available in 7 languages, ad-free, on web & mobile",
                  de: "In 7 Sprachen, werbefrei, im Web & als App",
                  pl: "W 7 językach, bez reklam, w sieci i aplikacji",
                  ru: "На 7 языках, без рекламы, в вебе и приложении",
                  nl: "In 7 talen, reclamevrij, op web & mobiel",
                  lt: "7 kalbomis, be reklamų, žiniatinklyje ir telefone",
                })}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] font-semibold text-[#253943]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#547064]" />
                  <span>{totalPlaces}+ {t(language, { tr: "Mekan", en: "Spots", de: "Orte", pl: "Miejsc", ru: "Мест", nl: "Plekken", lt: "Vietų" })}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-[#547064]" />
                  <span>{totalDishes} {t(language, { tr: "Yöresel Lezzet", en: "Local Dishes", de: "Gerichte", pl: "Dań", ru: "Блюд", nl: "Gerechten", lt: "Patiekalų" })}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-[#547064]" />
                  <span>UNESCO</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#547064]" />
                  <span>{totalFacts}+ {t(language, { tr: "Yerel Bilgi", en: "Local Facts", de: "Fakten", pl: "Faktów", ru: "Фактов", nl: "Weetjes", lt: "Faktų" })}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Banknote className="w-4 h-4 text-[#547064]" />
                  <span>{t(language, { tr: "Canlı TCMB Döviz", en: "Live FX Shield", de: "Live-Kurse", pl: "Kursy na żywo", ru: "Живой курс ЦБ", nl: "Live FX", lt: "Gyvi kursai" })}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#547064]" />
                  <span>iOS · Android · Web</span>
                </span>
              </div>
            </div>
          </section>

          {/* ================================================================
              3. FEATURED DESTINATIONS (Warm Editorial Gallery)
              ================================================================ */}
          <section
            id="destinations"
            className="tyl-section mx-auto max-w-[1120px] px-4 sm:px-6 py-16 sm:py-22"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
              <div>
                <h2 className="font-editorial text-[32px] sm:text-[46px] font-semibold tracking-[-0.044em] leading-[1.06] text-[#101e24]">
                  {t(language, {
                    tr: "Öne çıkan rotalar.",
                    en: "Featured destinations.",
                    de: "Beliebte Reiseziele.",
                    pl: "Polecane kierunki.",
                    ru: "Популярные направления.",
                    nl: "Uitgelichte bestemmingen.",
                    lt: "Populiariausios kryptys.",
                  })}
                </h2>
                <p className="mt-2 text-[15px] text-[#47565b]">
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
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#223f51]/18 bg-white px-4 py-2.5 text-xs font-semibold text-[#101e24] shadow-[0_2px_3px_rgba(26,66,98,0.07)] transition hover:-translate-y-0.5 hover:border-[#101b20] cursor-pointer"
              >
                <span>
                  {t(language, {
                    tr: "Tüm Şehirleri Ara",
                    en: "Browse All Cities",
                    de: "Alle Städte ansehen",
                    pl: "Zobacz wszystkie miasta",
                    ru: "Все города",
                    nl: "Alle steden bekijken",
                    lt: "Visi miestai",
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
                  <motion.button
                    key={city.id}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    onClick={() => onSelectCity(city.id)}
                    className="group relative h-72 w-full overflow-hidden rounded-[22px] bg-[#101e24] text-left shadow-[0_8px_24px_rgba(16,30,36,0.12)] ring-1 ring-[#101e24]/10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(16,30,36,0.18)] cursor-pointer"
                  >
                    {city.heroImage && (
                      <img
                        src={city.heroImage}
                        alt={city.name[language]}
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-108"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08131E]/92 via-[#0F2233]/25 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="font-editorial text-[22px] font-semibold leading-tight tracking-[-0.025em]">
                            {city.name[language]}
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-white/85 line-clamp-2">
                            {city.tagline[language]}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-semibold tabular-nums text-white/95 ring-1 ring-white/20">
                            <span>
                              {pCount}{" "}
                              {t(language, {
                                tr: "mekan",
                                en: "spots",
                                de: "Orte",
                                pl: "miejsc",
                                ru: "мест",
                                nl: "plekken",
                                lt: "vietų",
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
                                lt: "patiekalų",
                              })}
                            </span>
                          </div>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#101e24] shadow-md transition duration-300 group-hover:bg-[#8ce5cb] group-hover:scale-105">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <TravelerEssentialsCard language={language} />

          {/* ================================================================
              4. HOW IT WORKS SPLIT SECTION (ThinkUI 1fr : 1.12fr + Sage Tip Card)
              ================================================================ */}
          <section
            id="how"
            className="tyl-section tyl-hairline border-t border-[#d6ddda] mx-auto max-w-[1120px] px-4 sm:px-6 py-16 sm:py-22"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.12fr] gap-10 lg:gap-16 items-start">
              {/* Left Column */}
              <div>
                <h2 className="font-editorial text-[34px] sm:text-[48px] font-semibold tracking-[-0.044em] leading-[1.06] text-[#101e24]">
                  {t(language, {
                    tr: "Bir şehri seç, yerlisi gibi gez.",
                    en: "From picking a city to exploring like a local.",
                    de: "Von der Stadtwahl bis zum echten Insider-Trip.",
                    pl: "Od wyboru miasta po zwiedzanie jak lokalny.",
                    ru: "От выбора города до прогулки как местный.",
                    nl: "Van stad kiezen tot ontdekken als een local.",
                    lt: "Nuo miesto pasirinkimo iki tikros patirties.",
                  })}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#47565b]">
                  {t(language, {
                    tr: "Packer senin için her şehrin gerçekten görülmesi gereken yerlerini, yöresel tatlarını, ulaşım kartını ve güncel kur bilgilerini tek yerde topladı.",
                    en: "Packer gathers each city’s genuine landmarks, regional dishes, public transit cards, and live exchange rates in one clutter-free place.",
                    de: "Packer sammelt für jede Stadt echte Sehenswürdigkeiten, regionale Gerichte, ÖPNV-Karten und Live-Kurse an einem klaren Ort.",
                    pl: "Packer gromadzi prawdziwe zabytki, dania regionalne, karty komunikacji i kursy walut każdego miasta w jednym przejrzystym miejscu.",
                    ru: "Packer собрал настоящие места, локальные блюда, транспортные карты и официальные курсы валют каждого города в одном месте.",
                    nl: "Packer verzamelt de echte hoogtepunten, streekgerechten, OV-kaarten en live wisselkoersen van elke stad op één rustige plek.",
                    lt: "Packer surinko tikras kiekvieno miesto vietas, patiekalus, transporto korteles ir gyvus valiutų kursus vienoje vietoje.",
                  })}
                </p>

                <button
                  type="button"
                  onClick={onOpenCityPicker}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101e24] underline decoration-[#547064]/50 underline-offset-4 transition hover:decoration-[#101e24] cursor-pointer"
                >
                  <span>
                    {t(language, {
                      tr: "Şehir rehberini aç",
                      en: "Open the city guide",
                      de: "Stadtführer öffnen",
                      pl: "Otwórz przewodnik",
                      ru: "Открыть путеводитель",
                      nl: "Open de stadsgids",
                      lt: "Atidaryti gidą",
                    })}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Column: 01 / 02 / 03 + Dynamic Sage Packer Tip Card */}
              <div className="space-y-6">
                <ol className="tyl-hairline divide-y divide-[#d6ddda] border-y border-[#d6ddda]">
                  {[
                    {
                      num: "01.",
                      title: t(language, {
                        tr: "Şehrini ve ilgi alanını seç",
                        en: "Pick your city & filter what matters",
                        de: "Wähle deine Stadt & filtere nach Interesse",
                        pl: "Wybierz miasto i przefiltruj miejsca",
                        ru: "Выбери город и нужные фильтры",
                        nl: "Kies je stad en filter op interesse",
                        lt: "Pasirink miestą ir filtrus",
                      }),
                      desc: t(language, {
                        tr: "UNESCO mirası, müzeler, manzara noktaları veya ücretsiz girişli yerleri tek dokunuşla listele.",
                        en: "Filter UNESCO heritage sites, museums, viewpoints, beaches, or free-entry gems with one tap.",
                        de: "Filtere UNESCO-Stätten, Museen, Aussichtspunkte, Strände oder kostenlose Highlights mit einem Tipp.",
                        pl: "Filtruj obiekty UNESCO, muzea, punkty widokowe, plaże lub darmowe atrakcje jednym stuknięciem.",
                        ru: "Фильтруй объекты ЮНЕСКО, музеи, смотровые площадки, пляжи и бесплатные места в одно касание.",
                        nl: "Filter UNESCO-sites, musea, uitzichtpunten, stranden of gratis plekken met één tik.",
                        lt: "Filtruok UNESCO vietas, muziejus, apžvalgos aikšteles ir nemokamas vietas vienu paspaudimu.",
                      }),
                    },
                    {
                      num: "02.",
                      title: t(language, {
                        tr: "Günlük rotanı oluştur & yola çık",
                        en: "Build your daily route in seconds",
                        de: "Stelle deine Tagesroute in Sekunden zusammen",
                        pl: "Ułóż dzienną trasę w kilka sekund",
                        ru: "Собери дневной маршрут за секунды",
                        nl: "Stel je dagroute samen in seconden",
                        lt: "Susidaryk dienos maršrutą per sekundes",
                      }),
                      desc: t(language, {
                        tr: "Beğendiğin noktaları rotana ekle, yürüyüş/araç mesafesini gör ve sevdiğin harita uygulamasında yol tarifini başlat.",
                        en: "Add spots to your route, check walking or driving times, and launch directions in Apple Maps or Google Maps.",
                        de: "Füge Orte zu deiner Route hinzu, prüfe Wegzeiten und starte die Navigation in Apple oder Google Maps.",
                        pl: "Dodaj punkty do trasy, sprawdź czasy dotarcia i uruchom nawigację w Apple Maps lub Google Maps.",
                        ru: "Добавляй места в маршрут, смотри время в пути и открывай навигацию в Apple Maps или Google Maps.",
                        nl: "Voeg plekken toe aan je route, bekijk reistijden en start navigatie in Apple of Google Maps.",
                        lt: "Pridėk vietas į maršrutą, matyk kelionės laiką ir atidaryk navigaciją Apple arba Google Maps.",
                      }),
                    },
                    {
                      num: "03.",
                      title: t(language, {
                        tr: "Yerlisi gibi ye, ulaş ve adil kur kullan",
                        en: "Eat authentically, ride locally & pay fair",
                        de: "Authentisch essen, lokal fahren & fair zahlen",
                        pl: "Jedz lokalnie, korzystaj z komunikacji i płać uczciwie",
                        ru: "Ешь как местный и проверяй честный курс",
                        nl: "Eet lokaal, reis slim en betaal een eerlijke koers",
                        lt: "Valgyk kaip vietinis ir mokėk sąžiningai",
                      }),
                      desc: t(language, {
                        tr: "Coğrafi işaretli yemekleri, şehir içi ulaşım kartlarını ve canlı TCMB döviz kalkanını tek ekrandan kontrol et.",
                        en: "Check authentic regional dishes, local transit cards, official MuseumPass info, and live Central Bank rates anytime.",
                        de: "Prüfe echte Spezialitäten, lokale ÖPNV-Karten, offizielle MuseumPass-Infos und Live-Zentralbankkurse.",
                        pl: "Sprawdzaj lokalne dania, karty komunikacji miejskiej, informacje o MuseumPass i kursy banku centralnego.",
                        ru: "Смотри локальные блюда, городские транспортные карты, инфо о MuseumPass и официальные курсы ЦБ.",
                        nl: "Bekijk echte streekgerechten, lokale OV-kaarten, MuseumPass-info en live wisselkoersen.",
                        lt: "Tikrink vietinius patiekalus, transporto korteles, MuseumPass informaciją ir gyvus valiutų kursus.",
                      }),
                    },
                  ].map((step) => (
                    <li
                      key={step.num}
                      className="flex items-start gap-4 py-5 first:pt-4 last:pb-4"
                    >
                      <span className="font-mono text-[14px] font-semibold text-[#547064] pt-0.5 shrink-0">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="font-editorial text-[19px] font-semibold tracking-[-0.02em] text-[#101e24]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#47565b]">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Sage-Tinted Dynamic Packer Tip Box (Synced with Hero Demo!) */}
                <div className="tyl-sage-card rounded-[16px] bg-[#e7eee8] p-5 border border-[#102c30]/8">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#547064]">
                      {t(language, {
                        tr: `Packer’ın Notu · ${currentShowcase.title.tr}`,
                        en: `Packer’s Local Note · ${currentShowcase.title.en}`,
                        de: `Packers Insider-Tipp · ${currentShowcase.title.de}`,
                        pl: `Wskazówka Packera · ${currentShowcase.title.pl}`,
                        ru: `Совет от Packer · ${currentShowcase.title.ru}`,
                        nl: `Packers Lokale Tip · ${currentShowcase.title.nl}`,
                        lt: `Packer patarimas · ${currentShowcase.title.lt}`,
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectCity(currentShowcase.cityId)}
                      className="inline-flex items-center gap-1 rounded-[8px] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#101e24] shadow-2xs transition hover:bg-[#101b20] hover:text-white cursor-pointer"
                    >
                      <span>
                        {t(language, {
                          tr: "Aç",
                          en: "Open",
                          de: "Öffnen",
                          pl: "Otwórz",
                          ru: "Открыть",
                          nl: "Open",
                          lt: "Atidaryti",
                        })}
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#102c30]">
                    “{currentShowcase.packerTip[language]}”
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              5. 6-PILLAR CLEAN EDITORIAL FEATURE GRID
              ================================================================ */}
          <section
            id="features"
            className="tyl-section tyl-hairline border-t border-[#d6ddda] bg-white/70"
          >
            <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-16 sm:py-22">
              <div className="max-w-2xl mb-10">
                <h2 className="font-editorial text-[32px] sm:text-[46px] font-semibold tracking-[-0.044em] leading-[1.06] text-[#101e24]">
                  {t(language, {
                    tr: "Bir gezginin ihtiyacı olan her şey tek yerde.",
                    en: "Everything a traveler needs, in one calm place.",
                    de: "Alles, was Reisende brauchen – klar an einem Ort.",
                    pl: "Wszystko, czego potrzebuje podróżnik, w jednym miejscu.",
                    ru: "Все, что нужно путешественнику, в одном месте.",
                    nl: "Alles wat een reiziger nodig heeft, op één plek.",
                    lt: "Viskas, ko reikia keliautojui, vienoje vietoje.",
                  })}
                </h2>
                <p className="mt-2.5 text-[15px] text-[#47565b]">
                  {t(language, {
                    tr: "Üyelik duvarı yok, reklam gürültüsü yok — sadece gerçek yerel bilgi.",
                    en: "No sign-up walls, no ad clutter — just honest local guidance.",
                    de: "Keine Registrierung, keine Werbeflut – nur ehrliche lokale Tipps.",
                    pl: "Bez obowiązku rejestracji i reklam – tylko rzetelne lokalne wskazówki.",
                    ru: "Никаких регистраций и рекламы — только честные местные советы.",
                    nl: "Geen registratiemuur, geen reclame – alleen eerlijk lokaal advies.",
                    lt: "Jokių registracijos sienų ir reklamų – tik sąžiningi vietiniai patarimai.",
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    icon: MapPin,
                    onClick: () => onSelectCity("denizli", "places"),
                    title: t(language, {
                      tr: "İnteraktif Harita & Rota",
                      en: "Interactive Map & Route",
                      de: "Interaktive Karte & Route",
                      pl: "Mapa i planer trasy",
                      ru: "Интерактивная карта",
                      nl: "Interactieve kaart & route",
                      lt: "Interaktyvus žemėlapis",
                    }),
                    desc: t(language, {
                      tr: "OpenStreetMap ve uydu görünümü, canlı GPS, yürüyüş/araç süreleri ve tek tıkla rota.",
                      en: "OpenStreetMap & satellite toggle, live GPS, walking/driving ETAs, and one-tap route planning.",
                      de: "OpenStreetMap & Satellit, Live-GPS, Geh-/Fahrzeiten und Routenplanung mit einem Klick.",
                      pl: "OpenStreetMap i widok satelitarny, GPS na żywo, czasy przejścia i szybkie planowanie trasy.",
                      ru: "OpenStreetMap и спутник, GPS в реальном времени, время в пути и маршрут в один клик.",
                      nl: "OpenStreetMap & satelliet, live GPS, wandel-/rijtijden en routeplanning met één tik.",
                      lt: "OpenStreetMap ir palydovas, tiesioginis GPS, kelionės laikas ir maršrutas vienu paspaudimu.",
                    }),
                  },
                  {
                    icon: Utensils,
                    onClick: () => onSelectCity("gaziantep", "dishes"),
                    title: t(language, {
                      tr: `Ne Yenir? (${totalDishes} Lezzet)`,
                      en: `Local Food (${totalDishes} Dishes)`,
                      de: `Lokale Küche (${totalDishes} Gerichte)`,
                      pl: `Lokalna kuchnia (${totalDishes} dań)`,
                      ru: `Местная кухня (${totalDishes} блюд)`,
                      nl: `Lokaal eten (${totalDishes} gerechten)`,
                      lt: `Vietinis maistas (${totalDishes} patiekalų)`,
                    }),
                    desc: t(language, {
                      tr: "Sponsorlu restoran listeleri yerine her şehrin gerçek yöresel yemekleri ve 'Nasıl yenir?' tüyoları.",
                      en: "Skip tourist traps: discover authentic regional dishes with real photos and local eating tips.",
                      de: "Keine Touristenfallen: authentische regionale Gerichte mit echten Fotos und lokalen Genusstipps.",
                      pl: "Bez pułapek na turystów: autentyczne dania regionalne ze zdjęciami i lokalnymi poradami.",
                      ru: "Подлинные региональные блюда с реальными фото и советами, как их едят местные.",
                      nl: "Ontdek authentieke streekgerechten met echte foto’s en lokale eettips.",
                      lt: "Atraskite autentiškus regioninius patiekalus su tikromis nuotraukomis ir vietinių patarimais.",
                    }),
                  },
                  {
                    icon: BookOpen,
                    onClick: () => onSelectCity("istanbul", "history"),
                    title: t(language, {
                      tr: "Kronolojik Şehir Tarihçesi",
                      en: "Chronological City History",
                      de: "Chronologische Stadtgeschichte",
                      pl: "Chronologiczna historia miast",
                      ru: "Хронологическая история",
                      nl: "Chronologische stadsgeschiedenis",
                      lt: "Chronologinė miesto istorija",
                    }),
                    desc: t(language, {
                      tr: "Antik çağlardan günümüze şehirlerin hikayesini dönem dönem oku, ilgili kalıntıyı haritada gör.",
                      en: "Read each city’s timeline from antiquity to today and jump straight to its landmarks on the map.",
                      de: "Lies die Geschichte jeder Stadt von der Antike bis heute und spring direkt zu den Orten auf der Karte.",
                      pl: "Poznaj historię każdego miasta od starożytności po dziś i przejdź od razu do zabytków na mapie.",
                      ru: "Читайте хронику каждого города от античности до наших дней с переходом к местам на карте.",
                      nl: "Lees de tijdlijn van elke stad van de oudheid tot nu en spring direct naar de plekken op de kaart.",
                      lt: "Skaitykite kiekvieno miesto istoriją nuo senovės iki šiandien su nuorodomis žemėlapyje.",
                    }),
                  },
                  {
                    icon: Sparkles,
                    onClick: () => onSelectCity("nevsehir", "facts"),
                    title: t(language, {
                      tr: `Biliyor muydun? (${totalFacts} Bilgi)`,
                      en: `Did You Know? (${totalFacts} Facts)`,
                      de: `Wusstest du schon? (${totalFacts} Fakten)`,
                      pl: `Czy wiesz, że? (${totalFacts} faktów)`,
                      ru: `Знаете ли вы? (${totalFacts} фактов)`,
                      nl: `Wist je dat? (${totalFacts} weetjes)`,
                      lt: `Ar žinojote? (${totalFacts} faktų)`,
                    }),
                    desc: t(language, {
                      tr: "Gezerken arkadaşlarına anlatabileceğin şaşırtıcı yerel bilgiler, karıştır kartı ve paylaşım desteği.",
                      en: "Surprising conversation-starter facts you can shuffle, share, and pinpoint on the city map.",
                      de: "Überraschende lokale Fakten zum Mischen, Teilen und direkten Anzeigen auf der Stadtkarte.",
                      pl: "Zaskakujące lokalne fakty, które możesz losować, udostępniać i odnaleźć na mapie.",
                      ru: "Удивительные факты, которыми можно делиться и сразу находить связанные места на карте.",
                      nl: "Verrassende lokale weetjes die je kunt schudden, delen en op de kaart kunt bekijken.",
                      lt: "Stebinantys vietiniai faktai, kuriais galite dalintis ir rasti juos žemėlapyje.",
                    }),
                  },
                  {
                    icon: TrainFront,
                    onClick: () => onSelectCity("istanbul", "transit"),
                    title: t(language, {
                      tr: "Şehir İçi Ulaşım Kartları",
                      en: "Local Transit Guides",
                      de: "Lokale ÖPNV-Guides",
                      pl: "Przewodniki po komunikacji",
                      ru: "Транспортные карты",
                      nl: "Lokale OV-gidsen",
                      lt: "Transporto gidai",
                    }),
                    desc: t(language, {
                      tr: "Her şehrin ulaşım kartı, temassız kredi kartı durumu, resmi uygulamaları ve dolmuş/nakit rehberi.",
                      en: "Every city’s transit card name, contactless bank card support, official apps, and cash tips.",
                      de: "ÖPNV-Karte jeder Stadt, kontaktloses Bezahlen, offizielle Apps und Hinweise zu Dolmuş & Bargeld.",
                      pl: "Nazwy kart miejskich, płatności zbliżeniowe, oficjalne aplikacje i wskazówki o gotówce.",
                      ru: "Названия транспортных карт, поддержка бесконтактных карт, официальные приложения и советы.",
                      nl: "De naam van elke OV-kaart, contactloos betalen, officiële apps en contant-tips.",
                      lt: "Kiekvieno miesto transporto kortelės, bekontakčiai mokėjimai ir oficialios programėlės.",
                    }),
                  },
                  {
                    icon: Banknote,
                    onClick: onOpenCurrency,
                    accent: true,
                    title: t(language, {
                      tr: "TCMB Döviz & Adil Kur Kalkanı",
                      en: "Central Bank FX & Scam Shield",
                      de: "Zentralbank-Kurse & Fairness-Check",
                      pl: "Kursy walut i ochrona przed przepłacaniem",
                      ru: "Курс ЦБ и защита от переплат",
                      nl: "Centrale Bank FX & Eerlijke Koers",
                      lt: "Centrinio banko valiutos kursai",
                    }),
                    desc: t(language, {
                      tr: "Canlı Merkez Bankası kurlarıyla döviz bürosunun verdiği teklifin adil olup olmadığını saniyeler içinde gör.",
                      en: "Compare any exchange office quote against live Turkish Central Bank rates in seconds.",
                      de: "Vergleiche jedes Wechselstuben-Angebot sofort mit den offiziellen Live-Kursen der Zentralbank.",
                      pl: "Porównuj oferty kantorów z oficjalnymi kursami Banku Centralnego w kilka sekund.",
                      ru: "Сравнивайте предложение любого обменника с живым курсом ЦБ за секунды.",
                      nl: "Vergelijk elke wisselkantoor-offerte binnen seconden met live centrale-bankkoersen.",
                      lt: "Palyginkite keityklos pasiūlymą su gyvais centrinio banko kursais per kelias sekundes.",
                    }),
                  },
                ].map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={card.onClick}
                      className={`group rounded-[18px] border p-5 text-left transition duration-200 hover:-translate-y-0.5 cursor-pointer ${
                        card.accent
                          ? "tyl-sage-card border-[#8ce5cb]/60 bg-[#e7eee8]/75 hover:bg-[#e7eee8]"
                          : "tyl-hairline border-[#d6ddda] bg-[#fafaf6] hover:bg-white hover:shadow-[0_8px_24px_rgba(16,30,36,0.06)]"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#547064] mb-3" />
                      <h3 className="font-editorial text-[17px] font-semibold tracking-[-0.02em] text-[#101e24]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#47565b]">
                        {card.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* ================================================================
            6. CLEAN EDITORIAL FOOTER
            ================================================================ */}
        <footer className="tyl-footer tyl-hairline border-t border-[#d6ddda] bg-[#fafaf6] pb-8 safe-bottom">
          <div className="mx-auto flex max-w-[1120px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-7 text-xs text-[#47565b]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <img
                src="/images/logo.png"
                alt="Trust Your Local"
                className="h-10 w-auto object-contain"
              />
              <span className="hidden sm:inline text-[#d6ddda]">|</span>
              <span className="font-medium">
                Made in{" "}
                <strong className="text-[#101e24]">Berkas Studio</strong> with{" "}
                <span className="text-rose-500" aria-label="love">
                  ♥
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
              <button
                type="button"
                onClick={onOpenPrivacySettings}
                className="inline-flex items-center gap-1.5 text-[#47565b] hover:text-[#101e24] cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#547064]" />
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
                className="text-[#47565b] hover:text-[#101e24] hover:underline"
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
