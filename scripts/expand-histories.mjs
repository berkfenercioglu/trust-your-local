import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const HISTORIES_PATH = path.join(ROOT, "src", "data", "city-histories.json");
const CITIES_PATH = path.join(ROOT, "src", "data", "turkey-81-cities.json");
const PLACES_PATH = path.join(ROOT, "src", "data", "places.json");

const envPath = path.join(ROOT, ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
}
const GEMINI_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_KEY) {
  console.error("Missing GEMINI_API_KEY in .env.local");
  process.exit(1);
}

const LANGS = ["tr", "en", "de", "pl", "ru", "nl", "lt"];

async function callGeminiJSON(prompt) {
  const models = ["gemini-3.5-flash-lite", "gemini-3.5-flash"];
  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      GEMINI_KEY
    )}`;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        });
        if (res.status === 429 || res.status === 503 || res.status === 500) {
          await new Promise((r) => setTimeout(r, 2000 * attempt));
          continue;
        }
        if (!res.ok) {
          break; // try fallback model
        }
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        return JSON.parse(text);
      } catch {
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }
  return null;
}

function isComplete7Lang(obj) {
  if (!obj || typeof obj !== "object") return false;
  return LANGS.every((l) => typeof obj[l] === "string" && obj[l].trim().length > 0);
}

function needsExpansion(hist) {
  if (!hist || !Array.isArray(hist.eras) || hist.eras.length < 5) return true;
  if (!isComplete7Lang(hist.foundedNote) || !isComplete7Lang(hist.intro)) return true;
  return hist.eras.some(
    (e) =>
      !isComplete7Lang(e.period) ||
      !isComplete7Lang(e.title) ||
      !isComplete7Lang(e.summary) ||
      e.title.tr === e.title.en
  );
}

async function generateCityHistory(city, cityPlaces) {
  const placeList = cityPlaces
    .slice(0, 10)
    .map((p) => `${p.id}: ${p.name.tr} (${p.name.en})`)
    .join("\n");

  const prompt = `You are an expert Anatolian historian writing for a premium 7-language travel guide ("Trust Your Local").
Write a richly researched, historically accurate 5-era chronological history for ${city.name.tr} (${city.name.en}), Turkey.

Available landmark IDs in ${city.name.en} (use exact IDs for relatedPlaceId when an era connects to a landmark, otherwise omit or null):
${placeList}

Return ONLY valid JSON with this exact structure (every text field MUST have all 7 languages: tr, en, de, pl, ru, nl, lt):
{
  "foundedNote": { "tr": "...", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
  "intro": { "tr": "2-sentence engaging historical intro", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
  "eras": [
    {
      "id": "${city.id}-era-1",
      "period": { "tr": "e.g. MÖ 3000 – MÖ 546", "en": "e.g. 3000 – 546 BC", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "title": { "tr": "...", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "summary": { "tr": "2-3 vivid, specific sentences with real historical names/dates", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "highlight": { "tr": "1 short key historical takeaway", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "relatedPlaceId": "exact_place_id_or_null"
    }
  ]
}

Rules:
- Exactly 5 chronological eras covering: (1) Prehistory / Antiquity (Hittite, Urartian, Phrygian, Lycian, Ionian, etc.), (2) Classical / Hellenistic / Roman & Byzantine, (3) Seljuk / Beylik / Medieval, (4) Ottoman Golden Age & Trade, (5) Republic Era & Living Heritage Today.
- Every era MUST be specific to ${city.name.en} with real local historical events, monuments, or figures—no generic copy-paste text.
- Keep each language natural, idiomatic, and concise.`;

  const res = await callGeminiJSON(prompt);
  if (!res || !Array.isArray(res.eras) || res.eras.length < 5) return null;

  const validPlaceIds = new Set(cityPlaces.map((p) => p.id));
  const cleanedEras = res.eras.slice(0, 5).map((era, idx) => {
    const clean = {
      id: `${city.id}-era-${idx + 1}`,
      period: era.period,
      title: era.title,
      summary: era.summary,
    };
    if (era.highlight && isComplete7Lang(era.highlight)) {
      clean.highlight = era.highlight;
    }
    if (era.relatedPlaceId && validPlaceIds.has(era.relatedPlaceId)) {
      clean.relatedPlaceId = era.relatedPlaceId;
    }
    return clean;
  });

  if (
    !isComplete7Lang(res.foundedNote) ||
    !isComplete7Lang(res.intro) ||
    cleanedEras.some(
      (e) => !isComplete7Lang(e.period) || !isComplete7Lang(e.title) || !isComplete7Lang(e.summary)
    )
  ) {
    return null;
  }

  return {
    cityId: city.id,
    foundedNote: res.foundedNote,
    intro: res.intro,
    eras: cleanedEras,
  };
}

async function main() {
  const cities = JSON.parse(fs.readFileSync(CITIES_PATH, "utf8"));
  const places = JSON.parse(fs.readFileSync(PLACES_PATH, "utf8"));
  const histories = JSON.parse(fs.readFileSync(HISTORIES_PATH, "utf8"));

  const placesByCity = {};
  for (const p of places) {
    (placesByCity[p.cityId] ||= []).push(p);
  }

  const targets = cities.filter((c) => needsExpansion(histories[c.id]));
  console.log(`Total cities: ${cities.length} | Need 5-era 7-lang expansion: ${targets.length}`);

  const CONCURRENCY = 8;
  let done = 0;
  let failed = 0;

  for (let i = 0; i < targets.length; i += CONCURRENCY) {
    const chunk = targets.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      chunk.map(async (city) => {
        const result = await generateCityHistory(city, placesByCity[city.id] || []);
        return { city, result };
      })
    );

    for (const { city, result } of results) {
      if (result) {
        histories[city.id] = result;
        done++;
      } else {
        failed++;
        console.warn(`  ! Failed: ${city.id}`);
      }
    }

    fs.writeFileSync(HISTORIES_PATH, JSON.stringify(histories, null, 2) + "\n", "utf8");
    console.log(`Progress: ${done}/${targets.length} expanded (${failed} failed)`);
  }

  const totalEras = Object.values(histories).reduce((s, h) => s + (h.eras?.length || 0), 0);
  console.log(`Finished! Total eras across 81 cities: ${totalEras}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
