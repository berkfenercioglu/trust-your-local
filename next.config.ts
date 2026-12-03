import type { NextConfig } from "next";

const isMobileExport = process.env.CAPACITOR_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isMobileExport ? { output: "export" as const } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
