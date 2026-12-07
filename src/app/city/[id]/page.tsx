import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES, PLACES } from "@/data/cities";
import CityExplorer from "@/components/CityExplorer";

export const dynamic = "force-static";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://trustyourlocal.app";

export function generateStaticParams() {
  return CITIES.map((city) => ({ id: city.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const city = CITIES.find((c) => c.id === id);
  if (!city) return {};

  const cityPlaces = PLACES.filter((p) => p.cityId === city.id);
  const count = cityPlaces.length;
  const title = `${city.name.tr} Gezi Rehberi & ${city.name.en} Travel Guide (${count} Mekan)`;
  const description = `${city.tagline.tr} ${city.tagline.en} — ${count} yerel mekan, ne yenir, ulaşım kartı ve interaktif harita.`;
  const canonicalUrl = `${SITE_URL}/city/${city.id}`;
  const ogImage = city.heroImage?.startsWith("/")
    ? `${SITE_URL}${city.heroImage}`
    : `${SITE_URL}/images/cities/denizli.jpg`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `${city.name.tr} — Trust Your Local`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const city = CITIES.find((c) => c.id === id);
  if (!city) notFound();

  const cityPlaces = PLACES.filter((p) => p.cityId === city.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${city.name.tr} (${city.name.en})`,
    description: `${city.tagline.tr} ${city.tagline.en}`,
    url: `${SITE_URL}/city/${city.id}`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.center[0],
      longitude: city.center[1],
    },
    touristType: ["Cultural", "Sightseeing", "Food & Gastronomy", "Nature"],
    includesAttraction: cityPlaces.slice(0, 12).map((p) => ({
      "@type": "TouristAttraction",
      name: p.name.en,
      description: p.shortDesc.en,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CityExplorer initialCityId={city.id} />
    </>
  );
}
