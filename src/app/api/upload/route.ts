import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isSupabaseWriteConfigured,
  supabaseUploadMedia,
} from "@/lib/supabase-server";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "places");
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

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Yüklenecek fotoğraf dosyası bulunamadı." },
        { status: 400 }
      );
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Dosya boyutu en fazla 8 MB olabilir." },
        { status: 400 }
      );
    }

    const rawExt = path.extname(file.name).toLowerCase() || ".jpg";
    const ext = ALLOWED_EXT.has(rawExt) ? rawExt : ".jpg";
    const safeName = `place-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (isSupabaseWriteConfigured()) {
      const publicUrl = await supabaseUploadMedia(
        `places/${safeName}`,
        bytes,
        file.type || contentTypeFromExt(ext)
      );
      return NextResponse.json({ ok: true, url: publicUrl });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          error:
            "Canlı ortamda fotoğraf yüklemek için SUPABASE_SECRET_KEY tanımlanmalıdır.",
        },
        { status: 503 }
      );
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, safeName), bytes);

    return NextResponse.json({
      ok: true,
      url: `/uploads/places/${safeName}`,
    });
  } catch (err) {
    console.error("Photo upload failed:", err);
    return NextResponse.json(
      { error: "Fotoğraf yüklenemedi." },
      { status: 500 }
    );
  }
}
