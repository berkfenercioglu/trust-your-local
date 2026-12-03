import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import { CityHistory } from "@/types/guide";

const DATA_FILE = path.join(process.cwd(), "src", "data", "city-histories.json");

type HistoriesMap = Record<string, CityHistory>;

async function readHistories(): Promise<HistoriesMap> {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as HistoriesMap;
}

export async function GET() {
  try {
    const histories = await readHistories();
    return NextResponse.json(histories);
  } catch (err) {
    console.error("Failed to read city-histories.json:", err);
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

    const histories = await readHistories();
    histories[body.cityId] = {
      ...body.history,
      cityId: body.cityId,
    };

    await fs.writeFile(DATA_FILE, JSON.stringify(histories, null, 2), "utf-8");
    return NextResponse.json({ ok: true, history: histories[body.cityId] });
  } catch (err) {
    console.error("Failed to write city-histories.json:", err);
    return NextResponse.json(
      { error: "Şehir tarihi kaydedilemedi." },
      { status: 500 }
    );
  }
}
