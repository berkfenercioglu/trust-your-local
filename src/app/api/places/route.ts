import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import { Place } from "@/types/guide";

const PLACES_FILE = path.join(process.cwd(), "src", "data", "places.json");

async function readPlaces(): Promise<Place[]> {
  const raw = await fs.readFile(PLACES_FILE, "utf-8");
  return JSON.parse(raw) as Place[];
}

async function writePlaces(places: Place[]): Promise<void> {
  await fs.writeFile(PLACES_FILE, JSON.stringify(places, null, 2), "utf-8");
}

export async function GET() {
  try {
    const places = await readPlaces();
    return NextResponse.json(places);
  } catch (err) {
    console.error("Failed to read places.json:", err);
    return NextResponse.json(
      { error: "Mekan listesi okunamadı." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = (await request.json()) as { place?: Place };
    const place = body.place;

    if (
      !place ||
      !place.id ||
      !place.cityId ||
      !place.name?.tr ||
      typeof place.lat !== "number" ||
      typeof place.lng !== "number"
    ) {
      return NextResponse.json(
        { error: "Eksik veya geçersiz mekan bilgisi." },
        { status: 400 }
      );
    }

    const places = await readPlaces();
    const exists = places.some((p) => p.id === place.id);
    if (exists) {
      return NextResponse.json(
        { error: "Bu ID ile kayıtlı bir mekan zaten var." },
        { status: 409 }
      );
    }

    places.unshift(place);
    await writePlaces(places);

    return NextResponse.json({ ok: true, place }, { status: 201 });
  } catch (err) {
    console.error("Failed to create place:", err);
    return NextResponse.json(
      { error: "Mekan kaydedilemedi." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const body = (await request.json()) as { place?: Place };
    const place = body.place;

    if (
      !place ||
      !place.id ||
      !place.cityId ||
      !place.name?.tr ||
      typeof place.lat !== "number" ||
      typeof place.lng !== "number"
    ) {
      return NextResponse.json(
        { error: "Eksik veya geçersiz mekan bilgisi." },
        { status: 400 }
      );
    }

    const places = await readPlaces();
    const index = places.findIndex((p) => p.id === place.id);
    if (index === -1) {
      return NextResponse.json(
        { error: "Güncellenecek mekan bulunamadı." },
        { status: 404 }
      );
    }

    places[index] = place;
    await writePlaces(places);

    return NextResponse.json({ ok: true, place });
  } catch (err) {
    console.error("Failed to update place:", err);
    return NextResponse.json(
      { error: "Mekan güncellenemedi." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Silinecek mekan ID'si belirtilmedi." },
        { status: 400 }
      );
    }

    const places = await readPlaces();
    const filtered = places.filter((p) => p.id !== id);
    if (filtered.length === places.length) {
      return NextResponse.json(
        { error: "Mekan bulunamadı." },
        { status: 404 }
      );
    }

    await writePlaces(filtered);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("Failed to delete place:", err);
    return NextResponse.json(
      { error: "Mekan silinemedi." },
      { status: 500 }
    );
  }
}
