import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const DATA_DIR = path.join(ROOT, "src", "data");
const CACHE_PATH = path.join(ROOT, "scripts", ".gemini-cache.json");

// Load .env.local
const envPath = path.join(ROOT, ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
}

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY in .env.local");
  process.exit(1);
}

const TARGET_LANGS = ["ru", "nl", "lt"];
const cache = fs.existsSync(CACHE_PATH)
  ? JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"))
  : { ru: {}, nl: {}, lt: {} };
for (const l of TARGET_LANGS) {
  if (!cache[l]) cache[l] = {};
}

function saveCache() {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf8");
}

const TOP_HISTORY_CITIES = new Set([
  "istanbul",
  "antalya",
  "mugla",
  "izmir",
  "nevsehir",
  "denizli",
  "ankara",
  "bursa",
  "gaziantep",
  "trabzon",
  "canakkale",
  "mardin",
  "eskisehir",
  "konya",
  "sanliurfa",
]);

function collectUnique(obj, outSet, skipKey = null) {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    for (const item of obj) collectUnique(item, outSet, skipKey);
    return;
  }
  if (typeof obj.tr === "string" && typeof obj.en === "string") {
    if (obj.en.trim()) outSet.add(obj.en);
    return;
  }
  if (Array.isArray(obj.tr) && Array.isArray(obj.en)) {
    for (const s of obj.en) {
      if (typeof s === "string" && s.trim()) outSet.add(s);
    }
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (skipKey && k === skipKey) continue;
    collectUnique(v, outSet, skipKey);
  }
}

function applyTranslations(obj, skipKey = null) {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    for (const item of obj) applyTranslations(item, skipKey);
    return;
  }
  if (typeof obj.tr === "string" && typeof obj.en === "string") {
    const src = obj.en;
    for (const l of TARGET_LANGS) {
      if (cache[l][src]) obj[l] = cache[l][src];
    }
    return;
  }
  if (Array.isArray(obj.tr) && Array.isArray(obj.en)) {
    for (const l of TARGET_LANGS) {
      obj[l] = obj.en.map((s) => cache[l][s] || s);
    }
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (skipKey && k === skipKey) {
      if (v && typeof v === "object" && typeof v.en === "string") {
        for (const l of TARGET_LANGS) v[l] = v.en;
      }
      continue;
    }
    applyTranslations(v, skipKey);
  }
}

async function translateBatchMulti(texts, attempt = 1) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(API_KEY)}`;
  const prompt = `Translate the following JSON array of English travel-guide strings into natural, concise Russian (ru), Dutch (nl), and Lithuanian (lt).
Return ONLY a valid JSON object with keys "ru", "nl", "lt", where each value is an array of the exact same length (${texts.length}) in the exact same order.
Keep Turkish proper place/dish names recognizable.

Input:
${JSON.stringify(texts)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json",
      },
    }),
  });

  if ((res.status === 429 || res.status === 503 || res.status === 500) && attempt <= 8) {
    const waitMs = Math.min(attempt * 5000, 25000);
    console.log(`Transient ${res.status}, waiting ${waitMs / 1000}s (attempt ${attempt})...`);
    await new Promise((r) => setTimeout(r, waitMs));
    return translateBatchMulti(texts, attempt + 1);
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error("Empty Gemini response");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    if (attempt <= 4) {
      console.log(`JSON parse error, retrying batch (attempt ${attempt})...`);
      return translateBatchMulti(texts, attempt + 1);
    }
    throw e;
  }

  for (const l of TARGET_LANGS) {
    if (!Array.isArray(parsed[l]) || parsed[l].length !== texts.length) {
      if (attempt <= 3) {
        console.log(`Length mismatch for ${l}, retrying batch...`);
        return translateBatchMulti(texts, attempt + 1);
      }
      throw new Error(
        `Length mismatch for ${l}: expected ${texts.length}, got ${parsed[l]?.length}`
      );
    }
  }
  return parsed;
}

async function main() {
  const fullFiles = [
    { file: "turkey-81-cities.json", skipKey: "name" },
    { file: "places.json", skipKey: null },
    { file: "city-dishes.json", skipKey: null },
    { file: "city-transit.json", skipKey: null },
    { file: "city-facts.json", skipKey: null },
  ];

  const loaded = {};
  const uniq = new Set();

  for (const { file, skipKey } of fullFiles) {
    const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf8"));
    loaded[file] = { data, skipKey };
    collectUnique(data, uniq, skipKey);
  }

  const histories = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "city-histories.json"), "utf8")
  );
  const historyList = Array.isArray(histories)
    ? histories
    : Object.values(histories);
  for (const h of historyList) {
    if (h && TOP_HISTORY_CITIES.has(h.cityId)) {
      collectUnique(h, uniq, null);
    }
  }

  const allStrings = Array.from(uniq);
  const missing = allStrings.filter(
    (s) => !cache.ru[s] || !cache.nl[s] || !cache.lt[s]
  );
  console.log(
    `Total unique: ${allStrings.length} | Missing (RU+NL+LT): ${missing.length}`
  );

  const BATCH = 35;
  for (let i = 0; i < missing.length; i += BATCH) {
    const slice = missing.slice(i, i + BATCH);
    const out = await translateBatchMulti(slice);
    slice.forEach((src, idx) => {
      cache.ru[src] = out.ru[idx];
      cache.nl[src] = out.nl[idx];
      cache.lt[src] = out.lt[idx];
    });
    saveCache();
    console.log(
      `[RU+NL+LT] ${Math.min(i + BATCH, missing.length)} / ${missing.length}`
    );
  }

  for (const { file, skipKey } of fullFiles) {
    applyTranslations(loaded[file].data, skipKey);
    fs.writeFileSync(
      path.join(DATA_DIR, file),
      JSON.stringify(loaded[file].data, null, 2) + "\n",
      "utf8"
    );
    console.log(`Updated ${file}`);
  }

  for (const h of historyList) {
    if (h && TOP_HISTORY_CITIES.has(h.cityId)) {
      applyTranslations(h, null);
    }
  }
  fs.writeFileSync(
    path.join(DATA_DIR, "city-histories.json"),
    JSON.stringify(histories, null, 2) + "\n",
    "utf8"
  );
  console.log("Updated city-histories.json (top 15 cities)");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
