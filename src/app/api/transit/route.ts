import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseReadConfigured,
  isSupabaseWriteConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { CityTransitCard } from "@/types/guide";

const TRANSIT_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "city-transit.json"
);

type TransitMap = Record<string, CityTransitCard>;

async function readLocalTransit(): Promise<TransitMap> {
  const raw = await fs.readFile(TRANSIT_FILE, "utf-8");
  return JSON.parse(raw) as TransitMap;
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<
          { city_id: string; transit: CityTransitCard }[]
        >("city_transit?select=city_id,transit");
        if (Array.isArray(rows) && rows.length > 0) {
          const map: TransitMap = {};
          for (const row of rows) {
            map[row.city_id] = row.transit;
          }
          return NextResponse.json(map);
        }
      } catch (err) {
        console.warn("Supabase transit read fallback to local JSON:", err);
      }
    }

    const data = await readLocalTransit();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Failed to read city transit:", err);
    return NextResponse.json(
      { error: "Ulaşım kartı verileri okunamadı." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = (await request.json()) as {
      cityId?: string;
      transit?: CityTransitCard;
    };

    if (!body.cityId || !body.transit || !body.transit.cardName) {
      return NextResponse.json(
        { error: "Geçersiz ulaşım kartı formatı." },
        { status: 400 }
      );
    }

    const normalized: CityTransitCard = {
      ...body.transit,
      cityId: body.cityId,
    };

    if (isSupabaseWriteConfigured()) {
      await supabaseRest("city_transit?on_conflict=city_id", {
        method: "POST",
        useWriteKey: true,
        prefer: "resolution=merge-duplicates,return=minimal",
        body: {
          city_id: body.cityId,
          transit: normalized,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, transit: normalized });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          error:
            "Canlı veritabanına yazmak için SUPABASE_SECRET_KEY ortam değişkeni tanımlanmalıdır.",
        },
        { status: 503 }
      );
    }

    const all = await readLocalTransit();
    all[body.cityId] = normalized;
    await fs.writeFile(TRANSIT_FILE, JSON.stringify(all, null, 2), "utf-8");
    return NextResponse.json({ ok: true, transit: normalized });
  } catch (err) {
    console.error("Failed to write city transit:", err);
    return NextResponse.json(
      { error: "Ulaşım kartı kaydedilemedi." },
      { status: 500 }
    );
  }
}
