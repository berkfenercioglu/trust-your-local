import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const DATA_DIR = path.join(ROOT, "src", "data");
const CACHE_PATH = path.join(ROOT, "scripts", ".deepl-cache.json");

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

const API_KEY = process.env.DEEPL_API_KEY;
if (!API_KEY) {
  console.error("Missing DEEPL_API_KEY in .env.local");
  process.exit(1);
}

const DEEPL_URL = API_KEY.endsWith(":fx")
  ? "https://api-free.deepl.com/v2/translate"
  : "https://api.deepl.com/v2/translate";

const cache = fs.existsSync(CACHE_PATH)
  ? JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"))
  : { de: {}, pl: {} };

function saveCache() {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf8");
}

async function translateBatch(texts, targetLang) {
  const res = await fetch(DEEPL_URL, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: texts,
      source_lang: "EN",
      target_lang: targetLang.toUpperCase(),
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`DeepL ${res.status}: ${errText}`);
  }
  const data = await res.json();
  return data.translations.map((t) => t.text);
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
    if (cache.de[src]) obj.de = cache.de[src];
    if (cache.pl[src]) obj.pl = cache.pl[src];
    return;
  }
  if (Array.isArray(obj.tr) && Array.isArray(obj.en)) {
    obj.de = obj.en.map((s) => cache.de[s] || s);
    obj.pl = obj.en.map((s) => cache.pl[s] || s);
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (skipKey && k === skipKey) {
      if (v && typeof v === "object" && typeof v.en === "string") {
        v.de = v.en;
        v.pl = v.en;
      }
      continue;
    }
    applyTranslations(v, skipKey);
  }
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

  // Top 15 cities for city-histories.json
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
  const totalChars = allStrings.reduce((s, x) => s + x.length, 0);
  console.log(
    `Collected ${allStrings.length} unique strings (${totalChars} chars, x2 = ${totalChars * 2} chars)`
  );

  for (const lang of ["de", "pl"]) {
    const missing = allStrings.filter((s) => !cache[lang][s]);
    console.log(`[${lang.toUpperCase()}] Need to translate ${missing.length} strings...`);
    const BATCH = 45;
    for (let i = 0; i < missing.length; i += BATCH) {
      const slice = missing.slice(i, i + BATCH);
      const translated = await translateBatch(slice, lang);
      slice.forEach((src, idx) => {
        cache[lang][src] = translated[idx];
      });
      if ((i / BATCH) % 10 === 0 || i + BATCH >= missing.length) {
        saveCache();
        console.log(
          `[${lang.toUpperCase()}] ${Math.min(i + BATCH, missing.length)} / ${missing.length}`
        );
      }
    }
    saveCache();
  }

  // Apply and write back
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
