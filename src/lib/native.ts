import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { Share } from "@capacitor/share";

export function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function getApiUrl(path: string): string | null {
  const configuredBase = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
  if (configuredBase) {
    return `${configuredBase}${path}`;
  }
  if (isNativePlatform() || process.env.NEXT_PUBLIC_IS_NATIVE_BUILD === "1") {
    // Offline bundled native app without remote API configured yet
    return null;
  }
  return path;
}

export async function hapticTap(
  style: "light" | "medium" = "light"
): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await Haptics.impact({
      style: style === "medium" ? ImpactStyle.Medium : ImpactStyle.Light,
    });
  } catch {
    // Ignore unsupported devices
  }
}

export async function requestUserLocation(): Promise<{
  lat: number;
  lng: number;
}> {
  if (isNativePlatform()) {
    const perms = await Geolocation.checkPermissions();
    if (perms.location !== "granted") {
      const requested = await Geolocation.requestPermissions();
      if (requested.location !== "granted") {
        throw new Error("LOCATION_DENIED");
      }
    }
    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
    });
    return { lat: pos.coords.latitude, lng: pos.coords.longitude };
  }

  if (typeof navigator === "undefined" || !navigator.geolocation) {
    throw new Error("LOCATION_UNSUPPORTED");
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => reject(new Error("LOCATION_DENIED")),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

export async function nativeShare(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<"shared" | "copied" | "failed"> {
  if (isNativePlatform()) {
    try {
      await Share.share({
        title: options.title,
        text: options.text,
        url: options.url,
        dialogTitle: options.title,
      });
      return "shared";
    } catch {
      return "failed";
    }
  }

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: options.title,
        text: options.text,
        url: options.url,
      });
      return "shared";
    } catch {
      // Fall through to clipboard if dismissed or unavailable
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      const full = options.url
        ? `${options.text}\n${options.url}`
        : options.text;
      await navigator.clipboard.writeText(full);
      return "copied";
    } catch {
      return "failed";
    }
  }

  return "failed";
}

export function formatDistanceLabel(km: number): string {
  if (km < 1) {
    return `${Math.max(50, Math.round(km * 1000))} m`;
  }
  if (km < 10) {
    return `${km.toFixed(1)} km`;
  }
  return `${Math.round(km)} km`;
}
