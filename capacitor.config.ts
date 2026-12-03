import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.trustyourlocal.app",
  appName: "Trust Your Local",
  webDir: "out",
  ios: {
    contentInset: "always",
    backgroundColor: "#FAF8F5",
  },
  android: {
    backgroundColor: "#FAF8F5",
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1400,
      launchAutoHide: true,
      backgroundColor: "#0F2233",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#FFFFFF",
    },
  },
};

export default config;
