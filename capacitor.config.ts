import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.trustyourlocal.app",
  appName: "Trust Your Local",
  webDir: "out",
  ios: {
    contentInset: "always",
    backgroundColor: "#0F2233",
  },
  android: {
    backgroundColor: "#0F2233",
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: true,
      backgroundColor: "#0F2233",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#0F2233",
    },
  },
};

export default config;
