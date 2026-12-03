export interface PrivacyPreferences {
  necessary: true;
  functionalStorage: boolean; // Local favorites & custom routes in localStorage
  externalMedia: boolean; // Third-party map tiles & Wikimedia photos disclosure
  personalizedAds: boolean; // Personalized vs non-personalized mobile AdMob ads (npa)
  decidedAt: string;
  version: string;
}

export const CONSENT_STORAGE_KEY = "trustyourlocal_consent_v1";
export const CONSENT_VERSION = "2026-12-ads";

export const USER_DATA_KEYS = [
  "trustyourlocal_favorites_v1",
  "trustyourlocal_routes_v1",
  "findyourlocal_favorites_v1",
  "findyourlocal_routes_v1",
  "rotamap_favorites_v1",
  "rotamap_routes_v1",
];

export function readPrivacyPreferences(): PrivacyPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PrivacyPreferences;
    if (parsed && typeof parsed.functionalStorage === "boolean") {
      return {
        ...parsed,
        personalizedAds:
          typeof parsed.personalizedAds === "boolean"
            ? parsed.personalizedAds
            : false,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function savePrivacyPreferences(
  prefs: Omit<PrivacyPreferences, "necessary" | "decidedAt" | "version">
): PrivacyPreferences {
  const full: PrivacyPreferences = {
    necessary: true,
    functionalStorage: prefs.functionalStorage,
    externalMedia: prefs.externalMedia,
    personalizedAds: prefs.personalizedAds,
    decidedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
    if (!full.functionalStorage) {
      clearUserActivityData();
    }
  } catch {
    // Ignore storage errors
  }
  return full;
}

export function clearUserActivityData(): void {
  if (typeof window === "undefined") return;
  try {
    for (const key of USER_DATA_KEYS) {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearAllLocalPrivacyData(): void {
  if (typeof window === "undefined") return;
  clearUserActivityData();
  try {
    localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function exportUserLocalData(): Record<string, unknown> {
  if (typeof window === "undefined") return {};
  const result: Record<string, unknown> = {
    exportedAt: new Date().toISOString(),
    app: "Trust Your Local",
    storageLocation: "Local device only (no server-side personal profile)",
    data: {},
  };
  const bucket: Record<string, unknown> = {};
  try {
    for (const key of [CONSENT_STORAGE_KEY, ...USER_DATA_KEYS]) {
      const val = localStorage.getItem(key);
      if (val !== null) {
        try {
          bucket[key] = JSON.parse(val);
        } catch {
          bucket[key] = val;
        }
      }
    }
  } catch {
    // Ignore
  }
  result.data = bucket;
  return result;
}
