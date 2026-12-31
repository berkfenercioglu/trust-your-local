"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  Banknote,
  BookOpen,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  Compass,
  CreditCard,
  Edit3,
  Flame,
  Globe,
  Heart,
  Landmark,
  List,
  LocateFixed,
  Lock,
  Map as MapIcon,
  Plus,
  Route as RouteIcon,
  Search,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Utensils,
  X,
} from "lucide-react";
import { CATEGORIES, CITIES, PLACES } from "@/data/cities";
import { isValidLanguage, t } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageOnboardingModal from "@/components/LanguageOnboardingModal";
import PackerSplash from "@/components/PackerSplash";
import TravelerEssentialsCard from "@/components/TravelerEssentialsCard";
import initialDishesData from "@/data/city-dishes.json";
import initialFactsData from "@/data/city-facts.json";
import initialHistoriesData from "@/data/city-histories.json";
import initialTransitData from "@/data/city-transit.json";
import {
  requestIosTrackingIfNeeded,
  syncMobileBannerAd,
} from "@/lib/admob";
import { PrivacyPreferences } from "@/lib/consent";
import { haversineDistanceKm } from "@/lib/geo";
import {
  getPlaceUnescoInfo,
  getUnescoFilterLabel,
  getUnescoGastronomyCity,
} from "@/lib/unesco";
import { getApiUrl, hapticTap, requestUserLocation } from "@/lib/native";
import {
  CategoryId,
  CityHistory,
  CityTransitCard,
  Language,
  LocalDish,
  LocalFact,
  Place,
} from "@/types/guide";
import { CategoryIcon } from "./CategoryIcon";
import CityDishesPanel from "./CityDishesPanel";
import CityHistoryPanel from "./CityHistoryPanel";
import CityTransitPanel from "./CityTransitPanel";
import HomeLanding from "./HomeLanding";
import LocalFactsPanel from "./LocalFactsPanel";
import PlaceCard from "./PlaceCard";
import PlaceDetailSheet from "./PlaceDetailSheet";
import PrivacyConsent from "./PrivacyConsent";

const AdminLoginModal = dynamic(() => import("./AdminLoginModal"), {
  ssr: false,
});
const CityPickerModal = dynamic(() => import("./CityPickerModal"), {
  ssr: false,
});
const CurrencyDrawer = dynamic(() => import("./CurrencyDrawer"), {
  ssr: false,
});
const PlaceEditorForm = dynamic(() => import("./PlaceEditorForm"), {
  ssr: false,
});
const RouteDrawer = dynamic(() => import("./RouteDrawer"), {
  ssr: false,
});

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#E8EEF0] text-slate-500">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-slate-300 border-t-[#D95D39]" />
        <span className="text-xs font-semibold tracking-wide">
          Harita yükleniyor...
        </span>
      </div>
    </div>
  ),
});

type QuickFilter = "all" | "free" | "mustSee" | "unesco" | "favorites";

const DEFAULT_ROUTES: Record<string, string[]> = {
  denizli: [
    "dnz-pamukkale",
    "dnz-hierapolis",
    "dnz-kleopatra",
    "dnz-laodikeia",
    "dnz-kaleici",
  ],
  istanbul: ["ist-ayasofya", "ist-yerebatan", "ist-kapalicarsi"],
};

const MONTH_LABELS: Record<Language, string[]> = {
  tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  de: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  pl: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"],
  ru: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
  nl: ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"],
  lt: ["Sau", "Vas", "Kov", "Bal", "Geg", "Bir", "Lie", "Rgp", "Rgs", "Spa", "Lap", "Grd"],
};

const EN_MONTH_INDEX: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

function getBestMonthSet(bestTimeEn: string): Set<number> {
  const active = new Set<number>();
  const lower = (bestTimeEn || "").toLowerCase();
  if (lower.includes("winter")) {
    active.add(11);
    active.add(0);
    active.add(1);
  }
  const regex = /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s*[–\-]\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(lower)) !== null) {
    const start = EN_MONTH_INDEX[match[1]];
    const end = EN_MONTH_INDEX[match[2]];
    if (start <= end) {
      for (let m = start; m <= end; m++) active.add(m);
    } else {
      for (let m = start; m < 12; m++) active.add(m);
      for (let m = 0; m <= end; m++) active.add(m);
    }
  }
  return active;
}

