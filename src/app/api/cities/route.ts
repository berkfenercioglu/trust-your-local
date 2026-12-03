import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import {
  isSupabaseReadConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { City } from "@/types/guide";

const CITIES_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "turkey-81-cities.json"
);

interface CityRow {
  id: string;
  plate_code: string;
  name: City["name"];
  region_id: City["regionId"];
  region: City["region"];
  tagline: City["tagline"];
  hero_image: string | null;
  center: [number, number];
  default_zoom: number;
  best_time: City["bestTime"];
  transport_tip: City["transportTip"];
  accent_color: string;
}

async function readLocalCities(): Promise<City[]> {
  const raw = await fs.readFile(CITIES_FILE, "utf-8");
  return JSON.parse(raw) as City[];
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<CityRow[]>(
          "cities?select=*&order=plate_code.asc"
        );
        if (Array.isArray(rows) && rows.length > 0) {
          const cities: City[] = rows.map((r) => ({
            id: r.id,
            plateCode: r.plate_code,
            name: r.name,
            regionId: r.region_id,
            region: r.region,
            tagline: r.tagline,
            heroImage: r.hero_image ?? undefined,
            center: r.center,
            defaultZoom: r.default_zoom,
            bestTime: r.best_time,
            transportTip: r.transport_tip,
            accentColor: r.accent_color,
          }));
          return NextResponse.json(cities);
        }
      } catch (err) {
        console.warn("Supabase cities read fallback to local JSON:", err);
      }
    }

    const cities = await readLocalCities();
    return NextResponse.json(cities);
  } catch (err) {
    console.error("Failed to read cities:", err);
    return NextResponse.json(
      { error: "Şehir listesi okunamadı." },
      { status: 500 }
    );
  }
}
