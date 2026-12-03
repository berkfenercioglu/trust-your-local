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
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: "#FAF8F5",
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
