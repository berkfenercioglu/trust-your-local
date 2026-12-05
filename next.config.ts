import type { NextConfig } from "next";

const isMobileExport = process.env.CAPACITOR_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isMobileExport
    ? { output: "export" as const, trailingSlash: true }
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value:
                    "camera=(), microphone=(), payment=(), geolocation=(self)",
                },
              ],
            },
            {
              source:
                "/api/(cities|places|dishes|history|facts|transit)",
              headers: [
                { key: "Access-Control-Allow-Origin", value: "*" },
                { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
                { key: "Access-Control-Allow-Headers", value: "Content-Type" },
                {
                  key: "Cache-Control",
                  value: "public, s-maxage=60, stale-while-revalidate=300",
                },
              ],
            },
            {
              source: "/api/currency",
              headers: [
                { key: "Access-Control-Allow-Origin", value: "*" },
                { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
                { key: "Access-Control-Allow-Headers", value: "Content-Type" },
              ],
            },
            {
              source: "/images/cities/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=86400, stale-while-revalidate=604800",
                },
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
