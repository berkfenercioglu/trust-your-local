"use client";

import { Capacitor } from "@capacitor/core";
import {
  AdMob,
  BannerAdPluginEvents,
  BannerAdPosition,
  BannerAdSize,
  MaxAdContentRating,
} from "@capacitor-community/admob";

export const ADS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_ADS === "1";

const ADMOB_BANNER_IDS = {
  android:
    process.env.NEXT_PUBLIC_ADMOB_ANDROID_BANNER_ID ||
    "ca-app-pub-3776226872178577/2752713775",
  ios:
    process.env.NEXT_PUBLIC_ADMOB_IOS_BANNER_ID ||
    "ca-app-pub-3776226872178577/3407767002",
};

const IS_TEST_MODE = process.env.NEXT_PUBLIC_ADMOB_TEST_MODE === "1";

let initialized = false;
let currentBannerActive = false;
let currentBannerNpa: boolean | null = null;
let listenersBound = false;

function setBannerHeightCssVar(heightPx: number) {
  if (typeof document === "undefined") return;
  const clamped = Math.max(0, Math.round(heightPx));
  document.documentElement.style.setProperty(
    "--admob-banner-height",
    `${clamped}px`
  );
}

let attRequested = false;

/**
 * Prompt iOS App Tracking Transparency (ATT) right after launch (when active),
 * before any ad SDK initialization or tracking data collection.
 */
export async function requestIosTrackingIfNeeded(): Promise<void> {
  if (!ADS_ENABLED) return;
  if (typeof window === "undefined" || attRequested) return;
  try {
    if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== "ios") {
      return;
    }
    attRequested = true;
    const status = await AdMob.trackingAuthorizationStatus();
    if (status.status === "notDetermined") {
      await AdMob.requestTrackingAuthorization();
    }
  } catch {
    // Ignore on unsupported platforms
  }
}

export async function syncMobileBannerAd(options: {
  allowPersonalizedAds: boolean;
}): Promise<void> {
  if (!ADS_ENABLED) {
    setBannerHeightCssVar(0);
    return;
  }
  if (typeof window === "undefined") return;

  let platform = "web";
  try {
    if (!Capacitor.isNativePlatform()) return;
    platform = Capacitor.getPlatform();
  } catch {
    return;
  }

  const adId =
    platform === "ios"
      ? ADMOB_BANNER_IDS.ios
      : platform === "android"
        ? ADMOB_BANNER_IDS.android
        : null;

  if (!adId) return;

  try {
    // On iOS 14+, request App Tracking Transparency permission before initializing personalized ads
    let npa = !options.allowPersonalizedAds;
    if (platform === "ios") {
      try {
        const status = await AdMob.trackingAuthorizationStatus();
        if (status.status === "notDetermined" && options.allowPersonalizedAds) {
          await AdMob.requestTrackingAuthorization();
          const updated = await AdMob.trackingAuthorizationStatus();
          if (updated.status !== "authorized") {
            npa = true;
          }
        } else if (status.status !== "authorized") {
          npa = true;
        }
      } catch {
        npa = true;
      }
    }

    if (!initialized) {
      await AdMob.initialize({
        initializeForTesting: IS_TEST_MODE,
        maxAdContentRating: MaxAdContentRating.General,
      });
      initialized = true;
    }

    if (!listenersBound) {
      listenersBound = true;
      AdMob.addListener(BannerAdPluginEvents.SizeChanged, (size) => {
        const h = size?.height ?? 0;
        setBannerHeightCssVar(h > 0 ? h + 8 : 0);
      });
      AdMob.addListener(BannerAdPluginEvents.FailedToLoad, () => {
        setBannerHeightCssVar(0);
      });
    }

    // Avoid recreating the banner if consent mode did not change
    if (currentBannerActive && currentBannerNpa === npa) {
      return;
    }

    if (currentBannerActive) {
      await AdMob.removeBanner().catch(() => {});
      currentBannerActive = false;
    }

    await AdMob.showBanner({
      adId,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: IS_TEST_MODE,
      npa,
    });

    currentBannerActive = true;
    currentBannerNpa = npa;
    // Reserve typical adaptive banner height until SizeChanged confirms exact pixels
    setBannerHeightCssVar(68);
  } catch (err) {
    console.warn("AdMob banner initialization skipped:", err);
    setBannerHeightCssVar(0);
  }
}

export async function hideMobileBannerAd(): Promise<void> {
  if (!currentBannerActive) return;
  try {
    await AdMob.hideBanner();
    setBannerHeightCssVar(0);
  } catch {
    // Ignore
  }
}

export async function resumeMobileBannerAd(): Promise<void> {
  if (!currentBannerActive) return;
  try {
    await AdMob.resumeBanner();
    setBannerHeightCssVar(56);
  } catch {
    // Ignore
  }
}
