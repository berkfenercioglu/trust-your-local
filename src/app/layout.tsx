import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0b1326",
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://trustyourlocal.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Trust Your Local: Travel Guide — Maps, Local Food, Tips & FX",
    template: "%s | Trust Your Local",
  },
  description:
    "Explore Turkey's 81 provinces like a local in 7 languages (EN, TR, DE, PL, RU, NL, LT): interactive maps, hidden gems, regional food, transit cards, and live Central Bank FX rates.",
  keywords: [
    "Türkiye şehir rehberi",
    "Turkey travel guide",
    "Türkei Reiseführer",
    "przewodnik po Turcji",
    "путеводитель по Турции",
    "Turkije reisgids",
    "Turkijos kelionių gidas",
    "Denizli gezi rehberi",
    "Pamukkale",
    "İstanbul gezi rehberi",
    "Antalya travel guide",
    "Kapadokya",
    "yöresel yemekler",
    "ulaşım kartları",
    "TCMB döviz kurları",
    "Trust Your Local",
  ],
  authors: [{ name: "Trust Your Local" }],
  creator: "Trust Your Local",
  publisher: "Trust Your Local",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-192.png",
    apple: "/icon-192.png",
  },
  openGraph: {
    title: "Trust Your Local: Travel Guide — Maps, Local Food, Tips & FX",
    description:
      "Discover local gems, authentic regional food, city timelines, transit cards, and live Central Bank FX rates across 81 provinces in 7 languages.",
    url: SITE_URL,
    siteName: "Trust Your Local",
    type: "website",
    locale: "en_US",
    alternateLocale: ["tr_TR", "de_DE", "pl_PL", "ru_RU", "nl_NL", "lt_LT"],
    images: [
      {
        url: "/images/cities/denizli.jpg",
        width: 1200,
        height: 675,
        alt: "Trust Your Local: Travel Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust Your Local: Travel Guide — Maps, Local Food, Tips & FX",
    description:
      "Explore like a local in 7 languages: interactive maps, curated spots, regional dishes, transit cards, and live FX scam shield.",
    images: ["/images/cities/denizli.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Trust Your Local",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Trust Your Local",
      url: SITE_URL,
      inLanguage: ["tr", "en", "de", "pl", "ru", "nl", "lt"],
      description:
        "Independent local city guide covering all 81 provinces of Turkey with interactive maps, curated landmarks, regional food, transit cards, and live Central Bank FX rates.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/?city={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "Trust Your Local",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      email: "info@trustyourlocal.app",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Instrument+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {process.env.NEXT_PUBLIC_IS_NATIVE_BUILD !== "1" && (
          <>
            {process.env.NEXT_PUBLIC_ENABLE_ADS === "1" && (
              <script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3776226872178577"
                crossOrigin="anonymous"
              />
            )}
            {process.env.NEXT_PUBLIC_ENABLE_AFFILIATES === "1" && (
              <script
                data-noptimize="1"
                data-cfasync="false"
                data-wpfc-render="false"
                data-no-defer="1"
                data-cmp-ab="2"
                dangerouslySetInnerHTML={{
                  __html: `(function(){var s=document.createElement("script");s.async=1;s.setAttribute("data-cmp-ab","2");s.src="https://emrldco.com/NjEzMTYw.js?t=613160";document.head.appendChild(s);})();`,
                }}
              />
            )}
          </>
        )}
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
