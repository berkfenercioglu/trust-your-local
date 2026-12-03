import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseReadConfigured,
  isSupabaseWriteConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { LocalFact } from "@/types/guide";

const FACTS_FILE = path.join(process.cwd(), "src", "data", "city-facts.json");

type FactsMap = Record<string, LocalFact[]>;

async function readLocalFacts(): Promise<FactsMap> {
  const raw = await fs.readFile(FACTS_FILE, "utf-8");
  return JSON.parse(raw) as FactsMap;
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<
          { city_id: string; facts: LocalFact[] }[]
        >("city_facts?select=city_id,facts");
        if (Array.isArray(rows) && rows.length > 0) {
          const map: FactsMap = {};
          for (const row of rows) {
            map[row.city_id] = row.facts;
          }
          return NextResponse.json(map);
        }
      } catch (err) {
        console.warn("Supabase facts read fallback to local JSON:", err);
      }
    }

    const facts = await readLocalFacts();
    return NextResponse.json(facts);
  } catch (err) {
    console.error("Failed to read city facts:", err);
    return NextResponse.json(
      { error: "Ortam bilgileri okunamadı." },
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
      facts?: LocalFact[];
    };

    if (!body.cityId || !Array.isArray(body.facts)) {
      return NextResponse.json(
        { error: "Geçersiz bilgi formatı." },
        { status: 400 }
      );
    }

    const normalized = body.facts.map((f) => ({
      ...f,
      cityId: body.cityId!,
    }));

    if (isSupabaseWriteConfigured()) {
      await supabaseRest("city_facts?on_conflict=city_id", {
        method: "POST",
        useWriteKey: true,
        prefer: "resolution=merge-duplicates,return=minimal",
        body: {
          city_id: body.cityId,
          facts: normalized,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, facts: normalized });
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

    const allFacts = await readLocalFacts();
    allFacts[body.cityId] = normalized;
    await fs.writeFile(FACTS_FILE, JSON.stringify(allFacts, null, 2), "utf-8");
    return NextResponse.json({ ok: true, facts: normalized });
  } catch (err) {
    console.error("Failed to write city facts:", err);
    return NextResponse.json(
      { error: "Bilgiler kaydedilemedi." },
      { status: 500 }
    );
  }
}
