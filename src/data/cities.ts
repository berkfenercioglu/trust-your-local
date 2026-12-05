import {
  CategoryMeta,
  City,
  LocalizedText,
  Place,
  RegionId,
} from "@/types/guide";
import turkey81Cities from "./turkey-81-cities.json";
import allPlacesData from "./places.json";

export const REGIONS: { id: RegionId; label: LocalizedText }[] = [
  { id: "all", label: { tr: "Tüm Türkiye", en: "All Turkey", de: "Ganz Türkei", pl: "Cała Turcja", ru: "Вся Турция", nl: "Heel Turkije", lt: "Visa Turkija" } },
  { id: "ege", label: { tr: "Ege", en: "Aegean", de: "Ägäis", pl: "Region Egejski", ru: "Эгейский", nl: "Egeïsche", lt: "Egėjo" } },
  { id: "marmara", label: { tr: "Marmara", en: "Marmara", de: "Marmara", pl: "Marmara", ru: "Мраморное море", nl: "Marmara", lt: "Marmuro" } },
  { id: "akdeniz", label: { tr: "Akdeniz", en: "Mediterranean", de: "Mittelmeer", pl: "Śródziemnomorski", ru: "Средиземноморье", nl: "Middellandse Zee", lt: "Viduržemio" } },
  { id: "ic-anadolu", label: { tr: "İç Anadolu", en: "Central Anatolia", de: "Zentralanatolien", pl: "Anatolia Środkowa", ru: "Центр. Анатолия", nl: "Centraal-Anatolië", lt: "Centr. Anatolija" } },
  { id: "karadeniz", label: { tr: "Karadeniz", en: "Black Sea", de: "Schwarzmeer", pl: "Morze Czarne", ru: "Чёрное море", nl: "Zwarte Zee", lt: "Juodoji jūra" } },
  { id: "dogu-anadolu", label: { tr: "Doğu Anadolu", en: "Eastern Anatolia", de: "Ostanatolien", pl: "Anatolia Wschodnia", ru: "Вост. Анатолия", nl: "Oost-Anatolië", lt: "Rytų Anatolija" } },
  {
    id: "guneydogu-anadolu",
    label: { tr: "Güneydoğu Anadolu", en: "Southeastern Anatolia", de: "Südostanatolien", pl: "Anatolia Płd.-Wsch.", ru: "Юго-Вост. Анатолия", nl: "Zuidoost-Anatolië", lt: "Pietryčių Anatolija" },
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: { tr: "Tümü", en: "All", de: "Alle", pl: "Wszystkie", ru: "Все", nl: "Alle", lt: "Visi" },
    color: "#14212E",
    bgSoft: "#EEF1F4",
    textColor: "#14212E",
  },
  {
    id: "historical",
    label: { tr: "Tarihi Yerler", en: "Historical", de: "Historisch", pl: "Zabytki", ru: "История", nl: "Historisch", lt: "Istorinės" },
    color: "#C8522E",
    bgSoft: "#FDF0EB",
    textColor: "#A63F20",
  },
  {
    id: "museum",
    label: { tr: "Müzeler", en: "Museums", de: "Museen", pl: "Muzea", ru: "Музеи", nl: "Musea", lt: "Muziejai" },
    color: "#2C5E8A",
    bgSoft: "#EBF3FA",
    textColor: "#1F486B",
  },
  {
    id: "nature",
    label: { tr: "Manzara & Doğa", en: "Views & Nature", de: "Natur & Aussicht", pl: "Natura i widoki", ru: "Природа и виды", nl: "Natuur & Uitzicht", lt: "Gamta ir vaizdai" },
    color: "#2E7D5B",
    bgSoft: "#EBF7F1",
    textColor: "#1F5D42",
  },
  {
    id: "culture",
    label: { tr: "Çarşı & Kültür", en: "Culture & Bazaars", de: "Kultur & Basare", pl: "Kultura i bazary", ru: "Культура и базары", nl: "Cultuur & Bazars", lt: "Kultūra ir turgūs" },
    color: "#7B4B94",
    bgSoft: "#F5EFF9",
    textColor: "#5E3573",
  },
];

export const CATEGORY_MAP: Record<CategoryMeta["id"], CategoryMeta> =
  CATEGORIES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<CategoryMeta["id"], CategoryMeta>
  );

export const CITIES: City[] = turkey81Cities as City[];
export const PLACES: Place[] = allPlacesData as Place[];
