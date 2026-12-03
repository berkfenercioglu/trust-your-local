import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#0F2233",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://trust-your-local.vercel.app"
  ),
  title: "Trust Your Local — Türkiye’nin 81 İli İçin Yerel Şehir Rehberi",
  description:
    "Denizli başta olmak üzere Türkiye'nin tüm 81 ili için interaktif harita, yerel mekanlar, yöresel yemekler, şehir tarihçeleri, ortam bilgileri, ulaşım kartları ve TCMB döviz kalkanı.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Trust Your Local — Türkiye’nin 81 İli İçin Yerel Şehir Rehberi",
    description:
      "81 ilde yerel mekanlar, ne yenir rehberi, kronolojik tarihçe, ortam bilgileri, şehir içi ulaşım kartları ve resmi TCMB döviz kalkanı.",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/images/cities/denizli.jpg",
        width: 1200,
        height: 675,
        alt: "Trust Your Local — Türkiye Şehir Rehberi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust Your Local — Türkiye Şehir Rehberi",
    description:
      "81 ilde yerel mekanlar, ne yenir, şehir tarihçeleri, ortam bilgileri, ulaşım kartları ve TCMB döviz kalkanı.",
    images: ["/images/cities/denizli.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Trust Your Local",
  },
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
