import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseReadConfigured,
  isSupabaseWriteConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { LocalDish } from "@/types/guide";

const DISHES_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "city-dishes.json"
);

type DishesMap = Record<string, LocalDish[]>;

async function readLocalDishes(): Promise<DishesMap> {
  const raw = await fs.readFile(DISHES_FILE, "utf-8");
  return JSON.parse(raw) as DishesMap;
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<
          { city_id: string; dishes: LocalDish[] }[]
        >("city_dishes?select=city_id,dishes");
        if (Array.isArray(rows) && rows.length > 0) {
          const map: DishesMap = {};
          for (const row of rows) {
            map[row.city_id] = row.dishes;
          }
          return NextResponse.json(map);
        }
      } catch (err) {
        console.warn("Supabase dishes read fallback to local JSON:", err);
      }
    }

    const data = await readLocalDishes();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Failed to read city dishes:", err);
    return NextResponse.json(
      { error: "Yöresel yemekler okunamadı." },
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
      dishes?: LocalDish[];
    };

    if (!body.cityId || !Array.isArray(body.dishes)) {
      return NextResponse.json(
        { error: "Geçersiz yemek listesi formatı." },
        { status: 400 }
      );
    }

    const normalized = body.dishes.map((d) => ({
      ...d,
      cityId: body.cityId!,
    }));

    if (isSupabaseWriteConfigured()) {
      await supabaseRest("city_dishes?on_conflict=city_id", {
        method: "POST",
        useWriteKey: true,
        prefer: "resolution=merge-duplicates,return=minimal",
        body: {
          city_id: body.cityId,
          dishes: normalized,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, dishes: normalized });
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

    const all = await readLocalDishes();
    all[body.cityId] = normalized;
    await fs.writeFile(DISHES_FILE, JSON.stringify(all, null, 2), "utf-8");
    return NextResponse.json({ ok: true, dishes: normalized });
  } catch (err) {
    console.error("Failed to write city dishes:", err);
    return NextResponse.json(
      { error: "Yöresel yemekler kaydedilemedi." },
      { status: 500 }
    );
  }
}
