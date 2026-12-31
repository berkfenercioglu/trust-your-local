import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const PLACES_PATH = path.join(ROOT, "src", "data", "places.json");
const DISHES_PATH = path.join(ROOT, "src", "data", "city-dishes.json");
const CITIES_PATH = path.join(ROOT, "src", "data", "turkey-81-cities.json");

const UA = "TrustYourLocalBot/1.0 (https://trustyourlocal.app; support@trustyourlocal.app)";
const BAD_REGEX =
  /map|flag|coat_of_arms|logo|icon|svg|locator|harita|bayrak|arma|diagram|chart|seal|emblem|blank|placeholder|stub|location|provinces|districts|qr_code/i;

function isGoodImageUrl(url, title = "") {
  if (!url || typeof url !== "string") return false;
  if (!/^https?:\/\//i.test(url)) return false;
  const filename = url.split("?")[0].split("/").pop() || "";
  if (BAD_REGEX.test(filename) || BAD_REGEX.test(title)) return false;
  if (/\.(svg|pdf|tif|tiff|djvu|ogv|webm|mp4|ogg|wav|mp3)(\?|$)/i.test(url)) return false;
  return true;
}

async function fetchJson(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(12000),
      });
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1200 * attempt));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
  return null;
}

async function fetchWikiThumb(lang, query) {
  if (!query || query.trim().length < 2) return null;
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    query.trim()
  )}&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=960&format=json&origin=*`;
  const data = await fetchJson(url);
  if (!data?.query?.pages) return null;
  const pages = Object.values(data.query.pages).sort(
    (a, b) => (a.index || 0) - (b.index || 0)
  );
  for (const p of pages) {
    const src = p.thumbnail?.source;
    if (isGoodImageUrl(src, p.title || "")) {
      return {
        imageUrl: src,
        imageCredit: `Wikipedia (${lang.toUpperCase()})`,
        method: `wiki-${lang}`,
      };
    }
  }
  return null;
}

async function fetchCommonsSearch(query) {
  if (!query || query.trim().length < 2) return null;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query.trim()
  )}&gsrlimit=8&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=960&format=json&origin=*`;
  const data = await fetchJson(url);
  if (!data?.query?.pages) return null;
  const pages = Object.values(data.query.pages).sort(
    (a, b) => (a.index || 0) - (b.index || 0)
  );
  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    if (!["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
    if (info.width && info.width < 320) continue;
    if (info.height && info.height < 220) continue;
    const thumb = info.thumburl || info.url;
    if (isGoodImageUrl(thumb, p.title || "")) {
      return {
        imageUrl: thumb,
        imageCredit: "Wikimedia Commons",
        method: "commons-search",
      };
    }
  }
  return null;
}

