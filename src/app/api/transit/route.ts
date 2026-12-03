import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import { CityTransitCard } from "@/types/guide";

const TRANSIT_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "city-transit.json"
);

type TransitMap = Record<string, CityTransitCard>;

async function readTransit(): Promise<TransitMap> {
  const raw = await fs.readFile(TRANSIT_FILE, "utf-8");
  return JSON.parse(raw) as TransitMap;
}

export async function GET() {
  try {
    const data = await readTransit();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Failed to read city-transit.json:", err);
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

    const all = await readTransit();
    all[body.cityId] = {
      ...body.transit,
      cityId: body.cityId,
    };

    await fs.writeFile(TRANSIT_FILE, JSON.stringify(all, null, 2), "utf-8");
    return NextResponse.json({ ok: true, transit: all[body.cityId] });
  } catch (err) {
    console.error("Failed to write city-transit.json:", err);
    return NextResponse.json(
      { error: "Ulaşım kartı kaydedilemedi." },
      { status: 500 }
    );
  }
}
