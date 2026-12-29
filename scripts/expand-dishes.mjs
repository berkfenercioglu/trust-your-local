import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const DISHES_PATH = path.join(ROOT, "src", "data", "city-dishes.json");
const CITIES_PATH = path.join(ROOT, "src", "data", "turkey-81-cities.json");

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
  console.error("Missing GEMINI_API_KEY");
  process.exit(1);
}

const LANGS = ["tr", "en", "de", "pl", "ru", "nl", "lt"];
const VALID_TYPES = new Set(["main", "street", "dessert", "breakfast", "drink"]);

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
              temperature: 0.25,
              responseMimeType: "application/json",
            },
          }),
        });
        if (res.status === 429 || res.status === 503 || res.status === 500) {
          await new Promise((r) => setTimeout(r, 2000 * attempt));
          continue;
        }
        if (!res.ok) break;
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

async function fetchWikiThumb(lang, query) {
  try {
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=4&prop=pageimages&piprop=thumbnail&pithumbsize=960&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocalBot/1.0 (https://trustyourlocal.app)" },
    });
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}).sort(
      (a, b) => (a.index || 0) - (b.index || 0)
    );
    for (const p of pages) {
      const src = p.thumbnail?.source;
      if (src && !/map|flag|coat|logo|icon|svg|locator/i.test(src)) {
        return { imageUrl: src, imageCredit: `Wikipedia (${lang.toUpperCase()})` };
      }
    }
  } catch {}
  return null;
}

async function fetchCommons(query) {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocalBot/1.0 (https://trustyourlocal.app)" },
    });
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info || !["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
      const thumb = info.thumburl || info.url;
      if (thumb && !/map|flag|coat|logo|icon|svg|locator/i.test(thumb)) {
        return { imageUrl: thumb, imageCredit: "Wikimedia Commons" };
      }
    }
  } catch {}
  return null;
}

function isComplete7Lang(obj) {
  if (!obj || typeof obj !== "object") return false;
  return LANGS.every((l) => typeof obj[l] === "string" && obj[l].trim().length > 0);
}

async function generateExtraDishes(city, existingDishes, countNeeded) {
  const existingNames = existingDishes.map((d) => `${d.name.tr} (${d.name.en})`).join(", ");

  const prompt = `You are a Turkish culinary expert writing for a 7-language travel guide ("Trust Your Local").
Add ${countNeeded} authentic, genuinely famous regional dishes, street foods, desserts, breakfasts, or local drinks from ${city.name.tr} (${city.name.en}), Turkey.

ALREADY LISTED (do NOT duplicate these): ${existingNames}

Return ONLY valid JSON:
{
  "dishes": [
    {
      "name": { "tr": "...", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "type": "main | street | dessert | breakfast | drink",
      "geoIndicated": true or false,
      "shortDesc": { "tr": "1-2 vivid sentences explaining ingredients & why it is famous", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "howToEat": { "tr": "1 practical local ritual tip on how/when locals eat it", "en": "...", "de": "...", "pl": "...", "ru": "...", "nl": "...", "lt": "..." },
      "photoQueryTr": "short Turkish Wikipedia search term for this dish"
    }
  ]
}

Rules:
- Exactly ${countNeeded} distinct authentic dishes specific to ${city.name.tr} (include a mix of categories like dessert, street, breakfast, drink, or main not yet covered).
- Every text field MUST have natural, idiomatic translations in all 7 languages: tr, en, de, pl, ru, nl, lt.
- shortDesc and howToEat MUST be clearly different from each other.`;

  const res = await callGeminiJSON(prompt);
  if (!res || !Array.isArray(res.dishes) || res.dishes.length === 0) return null;

  const newDishes = [];
  for (let idx = 0; idx < Math.min(countNeeded, res.dishes.length); idx++) {
    const raw = res.dishes[idx];
    if (
      !isComplete7Lang(raw.name) ||
      !isComplete7Lang(raw.shortDesc) ||
      !isComplete7Lang(raw.howToEat)
    ) {
      continue;
    }

    const queryTr = (raw.photoQueryTr || raw.name.tr).replace(/\([^)]*\)/g, "").trim();
    const photo =
      (await fetchWikiThumb("tr", queryTr)) ||
      (await fetchWikiThumb("en", raw.name.en.replace(/\([^)]*\)/g, "").trim())) ||
      (await fetchCommons(queryTr));

    const dish = {
      id: `${city.id}-dish-${existingDishes.length + newDishes.length + 1}`,
      cityId: city.id,
      name: raw.name,
      type: VALID_TYPES.has(raw.type) ? raw.type : "main",
      geoIndicated: Boolean(raw.geoIndicated),
      shortDesc: raw.shortDesc,
      howToEat: raw.howToEat,
      ...(photo ? { imageUrl: photo.imageUrl, imageCredit: photo.imageCredit } : {}),
    };
    newDishes.push(dish);
  }
  return newDishes.length > 0 ? newDishes : null;
}

async function main() {
  const cities = JSON.parse(fs.readFileSync(CITIES_PATH, "utf8"));
  const dishesByCity = JSON.parse(fs.readFileSync(DISHES_PATH, "utf8"));

  const TARGET_PER_CITY = 4;
  const targets = cities.filter((c) => (dishesByCity[c.id]?.length || 0) < TARGET_PER_CITY);
  console.log(`Total cities: ${cities.length} | Need dish expansion (<${TARGET_PER_CITY}): ${targets.length}`);

  const CONCURRENCY = 3;
  let done = 0;
  let failed = 0;

  for (let i = 0; i < targets.length; i += CONCURRENCY) {
    const chunk = targets.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      chunk.map(async (city) => {
        const existing = dishesByCity[city.id] || [];
        const needed = TARGET_PER_CITY - existing.length;
        const added = await generateExtraDishes(city, existing, needed);
        return { city, added };
      })
    );

    for (const { city, added } of results) {
      if (added && added.length > 0) {
        dishesByCity[city.id] = [...(dishesByCity[city.id] || []), ...added];
        done++;
      } else {
        failed++;
        console.warn(`  ! Failed: ${city.id}`);
      }
    }

    fs.writeFileSync(DISHES_PATH, JSON.stringify(dishesByCity, null, 2) + "\n", "utf8");
    const totalNow = Object.values(dishesByCity).reduce((s, list) => s + list.length, 0);
    console.log(`Progress: ${done}/${targets.length} cities expanded (${failed} failed) | Total dishes: ${totalNow}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