async function fetchCommonsGeo(lat, lng, radius = 1000) {
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggsnamespace=6&ggscoord=${lat}|${lng}&ggsradius=${radius}&ggslimit=10&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=960&format=json&origin=*`;
  const data = await fetchJson(url);
  if (!data?.query?.pages) return null;
  const pages = Object.values(data.query.pages);
  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    if (!["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
    if (info.width && info.width < 400) continue;
    if (info.height && info.height < 250) continue;
    const thumb = info.thumburl || info.url;
    if (isGoodImageUrl(thumb, p.title || "")) {
      return {
        imageUrl: thumb,
        imageCredit: "Wikimedia Commons",
        method: `commons-geo-${radius}m`,
      };
    }
  }
  return null;
}

function cleanQuery(str) {
  return (str || "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[&/–—-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function findPhotoForPlace(place, city) {
  const trName = cleanQuery(place.name?.tr);
  const enName = cleanQuery(place.name?.en);
  const trCity = cleanQuery(city?.name?.tr || place.cityId);
  const enCity = cleanQuery(city?.name?.en || place.cityId);

  // 1. Turkish Wikipedia exact & with city
  let res = await fetchWikiThumb("tr", trName);
  if (res) return res;
  res = await fetchWikiThumb("tr", `${trName} ${trCity}`);
  if (res) return res;

  // 2. English Wikipedia exact & with city
  if (enName && enName !== trName) {
    res = await fetchWikiThumb("en", enName);
    if (res) return res;
  }
  res = await fetchWikiThumb("en", `${enName || trName} ${enCity}`);
  if (res) return res;

  // 3. Wikimedia Commons search (TR, EN, with city)
  res = await fetchCommonsSearch(trName);
  if (res) return res;
  if (enName && enName !== trName) {
    res = await fetchCommonsSearch(enName);
    if (res) return res;
  }
  res = await fetchCommonsSearch(`${trName} ${trCity}`);
  if (res) return res;
  res = await fetchCommonsSearch(`${enName || trName} ${enCity}`);
  if (res) return res;

  // 4. Wikimedia Commons GeoSearch right at the place's coordinates
  if (typeof place.lat === "number" && typeof place.lng === "number") {
    res = await fetchCommonsGeo(place.lat, place.lng, 500);
    if (res) return res;
    res = await fetchCommonsGeo(place.lat, place.lng, 2000);
    if (res) return res;
    res = await fetchCommonsGeo(place.lat, place.lng, 5000);
    if (res) return res;
  }

  // 5. Fallback: Turkish district / city landmark search
  const shortWords = trName.split(" ").slice(0, 2).join(" ");
  if (shortWords && shortWords !== trName) {
    res = await fetchCommonsSearch(`${shortWords} ${trCity}`);
    if (res) return res;
  }
  res = await fetchCommonsSearch(`${trCity} Turkey`);
  if (res) return { ...res, method: "commons-city-fallback" };

  return null;
}

async function findPhotoForDish(dish, city) {
  const trName = cleanQuery(dish.name?.tr);
  const enName = cleanQuery(dish.name?.en);
  const trCity = cleanQuery(city?.name?.tr || "");

  // Strip city prefix for broader dish match if needed
  const strippedTr = trName.replace(new RegExp(`^${trCity}\\s+`, "i"), "").trim();

  let res = await fetchWikiThumb("tr", trName);
  if (res) return res;
  res = await fetchCommonsSearch(trName);
  if (res) return res;
  if (enName && enName !== trName) {
    res = await fetchWikiThumb("en", enName);
    if (res) return res;
    res = await fetchCommonsSearch(enName);
    if (res) return res;
  }
  if (strippedTr && strippedTr !== trName) {
    res = await fetchWikiThumb("tr", strippedTr);
    if (res) return res;
    res = await fetchCommonsSearch(strippedTr);
    if (res) return res;
  }
  res = await fetchCommonsSearch(`${trName} yemek`);
  if (res) return res;
  res = await fetchCommonsSearch(`${enName || trName} Turkish food`);
  if (res) return res;

  // Category fallback for authentic Turkish food
  const typeFallbacks = {
    dessert: "Turkish baklava dessert",
    breakfast: "Turkish breakfast kahvalti",
    drink: "Turkish tea cay ayran",
    street: "Turkish street food simit borek",
    main: "Turkish cuisine kebab stew",
  };
  res = await fetchCommonsSearch(typeFallbacks[dish.type] || "Turkish cuisine");
  if (res) return { ...res, method: "commons-dish-fallback" };

  return null;
}

async function runPool(items, concurrency, worker) {
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const current = items[idx++];
      await worker(current, idx);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
}

async function main() {
  const cities = JSON.parse(fs.readFileSync(CITIES_PATH, "utf8"));
  const cityMap = Object.fromEntries(cities.map((c) => [c.id, c]));

  // 1. Fill missing place photos
  const places = JSON.parse(fs.readFileSync(PLACES_PATH, "utf8"));
  const missingPlaces = places.filter((p) => !(p.imageUrl || "").trim());
  console.log(`Found ${missingPlaces.length} places missing photos out of ${places.length}.`);

  const stats = {};
  let filledPlaces = 0;
  let stillMissingPlaces = 0;

  await runPool(missingPlaces, 5, async (place, n) => {
    const city = cityMap[place.cityId];
    const found = await findPhotoForPlace(place, city);
    if (found) {
      place.imageUrl = found.imageUrl;
      place.imageCredit = found.imageCredit;
      filledPlaces++;
      stats[found.method] = (stats[found.method] || 0) + 1;
    } else {
      stillMissingPlaces++;
      console.log(`  [MISS] ${place.id} (${place.name?.tr})`);
    }
    if (n % 20 === 0 || n === missingPlaces.length) {
      console.log(`  Places progress: ${n}/${missingPlaces.length} (filled: ${filledPlaces})`);
    }
  });

  fs.writeFileSync(PLACES_PATH, JSON.stringify(places, null, 2) + "\n", "utf8");
  console.log("Places done:", { filledPlaces, stillMissingPlaces, stats });

  // 2. Fill missing dish photos
  const dishesByCity = JSON.parse(fs.readFileSync(DISHES_PATH, "utf8"));
  const missingDishes = [];
  for (const [cityId, arr] of Object.entries(dishesByCity)) {
    for (const d of arr) {
      if (!(d.imageUrl || "").trim()) {
        missingDishes.push({ cityId, dish: d });
      }
    }
  }
  console.log(`Found ${missingDishes.length} dishes missing photos.`);

  let filledDishes = 0;
  let stillMissingDishes = 0;
  await runPool(missingDishes, 4, async ({ cityId, dish }, n) => {
    const city = cityMap[cityId];
    const found = await findPhotoForDish(dish, city);
    if (found) {
      dish.imageUrl = found.imageUrl;
      dish.imageCredit = found.imageCredit;
      filledDishes++;
    } else {
      stillMissingDishes++;
      console.log(`  [DISH MISS] ${cityId} - ${dish.name?.tr}`);
    }
    if (n % 10 === 0 || n === missingDishes.length) {
      console.log(`  Dishes progress: ${n}/${missingDishes.length} (filled: ${filledDishes})`);
    }
  });

  fs.writeFileSync(DISHES_PATH, JSON.stringify(dishesByCity, null, 2) + "\n", "utf8");
  console.log("Dishes done:", { filledDishes, stillMissingDishes });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
