import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import type { TcmbCurrencyRate, TcmbPayload } from "@/types/guide";

export type { TcmbCurrencyRate, TcmbPayload };

export const dynamic = "force-dynamic";

const TCMB_URL = "https://www.tcmb.gov.tr/kurlar/today.xml";
const CACHE_FILE = path.join(process.cwd(), "src", "data", "tcmb-cache.json");
const CACHE_TTL_MS = 30 * 60 * 1000; // Refresh every 30 minutes so 15:30 TR TCMB updates appear immediately

const SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CHF: "Fr",
  CAD: "C$",
  AUD: "A$",
  SAR: "﷼",
  AED: "د.إ",
  RUB: "₽",
  JPY: "¥",
  CNY: "¥",
  SEK: "kr",
  NOK: "kr",
  DKK: "kr",
  KWD: "KD",
};

const FEATURED_ORDER = [
  "EUR",
  "USD",
  "GBP",
  "CHF",
  "SAR",
  "AED",
  "RUB",
  "CAD",
  "AUD",
  "JPY",
  "CNY",
  "SEK",
  "NOK",
  "DKK",
  "KWD",
];

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? match[1].trim() : "";
}

function parseNumber(val: string): number {
  const n = Number.parseFloat(val.replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function parseTcmbXml(xml: string): TcmbPayload {
  const dateMatch = xml.match(/Tarih="([^"]+)"/);
  const bulletinMatch = xml.match(/Bulten_No="([^"]+)"/);
  const date = dateMatch ? dateMatch[1] : new Date().toISOString().slice(0, 10);
  const bulletinNo = bulletinMatch ? bulletinMatch[1] : "";

  const currencyBlocks = xml.match(/<Currency\b[\s\S]*?<\/Currency>/g) ?? [];
  const parsed: TcmbCurrencyRate[] = [];

  for (const block of currencyBlocks) {
    const codeMatch = block.match(/Kod="([^"]+)"/);
    const code = codeMatch ? codeMatch[1].trim() : "";
    if (!code || !FEATURED_ORDER.includes(code)) continue;

    const unit = Math.max(1, parseNumber(extractTag(block, "Unit")) || 1);
    const nameTr = extractTag(block, "Isim") || code;
    const nameEn = extractTag(block, "CurrencyName") || code;
    const forexBuying = parseNumber(extractTag(block, "ForexBuying")) / unit;
    const forexSelling = parseNumber(extractTag(block, "ForexSelling")) / unit;
    const rawBanknoteBuy = parseNumber(extractTag(block, "BanknoteBuying")) / unit;
    const rawBanknoteSell = parseNumber(extractTag(block, "BanknoteSelling")) / unit;

    const banknoteBuying = rawBanknoteBuy > 0 ? rawBanknoteBuy : forexBuying;
    const banknoteSelling = rawBanknoteSell > 0 ? rawBanknoteSell : forexSelling;

    if (forexBuying > 0 || forexSelling > 0) {
      parsed.push({
        code,
        symbol: SYMBOLS[code] ?? code,
        nameTr,
        nameEn,
        unit: 1,
        forexBuying: forexBuying || forexSelling,
        forexSelling: forexSelling || forexBuying,
        banknoteBuying: banknoteBuying || forexBuying,
        banknoteSelling: banknoteSelling || forexSelling,
      });
    }
  }

  parsed.sort(
    (a, b) => FEATURED_ORDER.indexOf(a.code) - FEATURED_ORDER.indexOf(b.code)
  );

  return {
    source: "TCMB",
    date,
    bulletinNo,
    fetchedAt: new Date().toISOString(),
    isLive: true,
    rates: parsed,
  };
}

let memoryCache: TcmbPayload | null = null;

async function readCache(): Promise<TcmbPayload | null> {
  if (memoryCache) return memoryCache;
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf-8");
    memoryCache = JSON.parse(raw) as TcmbPayload;
    return memoryCache;
  } catch {
    return null;
  }
}

async function writeCache(payload: TcmbPayload): Promise<void> {
  memoryCache = payload;
  try {
    await fs.writeFile(CACHE_FILE, JSON.stringify(payload, null, 2), "utf-8");
  } catch {
    // Ignore read-only filesystem on serverless hosts (e.g. Vercel)
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "1";

  const cached = await readCache();
  const cacheFresh =
    cached &&
    !forceRefresh &&
    Date.now() - new Date(cached.fetchedAt).getTime() < CACHE_TTL_MS;

  if (cacheFresh && cached) {
    return NextResponse.json(cached, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  }

  try {
    const res = await fetch(TCMB_URL, {
      headers: {
        "User-Agent": "TrustYourLocal/1.0 (Official TCMB Currency Reader)",
        Accept: "application/xml,text/xml",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) {
      throw new Error(`TCMB HTTP ${res.status}`);
    }

    const xml = await res.text();
    const payload = parseTcmbXml(xml);

    if (payload.rates.length === 0) {
      throw new Error("TCMB XML returned no rates");
    }

    await writeCache(payload);
    return NextResponse.json(payload, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch {
    if (cached) {
      return NextResponse.json(
        {
          ...cached,
          isLive: false,
        },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    return NextResponse.json(
      { error: "TCMB döviz kurları şu anda alınamadı." },
      { status: 503 }
    );
  }
}
