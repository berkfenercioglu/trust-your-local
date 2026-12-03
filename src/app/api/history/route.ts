import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseReadConfigured,
  isSupabaseWriteConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { CityHistory } from "@/types/guide";

const DATA_FILE = path.join(process.cwd(), "src", "data", "city-histories.json");

type HistoriesMap = Record<string, CityHistory>;

async function readLocalHistories(): Promise<HistoriesMap> {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as HistoriesMap;
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<
          { city_id: string; history: CityHistory }[]
        >("city_histories?select=city_id,history");
        if (Array.isArray(rows) && rows.length > 0) {
          const map: HistoriesMap = {};
          for (const row of rows) {
            map[row.city_id] = row.history;
          }
          return NextResponse.json(map);
        }
      } catch (err) {
        console.warn("Supabase histories read fallback to local JSON:", err);
      }
    }

    const histories = await readLocalHistories();
    return NextResponse.json(histories);
  } catch (err) {
    console.error("Failed to read city histories:", err);
    return NextResponse.json(
      { error: "Şehir tarihi verileri okunamadı." },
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
      history?: CityHistory;
    };

    if (
      !body.cityId ||
      !body.history ||
      typeof body.cityId !== "string" ||
      !Array.isArray(body.history.eras)
    ) {
      return NextResponse.json(
        { error: "Geçersiz şehir tarihi formatı." },
        { status: 400 }
      );
    }

    const normalized: CityHistory = {
      ...body.history,
      cityId: body.cityId,
    };

    if (isSupabaseWriteConfigured()) {
      await supabaseRest("city_histories?on_conflict=city_id", {
        method: "POST",
        useWriteKey: true,
        prefer: "resolution=merge-duplicates,return=minimal",
        body: {
          city_id: body.cityId,
          history: normalized,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, history: normalized });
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

    const histories = await readLocalHistories();
    histories[body.cityId] = normalized;
    await fs.writeFile(DATA_FILE, JSON.stringify(histories, null, 2), "utf-8");
    return NextResponse.json({ ok: true, history: normalized });
  } catch (err) {
    console.error("Failed to write city history:", err);
    return NextResponse.json(
      { error: "Şehir tarihi kaydedilemedi." },
      { status: 500 }
    );
  }
}
