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
  { id: "all", label: { tr: "Tüm Türkiye", en: "All Turkey" } },
  { id: "ege", label: { tr: "Ege", en: "Aegean" } },
  { id: "marmara", label: { tr: "Marmara", en: "Marmara" } },
  { id: "akdeniz", label: { tr: "Akdeniz", en: "Mediterranean" } },
  { id: "ic-anadolu", label: { tr: "İç Anadolu", en: "Central Anatolia" } },
  { id: "karadeniz", label: { tr: "Karadeniz", en: "Black Sea" } },
  { id: "dogu-anadolu", label: { tr: "Doğu Anadolu", en: "Eastern Anatolia" } },
  {
    id: "guneydogu-anadolu",
    label: { tr: "Güneydoğu Anadolu", en: "Southeastern Anatolia" },
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: { tr: "Tümü", en: "All" },
    color: "#14212E",
    bgSoft: "#EEF1F4",
    textColor: "#14212E",
  },
  {
    id: "historical",
    label: { tr: "Tarihi Yerler", en: "Historical" },
    color: "#C8522E",
    bgSoft: "#FDF0EB",
    textColor: "#A63F20",
  },
  {
    id: "museum",
    label: { tr: "Müzeler", en: "Museums" },
    color: "#2C5E8A",
    bgSoft: "#EBF3FA",
    textColor: "#1F486B",
  },
  {
    id: "nature",
    label: { tr: "Manzara & Doğa", en: "Views & Nature" },
    color: "#2E7D5B",
    bgSoft: "#EBF7F1",
    textColor: "#1F5D42",
  },
  {
    id: "culture",
    label: { tr: "Çarşı & Kültür", en: "Culture & Bazaars" },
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
