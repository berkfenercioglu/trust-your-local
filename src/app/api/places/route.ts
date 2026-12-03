import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseReadConfigured,
  isSupabaseWriteConfigured,
  supabaseRest,
} from "@/lib/supabase-server";
import { Place } from "@/types/guide";

const PLACES_FILE = path.join(process.cwd(), "src", "data", "places.json");

async function readLocalPlaces(): Promise<Place[]> {
  const raw = await fs.readFile(PLACES_FILE, "utf-8");
  return JSON.parse(raw) as Place[];
}

async function writeLocalPlaces(places: Place[]): Promise<void> {
  await fs.writeFile(PLACES_FILE, JSON.stringify(places, null, 2), "utf-8");
}

export async function GET() {
  try {
    if (isSupabaseReadConfigured()) {
      try {
        const rows = await supabaseRest<{ data: Place }[]>(
          "places?select=data&order=sort_order.asc,created_at.desc"
        );
        if (Array.isArray(rows) && rows.length > 0) {
          return NextResponse.json(rows.map((r) => r.data));
        }
      } catch (err) {
        console.warn("Supabase places read fallback to local JSON:", err);
      }
    }

    const places = await readLocalPlaces();
    return NextResponse.json(places);
  } catch (err) {
    console.error("Failed to read places:", err);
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

    if (isSupabaseWriteConfigured()) {
      const existing = await supabaseRest<{ id: string }[]>(
        `places?select=id&id=eq.${encodeURIComponent(place.id)}`,
        { useWriteKey: true }
      );
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Bu ID ile kayıtlı bir mekan zaten var." },
          { status: 409 }
        );
      }

      await supabaseRest("places", {
        method: "POST",
        useWriteKey: true,
        prefer: "return=minimal",
        body: {
          id: place.id,
          city_id: place.cityId,
          data: place,
          sort_order: -1,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, place }, { status: 201 });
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

    const places = await readLocalPlaces();
    if (places.some((p) => p.id === place.id)) {
      return NextResponse.json(
        { error: "Bu ID ile kayıtlı bir mekan zaten var." },
        { status: 409 }
      );
    }

    places.unshift(place);
    await writeLocalPlaces(places);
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

    if (isSupabaseWriteConfigured()) {
      await supabaseRest("places?on_conflict=id", {
        method: "POST",
        useWriteKey: true,
        prefer: "resolution=merge-duplicates,return=minimal",
        body: {
          id: place.id,
          city_id: place.cityId,
          data: place,
          updated_at: new Date().toISOString(),
        },
      });
      return NextResponse.json({ ok: true, place });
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

    const places = await readLocalPlaces();
    const index = places.findIndex((p) => p.id === place.id);
    if (index === -1) {
      return NextResponse.json(
        { error: "Güncellenecek mekan bulunamadı." },
        { status: 404 }
      );
    }

    places[index] = place;
    await writeLocalPlaces(places);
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

    if (isSupabaseWriteConfigured()) {
      await supabaseRest(`places?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        useWriteKey: true,
        prefer: "return=minimal",
      });
      return NextResponse.json({ ok: true, id });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          error:
            "Canlı veritabanından silmek için SUPABASE_SECRET_KEY ortam değişkeni tanımlanmalıdır.",
        },
        { status: 503 }
      );
    }

    const places = await readLocalPlaces();
    const filtered = places.filter((p) => p.id !== id);
    if (filtered.length === places.length) {
      return NextResponse.json(
        { error: "Mekan bulunamadı." },
        { status: 404 }
      );
    }

    await writeLocalPlaces(filtered);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("Failed to delete place:", err);
    return NextResponse.json(
      { error: "Mekan silinemedi." },
      { status: 500 }
    );
  }
}
