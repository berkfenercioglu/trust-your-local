import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import { LocalDish } from "@/types/guide";

const DISHES_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "city-dishes.json"
);

type DishesMap = Record<string, LocalDish[]>;

async function readDishes(): Promise<DishesMap> {
  const raw = await fs.readFile(DISHES_FILE, "utf-8");
  return JSON.parse(raw) as DishesMap;
}

export async function GET() {
  try {
    const data = await readDishes();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Failed to read city-dishes.json:", err);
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

    const all = await readDishes();
    all[body.cityId] = body.dishes.map((d) => ({
      ...d,
      cityId: body.cityId!,
    }));

    await fs.writeFile(DISHES_FILE, JSON.stringify(all, null, 2), "utf-8");
    return NextResponse.json({ ok: true, dishes: all[body.cityId] });
  } catch (err) {
    console.error("Failed to write city-dishes.json:", err);
    return NextResponse.json(
      { error: "Yöresel yemekler kaydedilemedi." },
      { status: 500 }
    );
  }
}
