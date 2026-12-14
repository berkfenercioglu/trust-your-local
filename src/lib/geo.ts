import { Place } from "@/types/guide";

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function calculateRouteStats(stops: Place[]) {
  let totalKm = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    totalKm += haversineDistanceKm(
      stops[i].lat,
      stops[i].lng,
      stops[i + 1].lat,
      stops[i + 1].lng
    );
  }

  // Approximate road/path multiplier (1.28x crow-flies)
  const urbanKm = totalKm * 1.28;
  const isDriving = urbanKm > 6;
  // Walking ~4.5 km/h; local driving/minibus ~38 km/h
  const travelMinutes = isDriving
    ? Math.max(8, Math.round((urbanKm / 38) * 60))
    : Math.round((urbanKm / 4.5) * 60);
  const totalVisitMinutes = stops.reduce((sum, s) => sum + s.durationMinutes, 0);

  return {
    distanceKm: urbanKm,
    travelMinutes,
    isDriving,
    totalVisitMinutes,
  };
}

export function getGoogleMapsPlaceUrl(place: Place): string {
  const query = encodeURIComponent(`${place.name.tr}, ${place.neighborhood}`);
  return `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}&query_place_id=${query}`;
}

export function getGoogleMapsDirectionsUrl(place: Place): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
}

export function getAppleMapsDirectionsUrl(place: Place): string {
  const label = encodeURIComponent(place.name.en || place.name.tr);
  return `https://maps.apple.com/?daddr=${place.lat},${place.lng}&q=${label}&dirflg=d`;
}

export function getGoogleMapsMultiStopUrl(stops: Place[]): string {
  if (stops.length === 0) return "https://www.google.com/maps";
  if (stops.length === 1) return getGoogleMapsDirectionsUrl(stops[0]);

  const { isDriving } = calculateRouteStats(stops);
  const origin = `${stops[0].lat},${stops[0].lng}`;
  const destination = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
  const waypoints = stops
    .slice(1, -1)
    .map((s) => `${s.lat},${s.lng}`)
    .join("|");

  const params = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: isDriving ? "driving" : "walking",
  });
  if (waypoints) {
    params.set("waypoints", waypoints);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
