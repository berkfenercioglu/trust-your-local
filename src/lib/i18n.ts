import type { Language, LocalizedText } from "@/types/guide";

export const SUPPORTED_LANGUAGES: {
  code: Language;
  short: string;
  label: string;
  flag: string;
}[] = [
  { code: "tr", short: "TR", label: "Türkçe", flag: "🇹🇷" },
  { code: "en", short: "EN", label: "English", flag: "🇬🇧" },
  { code: "de", short: "DE", label: "Deutsch", flag: "🇩🇪" },
  { code: "pl", short: "PL", label: "Polski", flag: "🇵🇱" },
  { code: "ru", short: "RU", label: "Русский", flag: "🇷🇺" },
  { code: "nl", short: "NL", label: "Nederlands", flag: "🇳🇱" },
  { code: "lt", short: "LT", label: "Lietuvių", flag: "🇱🇹" },
];

export function isValidLanguage(v: string | null | undefined): v is Language {
  return (
    v === "tr" ||
    v === "en" ||
    v === "de" ||
    v === "pl" ||
    v === "ru" ||
    v === "nl" ||
    v === "lt"
  );
}

export function detectBrowserLanguage(): Language {
  if (typeof navigator === "undefined") return "tr";
  const raw = (navigator.language || "tr").toLowerCase();
  if (raw.startsWith("tr")) return "tr";
  if (raw.startsWith("de")) return "de";
  if (raw.startsWith("pl")) return "pl";
  if (raw.startsWith("ru")) return "ru";
  if (raw.startsWith("nl")) return "nl";
  if (raw.startsWith("lt")) return "lt";
  return "en";
}

/**
 * Safely pick localized string with graceful EN -> TR fallback.
 */
export function pickText(
  obj: Partial<LocalizedText> | string | null | undefined,
  lang: Language
): string {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.en || obj.tr || "";
}

/**
 * Safely pick localized string array with graceful EN -> TR fallback.
 */
export function pickList(
  obj:
    | Partial<Record<Language, string[]>>
    | null
    | undefined,
  lang: Language
): string[] {
  if (!obj) return [];
  const chosen = obj[lang];
  if (Array.isArray(chosen) && chosen.length > 0) return chosen;
  if (Array.isArray(obj.en) && obj.en.length > 0) return obj.en;
  if (Array.isArray(obj.tr) && obj.tr.length > 0) return obj.tr;
  return [];
}

/**
 * Inline UI translation helper: t(lang, { tr, en, de, pl, ru, nl, lt }).
 */
export function t(
  lang: Language,
  dict: { tr: string; en: string } & Partial<Record<Language, string>>
): string {
  return dict[lang] || dict.en || dict.tr;
}
