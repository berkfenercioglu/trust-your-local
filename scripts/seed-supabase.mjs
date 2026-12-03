#!/usr/bin/env node
/**
 * Seeds all Trust Your Local data (81 cities, places, dishes, histories, facts, transit)
 * from src/data/*.json into Supabase Postgres using the REST API.
 *
 * Usage:
 *   1. Add SUPABASE_SECRET_KEY=sb_secret_... (or SUPABASE_SERVICE_ROLE_KEY=...) to .env.local
 *   2. Run: npm run seed:supabase
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");

// Minimal .env.local parser (zero dependencies)
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key] && val) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT, ".env.local"));

const SUPABASE_URL = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  ""
).replace(/\/+$/, "");

const SECRET_KEY =
  process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

if (!SUPABASE_URL || !SECRET_KEY) {
  console.error(
    "\n❌ Eksik ortam degiskeni!\n" +
      "   .env.local dosyasina Supabase Dashboard -> Project Settings -> API Keys kismindan\n" +
      "   SUPABASE_SECRET_KEY=sb_secret_... degerini ekleyip tekrar calistirin.\n"
  );
  process.exit(1);
}

async function upsert(table, onConflict, rows, chunkSize = 50) {
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${table}?on_conflict=${encodeURIComponent(onConflict)}`,
      {
        method: "POST",
        headers: {
          apikey: SECRET_KEY,
          Authorization: `Bearer ${SECRET_KEY}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify(chunk),
      }
    );
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`${table} upsert hatasi (${res.status}): ${text}`);
    }
  }
}

function readJson(fileName) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, fileName), "utf8"));
}

async function main() {
  console.log(`🚀 Supabase'e aktariliyor: ${SUPABASE_URL}`);
  const now = new Date().toISOString();

  // 1. Cities (81 provinces)
  const cities = readJson("turkey-81-cities.json");
  const cityRows = cities.map((c) => ({
    id: c.id,
    plate_code: c.plateCode,
    name: c.name,
    region_id: c.regionId,
    region: c.region,
    tagline: c.tagline,
    hero_image: c.heroImage ?? null,
    center: c.center,
    default_zoom: c.defaultZoom,
    best_time: c.bestTime,
    transport_tip: c.transportTip,
    accent_color: c.accentColor,
    updated_at: now,
  }));
  await upsert("cities", "id", cityRows, 81);
  console.log(`  ✓ cities: ${cityRows.length} il aktarildi`);

  // 2. Places
  const places = readJson("places.json");
  const placeRows = places.map((p, idx) => ({
    id: p.id,
    city_id: p.cityId,
    data: p,
    sort_order: idx,
    updated_at: now,
  }));
  await upsert("places", "id", placeRows, 50);
  console.log(`  ✓ places: ${placeRows.length} mekan aktarildi`);

  // 3. Dishes
  const dishesMap = readJson("city-dishes.json");
  const dishRows = Object.entries(dishesMap).map(([city_id, dishes]) => ({
    city_id,
    dishes,
    updated_at: now,
  }));
  await upsert("city_dishes", "city_id", dishRows, 40);
  console.log(`  ✓ city_dishes: ${dishRows.length} ilin yemekleri aktarildi`);

  // 4. Histories
  const historiesMap = readJson("city-histories.json");
  const historyRows = Object.entries(historiesMap).map(([city_id, history]) => ({
    city_id,
    history,
    updated_at: now,
  }));
  await upsert("city_histories", "city_id", historyRows, 40);
  console.log(
    `  ✓ city_histories: ${historyRows.length} ilin tarihcesi aktarildi`
  );

  // 5. Facts
  const factsMap = readJson("city-facts.json");
  const factRows = Object.entries(factsMap).map(([city_id, facts]) => ({
    city_id,
    facts,
    updated_at: now,
  }));
  await upsert("city_facts", "city_id", factRows, 40);
  console.log(
    `  ✓ city_facts: ${factRows.length} ilin ortam bilgileri aktarildi`
  );

  // 6. Transit
  const transitMap = readJson("city-transit.json");
  const transitRows = Object.entries(transitMap).map(([city_id, transit]) => ({
    city_id,
    transit,
    updated_at: now,
  }));
  await upsert("city_transit", "city_id", transitRows, 40);
  console.log(
    `  ✓ city_transit: ${transitRows.length} ilin ulasim kartlari aktarildi`
  );

  console.log("\n🎉 Tum 81 il verisi basariyla Supabase'e aktarildi!");
}

main().catch((err) => {
  console.error("\n❌ Aktarim basarisiz:", err.message);
  process.exit(1);
});
