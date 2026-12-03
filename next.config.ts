import type { NextConfig } from "next";

const isMobileExport = process.env.CAPACITOR_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isMobileExport
    ? { output: "export" as const, trailingSlash: true }
    : {
        async headers() {
          return [
            {
              source:
                "/api/(cities|places|dishes|history|facts|transit|currency)",
              headers: [
                { key: "Access-Control-Allow-Origin", value: "*" },
                { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
                { key: "Access-Control-Allow-Headers", value: "Content-Type" },
              ],
            },
          ];
        },
      }),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
