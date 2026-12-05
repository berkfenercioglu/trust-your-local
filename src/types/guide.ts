export type Language = "tr" | "en" | "de" | "pl" | "ru" | "nl" | "lt";

export type CategoryId =
  | "all"
  | "historical"
  | "museum"
  | "nature"
  | "culture";

export interface LocalizedText {
  tr: string;
  en: string;
  de?: string;
  pl?: string;
  ru?: string;
  nl?: string;
  lt?: string;
}

export interface Place {
  id: string;
  cityId: string;
  name: LocalizedText;
  category: Exclude<CategoryId, "all">;
  neighborhood: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  priceLevel: "free" | "budget" | "moderate" | "upscale";
  entryFee: LocalizedText;
  hours: string;
  durationMinutes: number;
  shortDesc: LocalizedText;
  description: LocalizedText;
  insiderTip: LocalizedText;
  imageUrl?: string;
  imageCredit?: string;
  tags: {
    tr: string[];
    en: string[];
    de?: string[];
    pl?: string[];
    ru?: string[];
    nl?: string[];
    lt?: string[];
  };
  mustSee?: boolean;
}

export type RegionId =
  | "all"
  | "ege"
  | "marmara"
  | "akdeniz"
  | "ic-anadolu"
  | "karadeniz"
  | "dogu-anadolu"
  | "guneydogu-anadolu";

export interface City {
  id: string;
  plateCode: string;
  name: LocalizedText;
  regionId: Exclude<RegionId, "all">;
  region: LocalizedText;
  tagline: LocalizedText;
  heroImage?: string;
  center: [number, number];
  defaultZoom: number;
  bestTime: LocalizedText;
  transportTip: LocalizedText;
  accentColor: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  color: string;
  bgSoft: string;
  textColor: string;
}

export interface HistoryEra {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlight?: LocalizedText;
  relatedPlaceId?: string;
}

export interface CityHistory {
  cityId: string;
  foundedNote: LocalizedText;
  intro: LocalizedText;
  eras: HistoryEra[];
}

export interface LocalFact {
  id: string;
  cityId: string;
  tag: LocalizedText;
  hook: LocalizedText;
  detail: LocalizedText;
  relatedPlaceId?: string;
}

export interface CityTransitCard {
  cityId: string;
  cardName: string;
  hasOfficialApp: boolean;
  appName?: string;
  websiteUrl?: string;
  contactlessBankCard: boolean;
  cashOnMinibus: boolean;
  whereToBuy: LocalizedText;
  howToGetSteps: {
    tr: string[];
    en: string[];
    de?: string[];
    pl?: string[];
    ru?: string[];
    nl?: string[];
    lt?: string[];
  };
  touristTip: LocalizedText;
}

export type DishType = "main" | "street" | "dessert" | "breakfast" | "drink";

export interface LocalDish {
  id: string;
  cityId: string;
  name: LocalizedText;
  type: DishType;
  geoIndicated?: boolean;
  shortDesc: LocalizedText;
  howToEat: LocalizedText;
  imageUrl?: string;
  imageCredit?: string;
}

export interface TcmbCurrencyRate {
  code: string;
  symbol: string;
  nameTr: string;
  nameEn: string;
  unit: number;
  forexBuying: number;
  forexSelling: number;
  banknoteBuying: number;
  banknoteSelling: number;
}

export interface TcmbPayload {
  source: "TCMB";
  date: string;
  bulletinNo: string;
  fetchedAt: string;
  isLive: boolean;
  rates: TcmbCurrencyRate[];
}
