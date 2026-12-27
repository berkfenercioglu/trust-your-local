"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { Crosshair, Globe2, Layers, LocateFixed, Route as RouteIcon } from "lucide-react";
import { CATEGORY_MAP } from "@/data/cities";
import { City, Language, Place } from "@/types/guide";
import { t } from "@/lib/i18n";
import { getCategorySvgPath } from "./CategoryIcon";

interface InteractiveMapProps {
  city: City;
  allCities: City[];
  places: Place[];
  selectedPlaceId: string | null;
  routeStopIds: string[];
  language: Language;
  isVisible?: boolean;
  isPickingLocation?: boolean;
  pickedCoords?: [number, number] | null;
  userLocation?: { lat: number; lng: number } | null;
  isLocating?: boolean;
  onSelectPlace: (place: Place) => void;
  onSelectCity: (cityId: string) => void;
  onPickLocation?: (lat: number, lng: number) => void;
  onRequestLocation?: () => void;
}

function safeFlyTo(
  map: L.Map,
  center: [number, number],
  zoom: number,
  options?: L.ZoomPanOptions
) {
  try {
    map.invalidateSize({ animate: false });
    const size = map.getSize();
    if (!size || size.x < 20 || size.y < 20) {
      map.setView(center, zoom, { animate: false });
      return;
    }
    map.flyTo(center, zoom, options);
  } catch {
    try {
      map.setView(center, zoom, { animate: false });
    } catch {
      // Ignore if map was unmounted
    }
  }
}

