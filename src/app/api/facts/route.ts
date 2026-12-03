import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/admin-auth";
import { LocalFact } from "@/types/guide";

const FACTS_FILE = path.join(process.cwd(), "src", "data", "city-facts.json");

type FactsMap = Record<string, LocalFact[]>;

async function readFacts(): Promise<FactsMap> {
  const raw = await fs.readFile(FACTS_FILE, "utf-8");
  return JSON.parse(raw) as FactsMap;
}

export async function GET() {
  try {
    const facts = await readFacts();
    return NextResponse.json(facts);
  } catch (err) {
    console.error("Failed to read city-facts.json:", err);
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

    const allFacts = await readFacts();
    allFacts[body.cityId] = body.facts.map((f) => ({
      ...f,
      cityId: body.cityId!,
    }));

    await fs.writeFile(FACTS_FILE, JSON.stringify(allFacts, null, 2), "utf-8");
    return NextResponse.json({ ok: true, facts: allFacts[body.cityId] });
  } catch (err) {
    console.error("Failed to write city-facts.json:", err);
    return NextResponse.json(
      { error: "Bilgiler kaydedilemedi." },
      { status: 500 }
    );
  }
}