export default function CityExplorer({
  initialCityId,
}: {
  initialCityId?: string;
} = {}) {
  const isNativeBuild = process.env.NEXT_PUBLIC_IS_NATIVE_BUILD === "1";
  const [viewMode, setViewMode] = useState<"home" | "city">(
    initialCityId || isNativeBuild ? "city" : "home"
  );
  const [language, setLanguage] = useState<Language>("en");
  const [showLangOnboarding, setShowLangOnboarding] = useState<boolean>(false);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedVisited = localStorage.getItem("tyl_visited_v1");
      if (savedVisited) {
        const parsed = JSON.parse(savedVisited);
        if (Array.isArray(parsed)) setVisitedIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleVisited = useCallback((placeId: string) => {
    void hapticTap();
    setVisitedIds((prev) => {
      const next = prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId];
      try {
        localStorage.setItem("tyl_visited_v1", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tyl_lang");
      if (isValidLanguage(saved)) {
        setLanguage(saved);
      } else {
        setShowLangOnboarding(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleLanguageChange = useCallback((next: Language) => {
    setLanguage(next);
    setShowLangOnboarding(false);
    try {
      localStorage.setItem("tyl_lang", next);
    } catch {
      // Ignore
    }
  }, []);
  const [activeCityId, setActiveCityId] = useState<string>(
    initialCityId || "denizli"
  );
  const [sidebarTab, setSidebarTab] = useState<
    "places" | "dishes" | "history" | "facts" | "transit"
  >("places");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [isRouteDrawerOpen, setIsRouteDrawerOpen] = useState<boolean>(false);
  const [isCityPickerOpen, setIsCityPickerOpen] = useState<boolean>(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState<boolean>(false);

  // Admin auth session state (server-verified via HttpOnly cookie)
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);

  // KVKK / GDPR privacy consent state
  const [allowFunctionalStorage, setAllowFunctionalStorage] =
    useState<boolean>(false);
  const [allowPersonalizedAds, setAllowPersonalizedAds] =
    useState<boolean>(false);
  const [hasPrivacyDecision, setHasPrivacyDecision] = useState<boolean>(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState<boolean>(false);

  // Native / Web GPS live user location & nearest-first sorting
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [sortByNearest, setSortByNearest] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  // City list state (allows updating custom city cartoon cover permanently)
  const [citiesState, setCitiesState] = useState(CITIES);
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  // Places state backed by src/data/places.json via /api/places
  const [allPlaces, setAllPlaces] = useState<Place[]>(PLACES);
  const [isManagingPlaces, setIsManagingPlaces] = useState(false);
  const [placeFormMode, setPlaceFormMode] = useState<"closed" | "add" | "edit">(
    "closed"
  );
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [isPickingLocation, setIsPickingLocation] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<[number, number] | null>(
    null
  );
  const [isSavingPlace, setIsSavingPlace] = useState(false);
  const [placeSaveStatus, setPlaceSaveStatus] = useState<
    "idle" | "saved" | "error"
  >("idle");

  // City history state backed by src/data/city-histories.json via /api/history
  const [histories, setHistories] = useState<Record<string, CityHistory>>(
    initialHistoriesData as Record<string, CityHistory>
  );
  const [isSavingHistory, setIsSavingHistory] = useState(false);
  const [historySaveStatus, setHistorySaveStatus] = useState<
    "idle" | "saved" | "error"
  >("idle");

  // City fun facts ("Ortam Bilgisi") state backed by src/data/city-facts.json via /api/facts
  const [factsByCity, setFactsByCity] = useState<Record<string, LocalFact[]>>(
    initialFactsData as Record<string, LocalFact[]>
  );
  const [isSavingFacts, setIsSavingFacts] = useState(false);
  const [factsSaveStatus, setFactsSaveStatus] = useState<
    "idle" | "saved" | "error"
  >("idle");

  // City transit card state backed by src/data/city-transit.json via /api/transit
  const [transitByCity, setTransitByCity] = useState<
    Record<string, CityTransitCard>
  >(initialTransitData as Record<string, CityTransitCard>);
  const [isSavingTransit, setIsSavingTransit] = useState(false);
  const [transitSaveStatus, setTransitSaveStatus] = useState<
    "idle" | "saved" | "error"
  >("idle");

  // City famous dishes ("Ne Yenir") state backed by src/data/city-dishes.json via /api/dishes
  const [dishesByCity, setDishesByCity] = useState<Record<string, LocalDish[]>>(
    initialDishesData as Record<string, LocalDish[]>
  );
  const [isSavingDishes, setIsSavingDishes] = useState(false);
  const [dishesSaveStatus, setDishesSaveStatus] = useState<
    "idle" | "saved" | "error"
  >("idle");

  // Persisted favorites & per-city routes
  const [favorites, setFavorites] = useState<string[]>([]);
  const [routesByCity, setRoutesByCity] =
    useState<Record<string, string[]>>(DEFAULT_ROUTES);

  // Read initial ?city=... and ?tab=... from URL & support browser Back/Forward
  useEffect(() => {
    if (typeof window === "undefined") return;

    const applyUrlState = () => {
      const params = new URLSearchParams(window.location.search);
      const cityParam = params.get("city");
      if (cityParam && CITIES.some((c) => c.id === cityParam)) {
        setActiveCityId(cityParam);
        setViewMode("city");
        const routeParam = params.get("route");
        if (routeParam) {
          const sharedStopIds = routeParam
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          if (sharedStopIds.length > 0) {
            setRoutesByCity((prev) => ({
              ...prev,
              [cityParam]: sharedStopIds,
            }));
            setIsRouteDrawerOpen(true);
          }
        }
      } else {
        setViewMode("home");
      }
      if (
        params.get("admin") === "1" &&
        process.env.NEXT_PUBLIC_IS_NATIVE_BUILD !== "1"
      ) {
        setIsAdminModalOpen(true);
      }
      const tabParam = params.get("tab");
      if (
        tabParam === "places" ||
        tabParam === "dishes" ||
        tabParam === "history" ||
        tabParam === "facts" ||
        tabParam === "transit"
      ) {
        setSidebarTab(tabParam);
      } else if (!cityParam) {
        setSidebarTab("places");
      }
    };

    applyUrlState();
    window.addEventListener("popstate", applyUrlState);
    return () => window.removeEventListener("popstate", applyUrlState);
  }, []);

  // Keep browser URL synced cleanly when browsing a city
  useEffect(() => {
    if (typeof window === "undefined" || viewMode !== "city") return;
    const url = new URL(window.location.href);
    url.searchParams.set("city", activeCityId);
    if (sidebarTab !== "places") {
      url.searchParams.set("tab", sidebarTab);
    } else {
      url.searchParams.delete("tab");
    }
    window.history.replaceState({}, "", url.pathname + url.search);
  }, [viewMode, activeCityId, sidebarTab]);

  // Sync admin status & latest data from disk APIs on mount (skipped cleanly in offline native mode)
  useEffect(() => {
    const sync = async (
      endpoint: string,
      apply: (data: unknown) => void
    ) => {
      const url = getApiUrl(endpoint);
      if (!url) return;
      try {
        const res = await fetch(url);
        if (res.ok) apply(await res.json());
      } catch {
        // Keep bundled offline data
      }
    };

    if (process.env.NEXT_PUBLIC_IS_NATIVE_BUILD !== "1") {
      sync("/api/admin", (d) => {
        if (d && typeof (d as { isAdmin?: unknown }).isAdmin === "boolean") {
          setIsAdmin((d as { isAdmin: boolean }).isAdmin);
        }
      });
    }
    sync("/api/cities", (d) => {
      if (Array.isArray(d) && d.length > 0) setCitiesState(d);
    });
    sync("/api/places", (d) => {
      if (Array.isArray(d)) setAllPlaces(d as Place[]);
    });
    sync("/api/dishes", (d) => {
      if (d && typeof d === "object")
        setDishesByCity(d as Record<string, LocalDish[]>);
    });
    sync("/api/history", (d) => {
      if (d && typeof d === "object")
        setHistories(d as Record<string, CityHistory>);
    });
    sync("/api/facts", (d) => {
      if (d && typeof d === "object")
        setFactsByCity(d as Record<string, LocalFact[]>);
    });
    sync("/api/transit", (d) => {
      if (d && typeof d === "object")
        setTransitByCity(d as Record<string, CityTransitCard>);
    });
  }, []);

  const handlePrivacyPrefsChange = useCallback(
    (prefs: PrivacyPreferences) => {
      setAllowFunctionalStorage(prefs.functionalStorage);
      setAllowPersonalizedAds(Boolean(prefs.personalizedAds));
      setHasPrivacyDecision(true);
    },
    []
  );

  // Initialize & sync native iOS/Android AdMob adaptive bottom banner after privacy preference loads
  useEffect(() => {
    const attTimer = setTimeout(() => {
      void requestIosTrackingIfNeeded();
    }, 800);
    return () => clearTimeout(attTimer);
  }, []);

  useEffect(() => {
    if (!hasPrivacyDecision) return;
    void syncMobileBannerAd({ allowPersonalizedAds });
  }, [hasPrivacyDecision, allowPersonalizedAds]);

  const handlePrivacyDataErased = useCallback(() => {
    setFavorites([]);
    setRoutesByCity(DEFAULT_ROUTES);
  }, []);

  // Load saved state from localStorage only when functional storage is consented
  useEffect(() => {
    if (!allowFunctionalStorage) return;
    try {
      const savedFavs =
        localStorage.getItem("trustyourlocal_favorites_v1") ??
        localStorage.getItem("findyourlocal_favorites_v1") ??
        localStorage.getItem("rotamap_favorites_v1");
      if (savedFavs) {
        const parsed = JSON.parse(savedFavs);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
      const savedRoutes =
        localStorage.getItem("trustyourlocal_routes_v1") ??
        localStorage.getItem("findyourlocal_routes_v1") ??
        localStorage.getItem("rotamap_routes_v1");
      if (savedRoutes) {
        const parsed = JSON.parse(savedRoutes);
        if (parsed && typeof parsed === "object") {
          setRoutesByCity({ ...DEFAULT_ROUTES, ...parsed });
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [allowFunctionalStorage]);

  useEffect(() => {
    if (!allowFunctionalStorage) return;
    try {
      localStorage.setItem(
        "trustyourlocal_favorites_v1",
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [favorites, allowFunctionalStorage]);

  useEffect(() => {
    if (!allowFunctionalStorage) return;
    try {
      localStorage.setItem(
        "trustyourlocal_routes_v1",
        JSON.stringify(routesByCity)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [routesByCity, allowFunctionalStorage]);

  const activeCity = useMemo(
    () => citiesState.find((c) => c.id === activeCityId) ?? citiesState[0],
    [citiesState, activeCityId]
  );

  const handleAdminLogout = async () => {
    try {
      await fetch("/api/admin", { method: "DELETE" });
    } finally {
      setIsAdmin(false);
      setIsManagingPlaces(false);
      setPlaceFormMode("closed");
      setEditingPlace(null);
      setIsPickingLocation(false);
      setPickedCoords(null);
    }
  };

  const handleCityCoverUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingCover(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("cityId", activeCity.id);
      const res = await fetch("/api/city-cover", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.heroImage) {
        setCitiesState((prev) =>
          prev.map((c) =>
            c.id === activeCity.id ? { ...c, heroImage: data.heroImage } : c
          )
        );
      }
    } finally {
      setIsUploadingCover(false);
      e.target.value = "";
    }
  };

  const placeCountsByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of allPlaces) {
      counts[p.cityId] = (counts[p.cityId] ?? 0) + 1;
    }
    return counts;
  }, [allPlaces]);

  const dishesCountByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const [cityId, list] of Object.entries(dishesByCity)) {
      counts[cityId] = Array.isArray(list) ? list.length : 0;
    }
    return counts;
  }, [dishesByCity]);

  const factsCountByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const [cityId, list] of Object.entries(factsByCity)) {
      counts[cityId] = Array.isArray(list) ? list.length : 0;
    }
    return counts;
  }, [factsByCity]);

  const totalDishesCount = useMemo(
    () => Object.values(dishesCountByCity).reduce((sum, n) => sum + n, 0),
    [dishesCountByCity]
  );

  const totalFactsCount = useMemo(
    () => Object.values(factsCountByCity).reduce((sum, n) => sum + n, 0),
    [factsCountByCity]
  );

  const activeCityHistory = useMemo<CityHistory>(() => {
    return (
      histories[activeCity.id] ?? {
        cityId: activeCity.id,
        foundedNote: {
          tr: `${activeCity.name.tr} Tarihçesi`,
          en: `History of ${activeCity.name.en}`,
        },
        intro: {
          tr: `${activeCity.name.tr} tarihine dair notları buradan ekleyebilirsiniz.`,
          en: `Add historical notes for ${activeCity.name.en} here.`,
        },
        eras: [],
      }
    );
  }, [histories, activeCity]);

  const activeCityDishes = useMemo<LocalDish[]>(
    () => dishesByCity[activeCity.id] ?? [],
    [dishesByCity, activeCity.id]
  );

  const handleSaveCityDishes = async (updatedDishes: LocalDish[]) => {
    setIsSavingDishes(true);
    setDishesSaveStatus("idle");
    setDishesByCity((prev) => ({ ...prev, [activeCity.id]: updatedDishes }));

    try {
      const res = await fetch("/api/dishes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cityId: activeCity.id, dishes: updatedDishes }),
      });
      if (!res.ok) throw new Error("Save dishes failed");
      setDishesSaveStatus("saved");
      setTimeout(() => setDishesSaveStatus("idle"), 2800);
    } catch {
      setDishesSaveStatus("error");
    } finally {
      setIsSavingDishes(false);
    }
  };

  const activeCityTransit = useMemo<CityTransitCard>(() => {
    return (
      transitByCity[activeCity.id] ?? {
        cityId: activeCity.id,
        cardName: `${activeCity.name.tr} Ulaşım Kartı`,
        hasOfficialApp: false,
        contactlessBankCard: true,
        cashOnMinibus: true,
        whereToBuy: {
          tr: `${activeCity.name.tr} Otogarı ve şehir merkezindeki yetkili bayiler`,
          en: `${activeCity.name.en} Bus Terminal and downtown kiosks`,
        },
        howToGetSteps: {
          tr: [
            "Şehir içi otobüslerde temassız banka kartı veya yerel ulaşım kartı kullanabilirsiniz.",
            "Minibüs ve dolmuşlarda nakit TL geçerlidir.",
          ],
          en: [
            "Use a contactless bank card or local transit card on city buses.",
            "Cash (TRY) is accepted on local minibuses.",
          ],
        },
        touristTip: activeCity.transportTip,
      }
    );
  }, [transitByCity, activeCity]);

  const handleSaveCityTransit = async (updated: CityTransitCard) => {
    setIsSavingTransit(true);
    setTransitSaveStatus("idle");
    setTransitByCity((prev) => ({ ...prev, [activeCity.id]: updated }));

    try {
      const res = await fetch("/api/transit", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cityId: activeCity.id, transit: updated }),
      });
      if (!res.ok) throw new Error("Save transit failed");
      setTransitSaveStatus("saved");
      setTimeout(() => setTransitSaveStatus("idle"), 2800);
    } catch {
      setTransitSaveStatus("error");
    } finally {
      setIsSavingTransit(false);
    }
  };

  const activeCityFacts = useMemo<LocalFact[]>(
    () => factsByCity[activeCity.id] ?? [],
    [factsByCity, activeCity.id]
  );

  const handleSaveCityFacts = async (updatedFacts: LocalFact[]) => {
    setIsSavingFacts(true);
    setFactsSaveStatus("idle");
    setFactsByCity((prev) => ({ ...prev, [activeCity.id]: updatedFacts }));

    try {
      const res = await fetch("/api/facts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cityId: activeCity.id, facts: updatedFacts }),
      });
      if (!res.ok) throw new Error("Save facts failed");
      setFactsSaveStatus("saved");
      setTimeout(() => setFactsSaveStatus("idle"), 2800);
    } catch {
      setFactsSaveStatus("error");
    } finally {
      setIsSavingFacts(false);
    }
  };

  const handleSaveCityHistory = async (updated: CityHistory) => {
    setIsSavingHistory(true);
    setHistorySaveStatus("idle");
    setHistories((prev) => ({ ...prev, [activeCity.id]: updated }));

    try {
      const res = await fetch("/api/history", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cityId: activeCity.id, history: updated }),
      });
      if (!res.ok) throw new Error("Save failed");
      setHistorySaveStatus("saved");
      setTimeout(() => setHistorySaveStatus("idle"), 2800);
    } catch {
      setHistorySaveStatus("error");
    } finally {
      setIsSavingHistory(false);
    }
  };

  const cityPlaces = useMemo(
    () => allPlaces.filter((p) => p.cityId === activeCity.id),
    [allPlaces, activeCity.id]
  );

  const handleSavePlace = async (place: Place) => {
    setIsSavingPlace(true);
    setPlaceSaveStatus("idle");

    const isAdd = placeFormMode === "add";

    try {
      const res = await fetch("/api/places", {
        method: isAdd ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place }),
      });
      if (!res.ok) throw new Error("Place save failed");

      setAllPlaces((prev) =>
        isAdd
          ? [place, ...prev]
          : prev.map((item) => (item.id === place.id ? place : item))
      );
      setPlaceFormMode("closed");
      setEditingPlace(null);
      setPickedCoords(null);
      setIsPickingLocation(false);
      setSelectedPlaceId(place.id);
      setPlaceSaveStatus("saved");
      setTimeout(() => setPlaceSaveStatus("idle"), 2800);
    } catch {
      setPlaceSaveStatus("error");
    } finally {
      setIsSavingPlace(false);
    }
  };

  const handleDeletePlace = async (placeId: string) => {
    setIsSavingPlace(true);
    setPlaceSaveStatus("idle");

    try {
      const res = await fetch(
        `/api/places?id=${encodeURIComponent(placeId)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");

      setAllPlaces((prev) => prev.filter((p) => p.id !== placeId));
      setFavorites((prev) => prev.filter((id) => id !== placeId));
      setRoutesByCity((prev) => ({
        ...prev,
        [activeCity.id]: (prev[activeCity.id] ?? []).filter(
          (id) => id !== placeId
        ),
      }));
      if (selectedPlaceId === placeId) {
        setSelectedPlaceId(null);
      }
      setPlaceSaveStatus("saved");
      setTimeout(() => setPlaceSaveStatus("idle"), 2800);
    } catch {
      setPlaceSaveStatus("error");
    } finally {
      setIsSavingPlace(false);
    }
  };

  const handlePickLocation = useCallback((lat: number, lng: number) => {
    setPickedCoords([lat, lng]);
    setIsPickingLocation(false);
    setMobileView("list");
  }, []);

  const currentCityRouteIds = useMemo(
    () => routesByCity[activeCity.id] ?? [],
    [routesByCity, activeCity.id]
  );

  const currentCityRouteStops = useMemo(
    () =>
      currentCityRouteIds
        .map((id) => cityPlaces.find((p) => p.id === id))
        .filter((p): p is Place => Boolean(p)),
    [currentCityRouteIds, cityPlaces]
  );

  const handleLocateMe = useCallback(async () => {
    hapticTap("medium");
    setIsLocating(true);
    setLocationNotice(null);
    try {
      const coords = await requestUserLocation();
      setUserLocation(coords);
      setSortByNearest(true);

      // Find nearest Turkish province automatically
      let nearest = citiesState[0];
      let minDist = Infinity;
      for (const c of citiesState) {
        const d = haversineDistanceKm(
          coords.lat,
          coords.lng,
          c.center[0],
          c.center[1]
        );
        if (d < minDist) {
          minDist = d;
          nearest = c;
        }
      }

      if (nearest && minDist < 180 && nearest.id !== activeCityId) {
        setActiveCityId(nearest.id);
        setSelectedPlaceId(null);
        setLocationNotice(
          language === "tr"
            ? `Konumun bulundu: ${nearest.name.tr} (${Math.round(minDist)} km)`
            : `Located near ${nearest.name.en} (${Math.round(minDist)} km)`
        );
      } else {
        setLocationNotice(
          t(language, {"tr":"Konumun haritada işaretlendi, mekanlar mesafeye göre sıralandı.","en":"Location found — spots sorted by distance.","de":"Standort gefunden – nach Entfernung sortiert.","pl":"Lokalizacja znaleziona – miejsca posortowane według odległości.","ru":"Местоположение найдено — объекты отсортированы по расстоянию.","nl":"Locatie gevonden — plekken gesorteerd op afstand.","lt":"Vieta rasta – vietos surūšiuotos pagal atstumą."})
        );
      }
      setTimeout(() => setLocationNotice(null), 4000);
    } catch {
      setLocationNotice(
        t(language, {"tr":"Konum izni verilmedi veya GPS kullanılamıyor.","en":"Location permission denied or GPS unavailable.","de":"Standortberechtigung verweigert oder GPS nicht verfügbar.","pl":"Brak uprawnień do lokalizacji lub GPS niedostępny.","ru":"Доступ к геолокации запрещен или GPS недоступен.","nl":"Locatietoegang geweigerd of GPS niet beschikbaar.","lt":"Vietovės leidimas atmestas arba GPS nepasiekiamas."})
      );
      setTimeout(() => setLocationNotice(null), 4000);
    } finally {
      setIsLocating(false);
    }
  }, [citiesState, activeCityId, language]);

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr");
    const list = cityPlaces.filter((place) => {
      if (activeCategory !== "all" && place.category !== activeCategory) {
        return false;
      }
      if (quickFilter === "free" && place.priceLevel !== "free") {
        return false;
      }
      if (quickFilter === "mustSee" && !place.mustSee) {
        return false;
      }
      if (quickFilter === "unesco" && !getPlaceUnescoInfo(place)) {
        return false;
      }
      if (quickFilter === "favorites" && !favorites.includes(place.id)) {
        return false;
      }
      if (q) {
        const haystack = [
          place.name.tr,
          place.name.en,
          place.neighborhood,
          place.shortDesc.tr,
          place.shortDesc.en,
          ...place.tags.tr,
          ...place.tags.en,
        ]
          .join(" ")
          .toLocaleLowerCase("tr");
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortByNearest && userLocation) {
      return [...list].sort(
        (a, b) =>
          haversineDistanceKm(userLocation.lat, userLocation.lng, a.lat, a.lng) -
          haversineDistanceKm(userLocation.lat, userLocation.lng, b.lat, b.lng)
      );
    }
    return list;
  }, [
    cityPlaces,
    activeCategory,
    quickFilter,
    searchQuery,
    favorites,
    sortByNearest,
    userLocation,
  ]);

  const selectedPlace = useMemo(
    () => cityPlaces.find((p) => p.id === selectedPlaceId) ?? null,
    [cityPlaces, selectedPlaceId]
  );

  const cityFavoritesCount = useMemo(
    () => cityPlaces.filter((p) => favorites.includes(p.id)).length,
    [cityPlaces, favorites]
  );

  const cityUnescoCount = useMemo(
    () => cityPlaces.filter((p) => Boolean(getPlaceUnescoInfo(p))).length,
    [cityPlaces]
  );

  const cityUnescoGastro = useMemo(
    () => getUnescoGastronomyCity(activeCity.id),
    [activeCity.id]
  );

  const handleCityChange = useCallback(
    (
      cityId: string,
      tab?: "places" | "dishes" | "history" | "facts" | "transit"
    ) => {
      const enteringFromHome = viewMode === "home";
      setActiveCityId(cityId);
      if (tab) {
        setSidebarTab(tab);
      } else if (enteringFromHome) {
        setSidebarTab("places");
      }
      setViewMode("city");
      setActiveCategory("all");
      setQuickFilter("all");
      setSearchQuery("");
      setSelectedPlaceId(null);
      setHistorySaveStatus("idle");
      setPlaceSaveStatus("idle");
      setPlaceFormMode("closed");
      setEditingPlace(null);
      setIsPickingLocation(false);
      setPickedCoords(null);
      if (typeof window !== "undefined") {
        const nextUrl =
          tab && tab !== "places"
            ? `/?city=${cityId}&tab=${tab}`
            : `/?city=${cityId}`;
        if (enteringFromHome) {
          window.history.pushState({}, "", nextUrl);
        } else {
          window.history.replaceState({}, "", nextUrl);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    [viewMode]
  );

  const handleGoHome = useCallback(() => {
    setViewMode("home");
    setSelectedPlaceId(null);
    setIsRouteDrawerOpen(false);
    setIsCityPickerOpen(false);
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", "/");
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const handleSelectPlace = useCallback((place: Place) => {
    setSelectedPlaceId(place.id);
    setMobileView("map");
  }, []);

  const toggleFavorite = (placeId: string) => {
    setFavorites((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  };

  const toggleRouteStop = (placeId: string) => {
    setRoutesByCity((prev) => {
      const current = prev[activeCity.id] ?? [];
      const updated = current.includes(placeId)
        ? current.filter((id) => id !== placeId)
        : [...current, placeId];
      return { ...prev, [activeCity.id]: updated };
    });
  };

  const moveRouteStop = (index: number, direction: "up" | "down") => {
    setRoutesByCity((prev) => {
      const current = [...(prev[activeCity.id] ?? [])];
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= current.length) return prev;
      [current[index], current[targetIndex]] = [
        current[targetIndex],
        current[index],
      ];
      return { ...prev, [activeCity.id]: current };
    });
  };

  const clearCityRoute = () => {
    setRoutesByCity((prev) => ({ ...prev, [activeCity.id]: [] }));
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setQuickFilter("all");
    setSearchQuery("");
  };

  if (viewMode === "home") {
    return (
      <>
        <PackerSplash />
        <HomeLanding
          cities={citiesState}
          placesCountByCity={placeCountsByCity}
          dishesCountByCity={dishesCountByCity}
          factsCountByCity={factsCountByCity}
          totalPlaces={allPlaces.length}
          totalDishes={totalDishesCount}
          totalFacts={totalFactsCount}
          language={language}
          onChangeLanguage={handleLanguageChange}
          onSelectCity={handleCityChange}
          onOpenCityPicker={() => setIsCityPickerOpen(true)}
          onOpenCurrency={() => setIsCurrencyOpen(true)}
          onOpenPrivacySettings={() => setIsPrivacyModalOpen(true)}
        />

        {/* 81-Province City Picker Modal */}
        <CityPickerModal
          isOpen={isCityPickerOpen}
          cities={citiesState}
          activeCityId={activeCity.id}
          histories={histories}
          placeCounts={placeCountsByCity}
          language={language}
          onSelectCity={(id) => handleCityChange(id)}
          onClose={() => setIsCityPickerOpen(false)}
        />

        {/* TCMB Official Currency & Anti-Scam Drawer */}
        <CurrencyDrawer
          isOpen={isCurrencyOpen}
          language={language}
          onClose={() => setIsCurrencyOpen(false)}
        />

        {/* Admin Login / Logout Modal */}
        <AdminLoginModal
          isOpen={isAdminModalOpen}
          isAdmin={isAdmin}
          language={language}
          onLoginSuccess={() => setIsAdmin(true)}
          onLogout={handleAdminLogout}
          onClose={() => setIsAdminModalOpen(false)}
        />

        {/* KVKK & GDPR Consent Banner & Privacy Rights Modal */}
        <PrivacyConsent
          language={language}
          isModalOpen={isPrivacyModalOpen}
          onOpenModal={() => setIsPrivacyModalOpen(true)}
          onCloseModal={() => setIsPrivacyModalOpen(false)}
          onPreferencesChange={handlePrivacyPrefsChange}
          onDataErased={handlePrivacyDataErased}
        />

        {/* First-Visit Language Picker with Packer */}
        <LanguageOnboardingModal
          isOpen={showLangOnboarding}
          onSelect={handleLanguageChange}
        />
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FAF8F5]">
      <PackerSplash />
      {/* Floating Seamless Frosted-Glass Map & App Controls (desktop + mobile map view; mobile list controls scroll inside Hero) */}
      <header
        className={`pointer-events-none absolute top-0 inset-x-0 z-[500] safe-top ${
          mobileView === "list" ? "hidden lg:block" : "block"
        }`}
      >
        <div className="flex h-16 items-center justify-end lg:justify-between gap-1.5 sm:gap-3 px-3 sm:px-4 lg:pl-[460px] xl:pl-[496px] lg:pr-5 pt-1.5">
          {/* 81-City Selector Button */}
          <button
            type="button"
            onClick={() => setIsCityPickerOpen(true)}
            className="pointer-events-auto inline-flex min-w-0 items-center gap-1.5 sm:gap-2 rounded-2xl bg-[#0b1326]/82 glass-surface px-3.5 sm:px-4 py-2 text-xs font-bold text-white ring-1 ring-white/20 transition hover:bg-[#171f33] cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 shrink-0 text-[#F56A00]" />
            <span className="min-w-0 flex-1 sm:flex-none sm:max-w-[180px] truncate text-left">
              {activeCity.name[language]}
            </span>
            <span className="hidden sm:inline-flex shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/90">
              {t(language, {"tr":"Şehirler","en":"Cities","de":"Städte","pl":"Miasta","ru":"Города","nl":"Steden","lt":"Miestai"})}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 text-white/70" />
          </button>

          {/* Right Action Controls */}
          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-2xl bg-[#0b1326]/78 glass-surface px-1.5 py-1 ring-1 ring-white/20">
            <button
              type="button"
              onClick={() => setIsCurrencyOpen(true)}
              title={
                t(language, {"tr":"TCMB Günlük Döviz Kurları","en":"Official Central Bank Exchange Rates","de":"Offizielle Zentralbank-Wechselkurse","pl":"Oficjalne kursy Banku Centralnego","ru":"Официальные курсы ЦБ","nl":"Officiële wisselkoersen Centrale Bank","lt":"Oficialūs Centrinio banko valiutų kursai"})
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 px-2.5 py-1.5 text-xs font-bold text-emerald-200 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/30 cursor-pointer"
            >
              <Banknote className="w-4 h-4 text-emerald-300" />
              <span className="hidden sm:inline">
                {t(language, {"tr":"Döviz","en":"FX","de":"Währ.","pl":"Waluty","ru":"Курсы","nl":"Valuta","lt":"Valiutos"})}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsRouteDrawerOpen(true)}
              className="relative hidden sm:inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-[#F56A00]/20 px-2.5 py-1.5 text-xs font-bold text-orange-200 ring-1 ring-[#F56A00]/35 transition hover:bg-[#F56A00]/35 cursor-pointer"
            >
              <RouteIcon className="w-4 h-4 text-[#F56A00]" />
              <span className="hidden sm:inline">
                {t(language, {"tr":"Rotam","en":"My Trip","de":"Meine Reise","pl":"Moja podróż","ru":"Моя поездка","nl":"Mijn reis","lt":"Mano kelionė"})}
              </span>
              {currentCityRouteStops.length > 0 && (
                <span className="ml-0.5 inline-flex h-4.5 min-w-4.5 sm:h-5 sm:min-w-5 items-center justify-center rounded-full bg-[#F56A00] px-1 sm:px-1.5 text-[10px] sm:text-[11px] font-bold text-white">
                  {currentCityRouteStops.length}
                </span>
              )}
            </button>

            <ThemeToggle />
            <LanguageSwitcher lang={language} onChange={handleLanguageChange} />

            {process.env.NEXT_PUBLIC_IS_NATIVE_BUILD !== "1" && isAdmin && (
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                title={
                  t(language, {"tr":"Admin Modu Aktif (Çıkış için tıklayın)","en":"Admin Mode Active","de":"Admin-Modus aktiv","pl":"Tryb administratora aktywny","ru":"Режим администратора активен","nl":"Beheerdersmodus actief","lt":"Administratoriaus režimas įjungtas"})
                }
                className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-2 sm:px-2.5 py-1.5 text-xs font-bold text-emerald-300 shadow-xs transition hover:bg-white/20 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="relative flex flex-1 min-h-0 overflow-hidden">
        {/* LEFT SIDEBAR: Editorial Hero + Search + Filters + Place Cards */}
        <section
          className={`flex h-full w-full flex-col border-r border-slate-200/80 bg-[#FAF8F5] lg:w-[445px] xl:w-[480px] lg:shrink-0 ${
            mobileView === "list" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex-1 overflow-y-auto bg-[#FAF8F5] custom-scroll">
            {/* Editorial City Hero Banner with Floating Frosted-Glass Section Dock */}
            <div className="pb-2">
            <div
              className="relative h-80 sm:h-[340px] w-full overflow-hidden rounded-b-[28px] bg-[#14212E] shadow-xl shadow-slate-950/25"
              style={
                !activeCity.heroImage
                  ? {
                      background: `radial-gradient(circle at 85% 20%, ${activeCity.accentColor}cc 0%, #14212E 68%)`,
                    }
                  : undefined
              }
            >
              {activeCity.heroImage ? (
                <img
                  src={activeCity.heroImage}
                  alt={activeCity.name[language]}
                  className="h-full w-full object-cover transition duration-500"
                />
              ) : (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <span className="absolute -right-3 -top-5 select-none font-[family-name:var(--font-display)] text-[140px] font-bold leading-none text-white/10">
                    {activeCity.plateCode}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A24]/92 via-[#0F1A24]/30 to-transparent" />

              {/* Brand Logo inside Hero (scrolls naturally with Hero, never covers Search) */}
              <button
                type="button"
                onClick={handleGoHome}
                title={t(language, {"tr":"Ana Sayfaya Dön","en":"Back to Home","de":"Zurück zur Startseite","pl":"Powrót do strony głównej","ru":"На главную","nl":"Terug naar home","lt":"Atgal į pradžią"})}
                className="absolute top-3.5 left-3.5 z-20 flex items-center rounded-2xl transition hover:scale-[1.03] cursor-pointer drop-shadow-md safe-top"
              >
                <img
                  src="/images/logo.png"
                  alt="Trust Your Local"
                  className="h-9 sm:h-10 w-auto object-contain select-none"
                />
              </button>

              {/* Mobile City Selector + Theme + Language inside Hero (scrolls naturally away, never overlaps search/filters) */}
              <div className="lg:hidden absolute top-3.5 right-3 z-20 flex items-center gap-1.5 safe-top">
                <button
                  type="button"
                  onClick={() => setIsCityPickerOpen(true)}
                  className="inline-flex min-w-0 max-w-[140px] items-center gap-1 rounded-2xl bg-[#0b1326]/82 glass-surface px-2.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/20 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 shrink-0 text-[#F56A00]" />
                  <span className="truncate">{activeCity.name[language]}</span>
                  <ChevronDown className="w-3 h-3 shrink-0 text-white/70" />
                </button>
                <div className="flex items-center gap-1 rounded-2xl bg-[#0b1326]/78 glass-surface px-1 py-0.5 ring-1 ring-white/20">
                  <ThemeToggle />
                  <LanguageSwitcher lang={language} onChange={handleLanguageChange} />
                </div>
              </div>

              {/* Upload / Change City Cartoon Cover (Admin Only) */}
              {isAdmin && (
                <label
                  title={
                    t(language, {"tr":"Şehir karikatür/kapak görseli yükle","en":"Upload city cover illustration","de":"Stadt-Titelbild hochladen","pl":"Prześlij zdjęcie tła miasta","ru":"Загрузить обложку города","nl":"Stadomslagillustratie uploaden","lt":"Įkelti miesto viršelio iliustraciją"})
                  }
                  className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-slate-950/60 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white/95 ring-1 ring-white/20 transition hover:bg-slate-950/85 cursor-pointer"
                >
                  <Camera className="w-3 h-3 text-[#F56A00]" />
                  <span>
                    {isUploadingCover
                      ? t(language, {"tr":"Yükleniyor...","en":"Uploading...","de":"Wird hochgeladen...","pl":"Przesyłanie...","ru":"Загрузка...","nl":"Uploden...","lt":"Įkeliama..."})
                      : t(language, {"tr":"Kapak Yükle","en":"Cover","de":"Titelbild","pl":"Okładka","ru":"Обложка","nl":"Omslag","lt":"Viršelis"})}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleCityCoverUpload}
                    disabled={isUploadingCover}
                    className="hidden"
                  />
                </label>
              )}

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#0F2233]/70 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-white/95 ring-1 ring-white/15">
                    {cityPlaces.length}{" "}
                    {t(language, {"tr":"mekan","en":"spots","de":"Orte","pl":"miejsca","ru":"места","nl":"plekken","lt":"vietos"})} •{" "}
                    {activeCityHistory.eras.length}{" "}
                    {t(language, {"tr":"dönem","en":"eras","de":"Epochen","pl":"epoki","ru":"эпохи","nl":"tijdperken","lt":"epocha"})}
                  </span>
                  {cityUnescoCount > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0077D4]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white ring-1 ring-white/25">
                      <Landmark className="w-3 h-3" />
                      {getUnescoFilterLabel(language)} ({cityUnescoCount})
                    </span>
                  )}
                  {cityUnescoGastro && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0077D4]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white ring-1 ring-white/25">
                      <Utensils className="w-3 h-3" />
                      {t(language, {"tr":"UNESCO Gastronomi","en":"UNESCO Gastronomy","de":"UNESCO Gastronomie","pl":"UNESCO Gastronomia","ru":"ЮНЕСКО Гастрономия","nl":"UNESCO Gastronomie","lt":"UNESCO gastronomija"})}
                    </span>
                  )}
                </div>
                <h1 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight leading-none glass-text-shadow">
                  {activeCity.name[language]}
                </h1>
                <p className="mt-1.5 text-xs leading-relaxed text-white/90 glass-text-shadow line-clamp-2">
                  {activeCity.tagline[language]}
                </p>

                {/* Floating Frosted-Glass Section Dock right on top of the Hero */}
                <div className="mt-3.5 grid grid-cols-5 gap-1 rounded-2xl bg-[#0b1326]/72 glass-surface p-1.5 ring-1 ring-white/20">
                  {(
                    [
                      {
                        id: "places" as const,
                        icon: Compass,
                        label: t(language, {"tr":"Keşfet","en":"Explore","de":"Entdecken","pl":"Odkryj","ru":"Исследовать","nl":"Verkennen","lt":"Naršyti"}),
                      },
                      {
                        id: "dishes" as const,
                        icon: Utensils,
                        label: t(language, {"tr":"Ne Yenir","en":"Food","de":"Essen","pl":"Jedzenie","ru":"Еда","nl":"Eten","lt":"Maistas"}),
                      },
                      {
                        id: "history" as const,
                        icon: BookOpen,
                        label: t(language, {"tr":"Tarih","en":"History","de":"Geschichte","pl":"Historia","ru":"История","nl":"Geschiedenis","lt":"Istorija"}),
                      },
                      {
                        id: "facts" as const,
                        icon: Flame,
                        label: t(language, {"tr":"Bilgi","en":"Facts","de":"Fakten","pl":"Fakty","ru":"Факты","nl":"Feiten","lt":"Faktai"}),
                      },
                      {
                        id: "transit" as const,
                        icon: CreditCard,
                        label: t(language, {"tr":"Ulaşım","en":"Transit","de":"Verkehr","pl":"Transport","ru":"Транспорт","nl":"Vervoer","lt":"Transportas"}),
                      },
                    ]
                  ).map((tab) => {
                    const TabIcon = tab.icon;
                    const isActive = sidebarTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSidebarTab(tab.id)}
                        className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 text-[10px] font-bold transition-colors cursor-pointer ${
                          isActive
                            ? "text-white"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="city-hero-tab-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-xl bg-[#F56A00] shadow-md"
                          />
                        )}
                        <TabIcon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                        <span className="relative z-10 truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            </div>

            {/* Visual 12-Month Best Season Strip */}
            <div className="border-b border-slate-200/70 bg-white px-3.5 py-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#14212E]">
                  <Calendar className="w-3.5 h-3.5 shrink-0 text-[#F56A00]" />
                  <span>
                    {t(language, {"tr":"En İyi Dönem","en":"Best Season","de":"Beste Reisezeit","pl":"Najlepsza pora","ru":"Лучший сезон","nl":"Beste seizoen","lt":"Geriausias sezonas"})}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400">
                  {activeCity.bestTime[language]}
                </span>
              </div>
              {(() => {
                const bestMonths = getBestMonthSet(activeCity.bestTime.en);
                const labels = MONTH_LABELS[language] ?? MONTH_LABELS.en;
                return (
                  <div className="grid grid-cols-6 gap-1.5">
                    {labels.map((label, idx) => {
                      const isBest = bestMonths.has(idx);
                      return (
                        <div
                          key={idx}
                          className={`flex items-center justify-center rounded-lg py-1 text-[10px] font-bold tracking-tight transition ${
                            isBest
                              ? "bg-[#F56A00] text-white shadow-xs shadow-[#F56A00]/30"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {label}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {sidebarTab === "dishes" ? (
              <motion.div
                key={`dishes-${activeCity.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <CityDishesPanel
                  city={activeCity}
                  dishes={activeCityDishes}
                  language={language}
                  isAdmin={isAdmin}
                  isSaving={isSavingDishes}
                  saveStatus={dishesSaveStatus}
                  onSaveDishes={handleSaveCityDishes}
                />
              </motion.div>
            ) : sidebarTab === "history" ? (
              <motion.div
                key={`history-${activeCity.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <CityHistoryPanel
                  city={activeCity}
                  history={activeCityHistory}
                  cityPlaces={cityPlaces}
                  language={language}
                  isAdmin={isAdmin}
                  isSaving={isSavingHistory}
                  saveStatus={historySaveStatus}
                  onSaveHistory={handleSaveCityHistory}
                  onSelectPlace={handleSelectPlace}
                />
              </motion.div>
            ) : sidebarTab === "facts" ? (
              <motion.div
                key={`facts-${activeCity.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <LocalFactsPanel
                  city={activeCity}
                  facts={activeCityFacts}
                  cityPlaces={cityPlaces}
                  language={language}
                  isAdmin={isAdmin}
                  isSaving={isSavingFacts}
                  saveStatus={factsSaveStatus}
                  onSaveFacts={handleSaveCityFacts}
                  onSelectPlace={handleSelectPlace}
                />
              </motion.div>
            ) : sidebarTab === "transit" ? (
              <motion.div
                key={`transit-${activeCity.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <CityTransitPanel
                  city={activeCity}
                  transit={activeCityTransit}
                  language={language}
                  isAdmin={isAdmin}
                  isSaving={isSavingTransit}
                  saveStatus={transitSaveStatus}
                  onSaveTransit={handleSaveCityTransit}
                />
              </motion.div>
            ) : (
              <>
                {/* Sticky Search + Filter Controls */}
                <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#FAF8F5] px-4 pt-3.5 pb-3 space-y-2.5">
              {/* Search Box */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(language, {
                    tr: `${activeCity.name.tr} içinde mekan, semt veya etiket ara...`,
                    en: `Search spots, neighborhoods or tags in ${activeCity.name.en}...`,
                    de: `Orte, Viertel oder Tags in ${activeCity.name.en} suchen...`,
                    pl: `Szukaj miejsc, dzielnic lub tagów w ${activeCity.name.en}...`,
                    ru: `Поиск мест, районов или тегов в ${activeCity.name.en}...`,
                    nl: `Zoek plekken, wijken of tags in ${activeCity.name.en}...`,
                    lt: `Ieškoti vietų, rajonų ar žymų (${activeCity.name.en})...`,
                  })}
                  className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-9 text-xs font-medium text-[#14212E] placeholder:text-slate-400 shadow-2xs outline-none transition focus:border-[#D95D39] focus:ring-2 focus:ring-[#D95D39]/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:flex-wrap lg:overflow-visible">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count =
                    cat.id === "all"
                      ? cityPlaces.length
                      : cityPlaces.filter((p) => p.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        isActive
                          ? "text-white shadow-xs"
                          : "bg-white text-slate-600 ring-1 ring-slate-200/90 hover:text-[#14212E] hover:ring-slate-300"
                      }`}
                      style={
                        isActive ? { backgroundColor: cat.color } : undefined
                      }
                    >
                      <CategoryIcon category={cat.id} className="w-3.5 h-3.5" />
                      <span>{cat.label[language]}</span>
                      <span
                        className={`text-[10px] ${
                          isActive ? "text-white/80" : "text-slate-400"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Secondary Quick Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5 lg:flex-wrap lg:overflow-visible">
                <button
                  type="button"
                  onClick={handleLocateMe}
                  disabled={isLocating}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    sortByNearest && userLocation
                      ? "bg-blue-100 text-blue-900 ring-1 ring-blue-300"
                      : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50"
                  }`}
                >
                  <LocateFixed
                    className={`w-3 h-3 text-blue-600 ${
                      isLocating ? "animate-spin" : ""
                    }`}
                  />
                  {t(language, {"tr":"Yakınımdaki","en":"Nearby","de":"In der Nähe","pl":"W pobliżu","ru":"Рядом","nl":"In de buurt","lt":"Netoliese"})}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQuickFilter((f) => (f === "mustSee" ? "all" : "mustSee"))
                  }
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    quickFilter === "mustSee"
                      ? "bg-amber-100 text-amber-900 ring-1 ring-amber-300"
                      : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50"
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  {t(language, {"tr":"Öne Çıkan","en":"Must See","de":"Ein Muss","pl":"Trzeba zobaczyć","ru":"Must See","nl":"Zeker zien","lt":"Būtina pamatyti"})}
                </button>

                {cityUnescoCount > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setQuickFilter((f) => (f === "unesco" ? "all" : "unesco"))
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      quickFilter === "unesco"
                        ? "bg-[#0077D4] text-white ring-1 ring-[#0077D4]"
                        : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50"
                    }`}
                  >
                    <Landmark
                      className={`w-3 h-3 ${
                        quickFilter === "unesco" ? "text-white" : "text-[#0077D4]"
                      }`}
                    />
                    {getUnescoFilterLabel(language)} ({cityUnescoCount})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setQuickFilter((f) => (f === "free" ? "all" : "free"))
                  }
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    quickFilter === "free"
                      ? "bg-emerald-100 text-emerald-900 ring-1 ring-emerald-300"
                      : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50"
                  }`}
                >
                  {t(language, {"tr":"Ücretsiz Giriş","en":"Free Entry","de":"Freier Eintritt","pl":"Wstęp wolny","ru":"Бесплатно","nl":"Gratis entree","lt":"Nemokamas įėjimas"})}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQuickFilter((f) =>
                      f === "favorites" ? "all" : "favorites"
                    )
                  }
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    quickFilter === "favorites"
                      ? "bg-rose-100 text-rose-900 ring-1 ring-rose-300"
                      : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50"
                  }`}
                >
                  <Heart className="w-3 h-3 text-rose-500" />
                  {t(language, {"tr":"Kaydedildi","en":"Saved","de":"Gespeichert","pl":"Zapisane","ru":"Сохранено","nl":"Opgeslagen","lt":"Išsaugota"})} (
                  {cityFavoritesCount})
                </button>

                <span className="ml-auto shrink-0 text-[11px] font-semibold text-slate-400">
                  {filteredPlaces.length}{" "}
                  {t(language, {"tr":"sonuç","en":"results","de":"Ergebnisse","pl":"wyniki","ru":"результаты","nl":"resultaten","lt":"rezultatai"})}
                </span>
              </div>

              {locationNotice && (
                <div className="rounded-xl bg-blue-50 border border-blue-200/80 px-3 py-1.5 text-[11px] font-semibold text-blue-900">
                  {locationNotice}
                </div>
              )}
            </div>

            {/* Place Cards List */}
            <div className="p-4 pb-24 lg:pb-6 space-y-3">
              {/* Place Management Bar (Admin Only) */}
              {isAdmin && (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {placeSaveStatus === "saved" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                        <Check className="w-3 h-3" />
                        {t(language, {"tr":"Kaydedildi","en":"Saved","de":"Gespeichert","pl":"Zapisane","ru":"Сохранено","nl":"Opgeslagen","lt":"Išsaugota"})}
                      </span>
                    )}
                    {placeSaveStatus === "error" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                        {t(language, {"tr":"Kayıt hatası","en":"Save error","de":"Speicherfehler","pl":"Błąd zapisu","ru":"Ошибка сохранения","nl":"Opslagfout","lt":"Išsaugojimo klaida"})}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsManagingPlaces((v) => !v)}
                      className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        isManagingPlaces
                          ? "bg-[#14212E] text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#14212E]"
                      }`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>
                        {isManagingPlaces
                          ? t(language, {"tr":"Bitti","en":"Done","de":"Fertig","pl":"Gotowe","ru":"Готово","nl":"Klaar","lt":"Atlikta"})
                          : t(language, {"tr":"Düzenle","en":"Edit","de":"Bearbeiten","pl":"Edytuj","ru":"Изменить","nl":"Bewerken","lt":"Redaguoti"})}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingPlace(null);
                        setPickedCoords(null);
                        setPlaceFormMode("add");
                        setSelectedPlaceId(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#D95D39] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-[#D95D39]/25 transition hover:bg-[#c24d2b] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {t(language, {"tr":"Mekan Ekle","en":"Add Place","de":"Ort hinzufügen","pl":"Dodaj miejsce","ru":"Добавить место","nl":"Plaats toevoegen","lt":"Pridėti vietą"})}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Inline Add / Edit Place Form (Admin Only) */}
              {isAdmin && placeFormMode !== "closed" && (
                <PlaceEditorForm
                  key={editingPlace?.id ?? `new-${activeCity.id}`}
                  mode={placeFormMode}
                  city={activeCity}
                  initialPlace={editingPlace}
                  pickedCoords={pickedCoords}
                  isPickingLocation={isPickingLocation}
                  isSaving={isSavingPlace}
                  language={language}
                  onStartPickLocation={() => {
                    setIsPickingLocation(true);
                    setMobileView("map");
                  }}
                  onStopPickLocation={() => setIsPickingLocation(false)}
                  onSave={handleSavePlace}
                  onCancel={() => {
                    setPlaceFormMode("closed");
                    setEditingPlace(null);
                    setPickedCoords(null);
                    setIsPickingLocation(false);
                  }}
                />
              )}

              {filteredPlaces.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                  <p className="text-sm font-bold text-[#14212E]">
                    {t(language, {"tr":"Aradığın kriterlere uygun mekan bulunamadı.","en":"No matching places found.","de":"Keine passenden Orte gefunden.","pl":"Nie znaleziono pasujących miejsc.","ru":"Подходящих мест не найдено.","nl":"Geen overeenkomende plaatsen gevonden.","lt":"Nerasta atitinkančių vietų."})}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {t(language, {"tr":"Filtreleri temizleyerek şehrin tüm noktalarını yeniden görebilirsin.","en":"Try clearing your filters to explore all curated spots in this city.","de":"Setzen Sie Ihre Filter zurück, um alle kuratierten Orte dieser Stadt zu erkunden.","pl":"Spróbuj wyczyścić filtry, aby odkryć wszystkie wyselekcjonowane miejsca w tym mieście.","ru":"Сбросьте фильтры, чтобы увидеть все отобранные места в этом городе.","nl":"Wis je filters om alle geselecteerde plekken in deze stad te bekijken.","lt":"Pabandykite išvalyti filtrus, kad naršytumėte visas atrinktas vietas šiame mieste."})}
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 inline-flex items-center rounded-xl bg-[#14212E] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#22364a] cursor-pointer"
                  >
                    {t(language, {"tr":"Filtreleri Sıfırla","en":"Reset Filters","de":"Filter zurücksetzen","pl":"Resetuj filtry","ru":"Сбросить фильтры","nl":"Filters resetten","lt":"Atstatyti filtrus"})}
                  </button>
                </div>
              ) : (
                filteredPlaces.map((place, idx) => {
                  const routeIdx = currentCityRouteIds.indexOf(place.id);
                  const showPartnerAfter =
                    idx === 2 ||
                    (filteredPlaces.length < 3 &&
                      idx === filteredPlaces.length - 1);
                  return (
                    <div key={place.id}>
                    <PlaceCard
                      place={place}
                      language={language}
                      isSelected={selectedPlaceId === place.id}
                      isFavorite={favorites.includes(place.id)}
                      isManageMode={isAdmin && isManagingPlaces}
                      routeNumber={routeIdx !== -1 ? routeIdx + 1 : null}
                      distanceKm={
                        userLocation
                          ? haversineDistanceKm(
                              userLocation.lat,
                              userLocation.lng,
                              place.lat,
                              place.lng
                            )
                          : null
                      }
                      onSelect={() => handleSelectPlace(place)}
                      onToggleFavorite={(e) => {
                        e.stopPropagation();
                        toggleFavorite(place.id);
                      }}
                      onToggleRoute={(e) => {
                        e.stopPropagation();
                        toggleRouteStop(place.id);
                      }}
                      onEdit={(e) => {
                        e.stopPropagation();
                        setEditingPlace(place);
                        setPickedCoords([place.lat, place.lng]);
                        setPlaceFormMode("edit");
                        setSelectedPlaceId(null);
                      }}
                      onDelete={(e) => {
                        e.stopPropagation();
                        handleDeletePlace(place.id);
                      }}
                    />
                    {showPartnerAfter && (
                      <TravelerEssentialsCard
                        language={language}
                        cityName={activeCity.name.en}
                        compact
                      />
                    )}
                    </div>
                  );
                })
              )}
            </div>
              </>
            )}
            {/* Subtle Legal / Brand Footer (KVKK & GDPR links) */}
            <footer className="border-t border-slate-200/70 px-4 py-4 pb-20 lg:pb-5 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>© {new Date().getFullYear()} Trust Your Local</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPrivacyModalOpen(true)}
                  className="font-semibold text-slate-500 hover:text-[#D95D39] transition cursor-pointer"
                >
                  {t(language, {"tr":"Gizlilik Ayarları","en":"Privacy Settings","de":"Datenschutzeinstellungen","pl":"Ustawienia prywatności","ru":"Настройки конфиденциальности","nl":"Privacy-instellingen","lt":"Privatumo nustatymai"})}
                </button>
                <a
                  href="/privacy"
                  className="font-semibold text-slate-500 hover:text-[#D95D39] transition"
                >
                  {t(language, {"tr":"KVKK / GDPR","en":"Privacy Notice","de":"Datenschutzhinweis","pl":"Klauzula informacyjna","ru":"Уведомление о конфиденциальности","nl":"Privacyverklaring","lt":"Privatumo pranešimas"})}
                </a>
                {process.env.NEXT_PUBLIC_IS_NATIVE_BUILD !== "1" && (
                  <button
                    type="button"
                    onClick={() => setIsAdminModalOpen(true)}
                    title={isAdmin ? "Admin Modu" : "Yönetici"}
                    aria-label="Admin"
                    className="inline-flex items-center text-slate-300 hover:text-slate-500 transition cursor-pointer"
                  >
                    {isAdmin ? (
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Lock className="w-3 h-3" />
                    )}
                  </button>
                )}
              </div>
            </footer>
          </div>
        </section>

        {/* RIGHT PANE: Full-Height Interactive Map + Detail Sheet */}
        <section
          className={`relative flex-1 h-full min-w-0 ${
            mobileView === "map" ? "block" : "hidden lg:block"
          }`}
        >
          <InteractiveMap
            city={activeCity}
            allCities={citiesState}
            places={filteredPlaces}
            selectedPlaceId={selectedPlaceId}
            routeStopIds={currentCityRouteIds}
            language={language}
            isVisible={mobileView === "map"}
            isPickingLocation={isPickingLocation}
            pickedCoords={pickedCoords}
            userLocation={userLocation}
            isLocating={isLocating}
            onSelectPlace={handleSelectPlace}
            onSelectCity={handleCityChange}
            onPickLocation={handlePickLocation}
            onRequestLocation={handleLocateMe}
          />

          <PlaceDetailSheet
            place={selectedPlace}
            language={language}
            isFavorite={
              selectedPlace ? favorites.includes(selectedPlace.id) : false
            }
            isVisited={
              selectedPlace ? visitedIds.includes(selectedPlace.id) : false
            }
            routeNumber={
              selectedPlace && currentCityRouteIds.includes(selectedPlace.id)
                ? currentCityRouteIds.indexOf(selectedPlace.id) + 1
                : null
            }
            onClose={() => setSelectedPlaceId(null)}
            onToggleFavorite={() => {
              if (selectedPlace) toggleFavorite(selectedPlace.id);
            }}
            onToggleVisited={() => {
              if (selectedPlace) toggleVisited(selectedPlace.id);
            }}
            onToggleRoute={() => {
              if (selectedPlace) toggleRouteStop(selectedPlace.id);
            }}
          />
        </section>

        {/* Native Mobile Bottom Navigation Bar (lifted cleanly above AdMob banner) */}
        {!selectedPlace && (
          <nav
            aria-label="Mobile Navigation"
            className="fixed inset-x-0 z-[600] border-t border-slate-200/90 bg-white/95 backdrop-blur-md lg:hidden shadow-[0_-4px_20px_rgba(15,34,51,0.08)]"
            style={{
              bottom: "var(--admob-banner-height, 0px)",
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
            }}
          >
            <div className="grid grid-cols-5 items-center px-1 py-1.5">
              <button
                type="button"
                onClick={() => {
                  setMobileView("list");
                  setSidebarTab("places");
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition cursor-pointer ${
                  mobileView === "list" && sidebarTab === "places"
                    ? "text-[#D95D39]"
                    : "text-slate-500"
                }`}
              >
                <Compass className="h-5 w-5" />
                <span>
                  {t(language, {
                    tr: "Keşfet",
                    en: "Explore",
                    de: "Entdecken",
                    pl: "Odkryj",
                    ru: "Обзор",
                    nl: "Ontdek",
                    lt: "Atrask",
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileView("map")}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition cursor-pointer ${
                  mobileView === "map" ? "text-[#D95D39]" : "text-slate-500"
                }`}
              >
                <MapIcon className="h-5 w-5" />
                <span>
                  {t(language, {
                    tr: "Harita",
                    en: "Map",
                    de: "Karte",
                    pl: "Mapa",
                    ru: "Карта",
                    nl: "Kaart",
                    lt: "Žemėlapis",
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileView("list");
                  setSidebarTab("dishes");
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition cursor-pointer ${
                  mobileView === "list" && sidebarTab === "dishes"
                    ? "text-[#D95D39]"
                    : "text-slate-500"
                }`}
              >
                <Utensils className="h-5 w-5" />
                <span>
                  {t(language, {
                    tr: "Yemek",
                    en: "Food",
                    de: "Essen",
                    pl: "Jedzenie",
                    ru: "Еда",
                    nl: "Eten",
                    lt: "Maistas",
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsRouteDrawerOpen(true)}
                className="relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold text-slate-500 transition hover:text-[#D95D39] cursor-pointer"
              >
                <div className="relative">
                  <RouteIcon className="h-5 w-5" />
                  {currentCityRouteStops.length > 0 && (
                    <span className="absolute -right-2 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D95D39] px-1 text-[9px] font-extrabold text-white">
                      {currentCityRouteStops.length}
                    </span>
                  )}
                </div>
                <span>
                  {t(language, {
                    tr: "Rotam",
                    en: "Trip",
                    de: "Route",
                    pl: "Trasa",
                    ru: "Маршрут",
                    nl: "Reis",
                    lt: "Kelionė",
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsCurrencyOpen(true)}
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold text-slate-500 transition hover:text-emerald-600 cursor-pointer"
              >
                <Banknote className="h-5 w-5" />
                <span>
                  {t(language, {
                    tr: "Döviz",
                    en: "FX",
                    de: "Kurse",
                    pl: "Waluty",
                    ru: "Курсы",
                    nl: "Koers",
                    lt: "Valiuta",
                  })}
                </span>
              </button>
            </div>
          </nav>
        )}

        {/* First-Visit Language Picker with Packer */}
        <LanguageOnboardingModal
          isOpen={showLangOnboarding}
          onSelect={handleLanguageChange}
        />
      </main>

      {/* Route Planner Drawer */}
      <RouteDrawer
        isOpen={isRouteDrawerOpen}
        city={activeCity}
        stops={currentCityRouteStops}
        language={language}
        onClose={() => setIsRouteDrawerOpen(false)}
        onSelectPlace={handleSelectPlace}
        onRemoveStop={toggleRouteStop}
        onMoveStop={moveRouteStop}
        onClearRoute={clearCityRoute}
      />

      {/* 81-Province City Picker Modal */}
      <CityPickerModal
        isOpen={isCityPickerOpen}
        cities={CITIES}
        activeCityId={activeCity.id}
        histories={histories}
        placeCounts={placeCountsByCity}
        language={language}
        onSelectCity={handleCityChange}
        onClose={() => setIsCityPickerOpen(false)}
      />

      {/* TCMB Official Currency & Anti-Scam Drawer */}
      <CurrencyDrawer
        isOpen={isCurrencyOpen}
        language={language}
        onClose={() => setIsCurrencyOpen(false)}
      />

      {/* Admin Login / Logout Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        isAdmin={isAdmin}
        language={language}
        onLoginSuccess={() => setIsAdmin(true)}
        onLogout={handleAdminLogout}
        onClose={() => setIsAdminModalOpen(false)}
      />

      {/* KVKK & GDPR Consent Banner & Privacy Rights Modal */}
      <PrivacyConsent
        language={language}
        isModalOpen={isPrivacyModalOpen}
        onOpenModal={() => setIsPrivacyModalOpen(true)}
        onCloseModal={() => setIsPrivacyModalOpen(false)}
        onPreferencesChange={handlePrivacyPrefsChange}
        onDataErased={handlePrivacyDataErased}
      />
    </div>
    </MotionConfig>
  );
}