function safeFitBounds(
  map: L.Map,
  bounds: L.LatLngBounds,
  options?: L.FitBoundsOptions
) {
  try {
    map.invalidateSize({ animate: false });
    const size = map.getSize();
    if (!size || size.x < 20 || size.y < 20) {
      map.setView(bounds.getCenter(), 12, { animate: false });
      return;
    }
    map.fitBounds(bounds, options);
  } catch {
    try {
      map.setView(bounds.getCenter(), 12, { animate: false });
    } catch {
      // Ignore
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const TURKEY_CENTER: [number, number] = [39.05, 35.2];
const TURKEY_ZOOM = 6;

export default function InteractiveMap({
  city,
  allCities,
  places,
  selectedPlaceId,
  routeStopIds,
  language,
  isVisible = true,
  isPickingLocation = false,
  pickedCoords = null,
  userLocation = null,
  isLocating = false,
  onSelectPlace,
  onSelectCity,
  onPickLocation,
  onRequestLocation,
}: InteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const pickerLayerRef = useRef<L.LayerGroup | null>(null);
  const userLayerRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const lastCityIdRef = useRef<string | null>(null);

  const [isTurkeyOverview, setIsTurkeyOverview] = useState(false);
  const [mapStyle, setMapStyle] = useState<"street" | "satellite">("street");

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: city.center,
      zoom: city.defaultZoom,
      zoomControl: false,
      preferCanvas: false,
    });

    const tileLayer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }
    ).addTo(map);
    tileLayerRef.current = tileLayer;

    L.control.zoom({ position: "bottomright" }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    pickerLayerRef.current = L.layerGroup().addTo(map);
    userLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    lastCityIdRef.current = city.id;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
      pickerLayerRef.current = null;
      userLayerRef.current = null;
      tileLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch cleanly between OpenStreetMap Street & Esri Satellite (both 100% API-key-free)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const nextLayer =
      mapStyle === "satellite"
        ? L.tileLayer(
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            {
              attribution: "&copy; Esri & OpenStreetMap",
              maxZoom: 18,
            }
          )
        : L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19,
          });

    nextLayer.addTo(map);
    tileLayerRef.current = nextLayer;
  }, [mapStyle]);

  // Re-measure map container whenever mobile view switches to map
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isVisible) return;
    const raf = requestAnimationFrame(() => {
      try {
        map.invalidateSize({ animate: false });
        if (selectedPlaceId) {
          const target = places.find((p) => p.id === selectedPlaceId);
          if (target) {
            safeFlyTo(map, [target.lat, target.lng], Math.max(map.getZoom(), 13), {
              duration: 0.5,
            });
          }
        }
      } catch {
        // Ignore transient layout errors
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [isVisible, selectedPlaceId, places]);

  // Fly to new city when city changes (and exit Turkey overview)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (lastCityIdRef.current !== city.id) {
      lastCityIdRef.current = city.id;
      setIsTurkeyOverview(false);
      safeFlyTo(map, city.center, city.defaultZoom, {
        duration: 1.0,
        easeLinearity: 0.25,
      });
    }
  }, [city]);

  // Fly gently to selected place
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedPlaceId) return;

    const target = places.find((p) => p.id === selectedPlaceId);
    if (!target) return;

    setIsTurkeyOverview(false);
    const targetZoom = Math.max(map.getZoom(), 13);
    safeFlyTo(map, [target.lat, target.lng], targetZoom, {
      duration: 0.75,
      easeLinearity: 0.3,
    });
  }, [selectedPlaceId, places]);

  // Render either 81-province Turkey overview OR current city's POIs + route
  useEffect(() => {
    const markersLayer = markersLayerRef.current;
    const routeLayer = routeLayerRef.current;
    if (!markersLayer || !routeLayer) return;

    markersLayer.clearLayers();
    routeLayer.clearLayers();

    if (isTurkeyOverview) {
      allCities.forEach((c) => {
        const isCurrent = c.id === city.id;
        const bg = isCurrent ? "#D95D39" : c.accentColor;
        const html = `
          <div style="
            display:flex;
            align-items:center;
            justify-content:center;
            width:${isCurrent ? 34 : 26}px;
            height:${isCurrent ? 34 : 26}px;
            border-radius:999px;
            background:${bg};
            color:#ffffff;
            font-size:${isCurrent ? 11 : 10}px;
            font-weight:800;
            border:2px solid #ffffff;
            box-shadow:0 4px 12px rgba(15,23,42,0.3);
            cursor:pointer;
          ">${escapeHtml(c.plateCode)}</div>
        `;

        const icon = L.divIcon({
          className: "custom-poi-marker",
          html,
          iconSize: [isCurrent ? 34 : 26, isCurrent ? 34 : 26],
          iconAnchor: [isCurrent ? 17 : 13, isCurrent ? 17 : 13],
        });

        const marker = L.marker(c.center, {
          icon,
          zIndexOffset: isCurrent ? 1000 : 100,
        });

        marker.bindTooltip(`${c.plateCode} • ${c.name[language]}`, {
          direction: "top",
          offset: [0, -12],
        });

        marker.on("click", () => {
          setIsTurkeyOverview(false);
          onSelectCity(c.id);
        });

        marker.addTo(markersLayer);
      });
      return;
    }

    // Draw route polyline if 2+ stops exist in the current city
    const routeStops = routeStopIds
      .map((id) => places.find((p) => p.id === id))
      .filter((p): p is Place => Boolean(p));

    if (routeStops.length >= 2) {
      const latLngs: [number, number][] = routeStops.map((p) => [p.lat, p.lng]);

      L.polyline(latLngs, {
        color: "#ffffff",
        weight: 8,
        opacity: 0.8,
        lineJoin: "round",
      }).addTo(routeLayer);

      L.polyline(latLngs, {
        color: "#D95D39",
        weight: 4,
        opacity: 0.95,
        dashArray: "8, 8",
        lineCap: "round",
        lineJoin: "round",
      }).addTo(routeLayer);
    }

    // Add POI markers for active city
    places.forEach((place) => {
      const meta = CATEGORY_MAP[place.category] ?? CATEGORY_MAP.historical;
      const isSelected = place.id === selectedPlaceId;
      const routeIdx = routeStopIds.indexOf(place.id);
      const isInRoute = routeIdx !== -1;

      const pinColor = isInRoute ? "#D95D39" : meta.color;
      const innerContent = isInRoute
        ? `<span>${routeIdx + 1}</span>`
        : getCategorySvgPath(place.category);

      const labelHtml = isSelected
        ? `<div class="poi-label-pill">${escapeHtml(place.name[language] || place.name.en || place.name.tr)}</div>`
        : "";

      const html = `
        <div style="position:relative; width:36px; height:36px;">
          ${labelHtml}
          <div class="poi-pin ${isSelected ? "is-active" : ""}" style="background:${pinColor}; color:${pinColor};">
            <div class="poi-pin-inner">${innerContent}</div>
          </div>
        </div>
      `;

      const icon = L.divIcon({
        className: "custom-poi-marker",
        html,
        iconSize: [36, 36],
        iconAnchor: [18, 34],
      });

      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : isInRoute ? 500 : 0,
      });

      marker.on("click", () => {
        onSelectPlace(place);
      });

      marker.addTo(markersLayer);
    });
  }, [
    isTurkeyOverview,
    allCities,
    city,
    places,
    selectedPlaceId,
    routeStopIds,
    language,
    onSelectPlace,
    onSelectCity,
  ]);

  const handleToggleTurkeyOverview = () => {
    const map = mapRef.current;
    if (!map) return;

    if (!isTurkeyOverview) {
      setIsTurkeyOverview(true);
      safeFlyTo(map, TURKEY_CENTER, TURKEY_ZOOM, { duration: 0.85 });
    } else {
      setIsTurkeyOverview(false);
      safeFlyTo(map, city.center, city.defaultZoom, { duration: 0.85 });
    }
  };

  const handleRecenter = () => {
    setIsTurkeyOverview(false);
    if (mapRef.current) {
      safeFlyTo(mapRef.current, city.center, city.defaultZoom, { duration: 0.7 });
    }
  };

  const handleFitRoute = () => {
    const map = mapRef.current;
    if (!map) return;
    setIsTurkeyOverview(false);
    const stops = routeStopIds
      .map((id) => places.find((p) => p.id === id))
      .filter((p): p is Place => Boolean(p));
    if (stops.length === 0) return;

    const bounds = L.latLngBounds(stops.map((s) => [s.lat, s.lng]));
    safeFitBounds(map, bounds, { padding: [64, 64], maxZoom: 15, animate: true });
  };

  const activeCityRouteCount = routeStopIds.filter((id) =>
    places.some((p) => p.id === id)
  ).length;

  // Handle map click in location-picking mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const container = map.getContainer();
    container.style.cursor = isPickingLocation ? "crosshair" : "";

    if (!isPickingLocation || !onPickLocation) return;

    setIsTurkeyOverview(false);
    const handleClick = (e: L.LeafletMouseEvent) => {
      onPickLocation(e.latlng.lat, e.latlng.lng);
    };

    map.on("click", handleClick);
    return () => {
      container.style.cursor = "";
      map.off("click", handleClick);
    };
  }, [isPickingLocation, onPickLocation]);

  // Render temporary picked-location pin when adding/editing a place
  useEffect(() => {
    const pickerLayer = pickerLayerRef.current;
    if (!pickerLayer) return;

    pickerLayer.clearLayers();
    if (!pickedCoords) return;

    const html = `
      <div style="position:relative; width:36px; height:36px;">
        <div class="poi-label-pill" style="background:#059669;">${
          t(language, {"tr":"Seçilen Konum","en":"Selected Spot","de":"Ausgewählter Ort","pl":"Wybrane miejsce","ru":"Выбранное место","nl":"Geselecteerde plek","lt":"Pasirinkta vieta"})
        }</div>
        <div class="poi-pin is-active" style="background:#059669; color:#059669;">
          <div class="poi-pin-inner">+</div>
        </div>
      </div>
    `;

    const icon = L.divIcon({
      className: "custom-poi-marker",
      html,
      iconSize: [36, 36],
      iconAnchor: [18, 34],
    });

    L.marker(pickedCoords, { icon, zIndexOffset: 2000 }).addTo(pickerLayer);
  }, [pickedCoords, language]);

  // Render pulsing blue GPS dot for user's live location
  useEffect(() => {
    const userLayer = userLayerRef.current;
    if (!userLayer) return;

    userLayer.clearLayers();
    if (!userLocation) return;

    const icon = L.divIcon({
      className: "custom-poi-marker",
      html: `<div class="user-gps-dot"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });

    const marker = L.marker([userLocation.lat, userLocation.lng], {
      icon,
      zIndexOffset: 1500,
    });
    marker.bindTooltip(t(language, {"tr":"Konumunuz","en":"Your Location","de":"Ihr Standort","pl":"Twoja lokalizacja","ru":"Ваше местоположение","nl":"Jouw locatie","lt":"Jūsų buvimo vieta"}), {
      direction: "top",
      offset: [0, -10],
    });
    marker.addTo(userLayer);
  }, [userLocation, language]);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Top-center picking location helper banner */}
      {isPickingLocation && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-[450] flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xl shadow-emerald-950/25 ring-2 ring-white/40 whitespace-nowrap">
          <Crosshair className="w-4 h-4 animate-pulse" />
          <span>
            {t(language, {"tr":"Haritada mekanın konumuna tıklayın","en":"Click anywhere on the map to set location","de":"Klicken Sie irgendwo auf die Karte, um den Standort festzulegen.","pl":"Kliknij w dowolne miejsce na mapie, aby ustawić lokalizację","ru":"Нажмите в любое место на карте, чтобы задать координаты","nl":"Klik ergens op de kaart om de locatie in te stellen","lt":"Spustelėkite bet kur žemėlapyje, kad nustatytumėte vietą"})}
          </span>
        </div>
      )}

      {/* Top-right floating map controls */}
      <div className="absolute top-[74px] right-4 z-[400] flex flex-col gap-2">
        {onRequestLocation && (
          <button
            type="button"
            onClick={onRequestLocation}
            disabled={isLocating}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-lg transition cursor-pointer ${
              userLocation
                ? "bg-blue-600 text-white shadow-blue-900/20 hover:bg-blue-700"
                : "bg-white text-[#14212E] shadow-slate-900/10 ring-1 ring-slate-900/5 hover:bg-white hover:text-blue-600"
            }`}
          >
            <LocateFixed
              className={`w-3.5 h-3.5 ${isLocating ? "animate-spin" : ""}`}
            />
            <span>
              {isLocating
                ? t(language, {"tr":"Bulunuyor...","en":"Locating...","de":"Standort wird ermittelt...","pl":"Lokalizowanie...","ru":"Определение местоположения...","nl":"Locatie bepalen...","lt":"Nustatoma vieta..."})
                : t(language, {"tr":"Konumum","en":"My Location","de":"Mein Standort","pl":"Moja lokalizacja","ru":"Мое местоположение","nl":"Mijn locatie","lt":"Mano vieta"})}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            setMapStyle((s) => (s === "street" ? "satellite" : "street"))
          }
          className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#14212E] shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5 transition hover:bg-white hover:text-[#D95D39] cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>
            {mapStyle === "street"
              ? t(language, {"tr":"Uydu Görünümü","en":"Satellite View","de":"Satellitenansicht","pl":"Widok satelitarny","ru":"Спутник","nl":"Satellietweergave","lt":"Palydovo rodinys"})
              : t(language, {"tr":"Harita Görünümü","en":"Street Map","de":"Straßenkarte","pl":"Mapa ulic","ru":"Карта улиц","nl":"Straatkaart","lt":"Gatvių žemėlapis"})}
          </span>
        </button>

        <button
          type="button"
          onClick={handleToggleTurkeyOverview}
          className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-lg transition cursor-pointer ${
            isTurkeyOverview
              ? "bg-[#14212E] text-white shadow-slate-900/25"
              : "bg-white text-[#14212E] shadow-slate-900/10 ring-1 ring-slate-900/5 hover:bg-white hover:text-[#D95D39]"
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span>
            {isTurkeyOverview
              ? language === "tr"
                ? `${city.name.tr}’ye Dön`
                : `Back to ${city.name.en}`
              : t(language, {"tr":"81 İl Haritası","en":"All 81 Provinces","de":"Alle 81 Provinzen","pl":"Wszystkie 81 prowincji","ru":"Все 81 провинция","nl":"Alle 81 provincies","lt":"Visos 81 provincijos"})}
          </span>
        </button>

        {!isTurkeyOverview && (
          <button
            type="button"
            onClick={handleRecenter}
            title={
              t(language, {"tr":"Şehir merkezine dön","en":"Recenter on city","de":"Auf Stadt zentrieren","pl":"Wyśrodkuj na miasto","ru":"По центру города","nl":"Centreer op stad","lt":"Centruoti į miestą"})
            }
            className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#14212E] shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5 transition hover:bg-white hover:text-[#D95D39] cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>{t(language, {"tr":"Merkeze Odakla","en":"Center Map","de":"Karte zentrieren","pl":"Wyśrodkuj mapę","ru":"Центрировать карту","nl":"Centreer kaart","lt":"Centruoti žemėlapį"})}</span>
          </button>
        )}

        {!isTurkeyOverview && activeCityRouteCount >= 2 && (
          <button
            type="button"
            onClick={handleFitRoute}
            className="flex items-center gap-2 rounded-xl bg-[#D95D39] px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-[#D95D39]/25 transition hover:bg-[#c24d2b] cursor-pointer"
          >
            <RouteIcon className="w-3.5 h-3.5" />
            <span>
              {t(language, {
                tr: `Rotayı Göster (${activeCityRouteCount})`,
                en: `Fit Route (${activeCityRouteCount})`,
                de: `Route zeigen (${activeCityRouteCount})`,
                pl: `Pokaż trasę (${activeCityRouteCount})`,
                ru: `Показать маршрут (${activeCityRouteCount})`,
                nl: `Toon route (${activeCityRouteCount})`,
                lt: `Rodyti maršrutą (${activeCityRouteCount})`,
              })}
            </span>
          </button>
        )}
      </div>

      {/* Bottom-left subtle map status pill */}
      <div className="pointer-events-none absolute bottom-5 left-4 z-[400] hidden sm:flex items-center gap-2 rounded-full bg-[#14212E]/88 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-white shadow-lg">
        <span className="h-2 w-2 rounded-full bg-[#F4A261]" />
        <span>
          {isTurkeyOverview
            ? t(language, {"tr":"Türkiye 81 İl — Haritadan herhangi bir ile tıklayın","en":"All 81 Turkish Provinces — Click any pin to explore","de":"Alle 81 türkischen Provinzen – Klicken Sie auf einen Pin zum Erkunden","pl":"Wszystkie 81 prowincji Turcji – Kliknij pin, aby odkryć","ru":"Все 81 провинция Турции — Нажмите на метку, чтобы исследовать","nl":"Alle 81 Turkse provincies — Klik op een speld om te verkennen","lt":"Visos 81 Turkijos provincijos – Spustelėkite bet kurį smeigtuką, kad naršytumėte"})
            : `${places.length} ${t(language, {
                tr: `${city.name.tr} noktası haritada`,
                en: `spots in ${city.name.en}`,
                de: `Orte in ${city.name.en}`,
                pl: `miejsc w ${city.name.en}`,
                ru: `мест в ${city.name.en}`,
                nl: `plekken in ${city.name.en}`,
                lt: `vietos (${city.name.en})`,
              })}`}
        </span>
      </div>
    </div>
  );
}
