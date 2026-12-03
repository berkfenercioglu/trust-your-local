import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseWriteConfigured,
  supabaseRest,
  supabaseUploadMedia,
} from "@/lib/supabase-server";
import { City } from "@/types/guide";

const CITIES_FILE = path.join(
  process.cwd(),
  "src",
  "data",
  "turkey-81-cities.json"
);
const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "cities");
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function contentTypeFromExt(ext: string): string {
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const cityId = formData.get("cityId");

    if (!(file instanceof File) || typeof cityId !== "string" || !cityId) {
      return NextResponse.json(
        { error: "Şehir ID veya görsel dosyası eksik." },
        { status: 400 }
      );
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Dosya boyutu en fazla 8 MB olabilir." },
        { status: 400 }
      );
    }

    const safeCityId = cityId.replace(/[^a-z0-9-]/gi, "");
    const rawExt = path.extname(file.name).toLowerCase() || ".jpg";
    const ext = ALLOWED_EXT.has(rawExt) ? rawExt : ".jpg";
    const fileName = `${safeCityId}-${Date.now()}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (isSupabaseWriteConfigured()) {
      const heroImage = await supabaseUploadMedia(
        `cities/${fileName}`,
        bytes,
        file.type || contentTypeFromExt(ext)
      );

      await supabaseRest(`cities?id=eq.${encodeURIComponent(safeCityId)}`, {
        method: "PATCH",
        useWriteKey: true,
        prefer: "return=minimal",
        body: {
          hero_image: heroImage,
          updated_at: new Date().toISOString(),
        },
      });

      return NextResponse.json({ ok: true, cityId: safeCityId, heroImage });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          error:
            "Canlı ortamda kapak yüklemek için SUPABASE_SECRET_KEY tanımlanmalıdır.",
        },
        { status: 503 }
      );
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);

    const heroImage = `/images/cities/${fileName}`;
    const raw = await fs.readFile(CITIES_FILE, "utf-8");
    const cities = JSON.parse(raw) as City[];
    const idx = cities.findIndex((c) => c.id === safeCityId);
    if (idx === -1) {
      return NextResponse.json({ error: "Şehir bulunamadı." }, { status: 404 });
    }

    cities[idx].heroImage = heroImage;
    await fs.writeFile(CITIES_FILE, JSON.stringify(cities, null, 2), "utf-8");

    return NextResponse.json({ ok: true, cityId: safeCityId, heroImage });
  } catch (err) {
    console.error("Failed to upload city cover:", err);
    return NextResponse.json(
      { error: "Şehir görseli yüklenemedi." },
      { status: 500 }
    );
  }
}
