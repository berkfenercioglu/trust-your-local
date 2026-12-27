import { Language, LocalDish, Place } from "@/types/guide";
import { t } from "@/lib/i18n";

export type PlaceUnescoType =
  | "world-heritage"
  | "geopark"
  | "biosphere"
  | "tentative"
  | "living-heritage";

export interface PlaceUnescoInfo {
  type: PlaceUnescoType;
  year?: number;
  label: Record<Language, string>;
  shortLabel: Record<Language, string>;
}

export interface UnescoGastronomyCityInfo {
  cityId: string;
  year: number;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export interface DishUnescoInfo {
  type: "intangible-heritage" | "gastronomy-city";
  year?: number;
  label: Record<Language, string>;
}

// Official UNESCO World Heritage List — Inscribed Properties in Turkey
const WORLD_HERITAGE_IDS: Record<string, number> = {
  // Historic Areas of Istanbul (1985)
  "ist-ayasofya": 1985,
  "ist-topkapi": 1985,
  "ist-sultanahmet": 1985,
  "ist-suleymaniye": 1985,
  "ist-yerebatan": 1985,
  // Göreme National Park and the Rock Sites of Cappadocia (1985)
  "kap-goreme-muze": 1985,
  "kap-kaymakli": 1985,
  "kap-derinkuyu": 1985,
  "kap-zelve": 1985,
  "kap-uchisar": 1985,
  "kap-pasabaglari": 1985,
  // Great Mosque and Hospital of Divriği (1985)
  "sivas-spot-1": 1985,
  // Hattusha: the Hittite Capital (1986)
  "corum-spot-1": 1986,
  // Nemrut Dağ (1987)
  "adiyaman-spot-1": 1987,
  // Hierapolis–Pamukkale (1988)
  "dnz-pamukkale": 1988,
  "dnz-hierapolis": 1988,
  // City of Safranbolu (1994)
  "karabuk-spot-1": 1994,
  "karabuk-hidirlik-tepesi": 1994,
  // Archaeological Site of Troy (1998)
  "canakkale-spot-1": 1998,
  // Selimiye Mosque and its Social Complex (2011)
  "edirne-spot-1": 2011,
  // Neolithic Site of Çatalhöyük (2012)
  "konya-spot-2": 2012,
  // Bursa and Cumalıkızık: the Birth of the Ottoman Empire (2014)
  "bursa-spot-1": 2014,
  "bursa-spot-2": 2014,
  "bur-yesil-turbe": 2014,
  "bur-muradiye": 2014,
  // Pergamon and its Multi-Layered Cultural Landscape (2014)
  "izm-bergama": 2014,
  // Diyarbakır Fortress and Hevsel Gardens (2015)
  "diyarbakir-spot-1": 2015,
  // Ephesus (2015)
  "izm-efes": 2015,
  // Archaeological Site of Ani (2016)
  "kars-spot-1": 2016,
  // Aphrodisias (2017)
  "aydin-spot-1": 2017,
  // Göbekli Tepe (2018)
  "sanliurfa-spot-1": 2018,
  // Arslantepe Mound (2021)
  "malatya-spot-1": 2021,
  // Gordion (2023)
  "ank-gordion": 2023,
  // Wooden Hypostyle Mosques of Medieval Anatolia (2023)
  "afyon-ulu-camii": 2023,
  "kastamonu-spot-1": 2023,
  // Sardis and the Lydian Tumuli of Bin Tepe (2025)
  "manisa-spot-1": 2025,
  "manisa-bintepeler": 2025,
};

// UNESCO Global Geoparks & Biosphere Reserves
const GEOPARK_IDS: Record<string, number> = {
  "manisa-spot-2": 2013, // Kula-Salihli UNESCO Global Geopark
};

const BIOSPHERE_IDS: Record<string, number> = {
  "artvin-macahel": 2005, // Camili (Macahel) Biosphere Reserve
};

const LIVING_HERITAGE_IDS: Record<string, number> = {
  "zonguldak-devrek-bastoncular": 2023,
};

// Official UNESCO World Heritage Tentative List sites in Turkey
const TENTATIVE_IDS = new Set<string>([
  "dnz-laodikeia",
  "burdur-spot-1",
  "burdur-kibyra-antik-kenti",
  "trabzon-spot-1",
  "van-spot-1",
  "mugla-spot-1",
  "mug-bodrum-halikarnas",
  "ant-alanya-kalesi",
  "mardin-spot-1",
  "mardin-mor-gabriel",
  "elazig-spot-1",
  "osmaniye-spot-1",
  "bur-iznik",
  "gaz-yesemek",
  "ank-beypazari",
  "adana-anavarza",
  "mersin-st-paul-kuyusu",
  "hatay-st-pierre",
  "kayseri-kultepe",
  "aydin-priene",
  "balikesir-ayvalik-sokaklari",
  "bolu-mudurnu",
  "diyarbakir-zerzevan-kalesi",
  "diyarbakir-malabadi-koprusu",
  "tokat-niksar-kalesi",
  "samsun-spot-2",
  "yozgat-spot-1",
  "sakarya-spot-2",
  "kahramanmaras-eshab-i-kehf",
  "erzincan-mama-hatun-kulliyesi",
]);

const LABELS = {
  worldHeritage: {
    tr: "UNESCO Dünya Mirası",
    en: "UNESCO World Heritage",
    de: "UNESCO-Welterbe",
    pl: "Dziedzictwo UNESCO",
    ru: "Наследие ЮНЕСКО",
    nl: "UNESCO Werelderfgoed",
    lt: "UNESCO pasaulio paveldas",
  },
  worldHeritageShort: {
    tr: "UNESCO",
    en: "UNESCO",
    de: "UNESCO",
    pl: "UNESCO",
    ru: "ЮНЕСКО",
    nl: "UNESCO",
    lt: "UNESCO",
  },
  tentative: {
    tr: "UNESCO Geçici Miras",
    en: "UNESCO Tentative List",
    de: "UNESCO-Vorschlagsliste",
    pl: "Lista wstępna UNESCO",
    ru: "Кандидат ЮНЕСКО",
    nl: "UNESCO Voorlopige Lijst",
    lt: "UNESCO preliminarus sąrašas",
  },
  tentativeShort: {
    tr: "UNESCO Adayı",
    en: "UNESCO Tentative",
    de: "UNESCO-Vorschlag",
    pl: "UNESCO Wstępna",
    ru: "ЮНЕСКО Кандидат",
    nl: "UNESCO Kandidaat",
    lt: "UNESCO kandidatas",
  },
  geopark: {
    tr: "UNESCO Küresel Jeopark",
    en: "UNESCO Global Geopark",
    de: "UNESCO Global Geopark",
    pl: "Geopark UNESCO",
    ru: "Геопарк ЮНЕСКО",
    nl: "UNESCO Global Geopark",
    lt: "UNESCO geoparkas",
  },
  geoparkShort: {
    tr: "UNESCO Jeopark",
    en: "UNESCO Geopark",
    de: "UNESCO Geopark",
    pl: "UNESCO Geopark",
    ru: "ЮНЕСКО Геопарк",
    nl: "UNESCO Geopark",
    lt: "UNESCO Geopark",
  },
  biosphere: {
    tr: "UNESCO Biyosfer Rezervi",
    en: "UNESCO Biosphere Reserve",
    de: "UNESCO-Biosphärenreservat",
    pl: "Rezerwat Biosfery UNESCO",
    ru: "Биосферный резерват ЮНЕСКО",
    nl: "UNESCO Biosfeerreservaat",
    lt: "UNESCO biosferos rezervatas",
  },
  biosphereShort: {
    tr: "UNESCO Biyosfer",
    en: "UNESCO Biosphere",
    de: "UNESCO Biosphäre",
    pl: "UNESCO Biosfera",
    ru: "ЮНЕСКО Биосфера",
    nl: "UNESCO Biosfeer",
    lt: "UNESCO Biosfera",
  },
  livingHeritage: {
    tr: "UNESCO Yaşayan Miras",
    en: "UNESCO Living Heritage",
    de: "UNESCO Immaterielles Erbe",
    pl: "Żywe Dziedzictwo UNESCO",
    ru: "Живое наследие ЮНЕСКО",
    nl: "UNESCO Levend Erfgoed",
    lt: "UNESCO gyvasis paveldas",
  },
  livingHeritageShort: {
    tr: "UNESCO Miras",
    en: "UNESCO Heritage",
    de: "UNESCO Erbe",
    pl: "UNESCO Dziedzictwo",
    ru: "ЮНЕСКО Наследие",
    nl: "UNESCO Erfgoed",
    lt: "UNESCO paveldas",
  },
} satisfies Record<string, Record<Language, string>>;

export function getPlaceUnescoInfo(place: Place): PlaceUnescoInfo | null {
  if (WORLD_HERITAGE_IDS[place.id]) {
    return {
      type: "world-heritage",
      year: WORLD_HERITAGE_IDS[place.id],
      label: LABELS.worldHeritage,
      shortLabel: LABELS.worldHeritageShort,
    };
  }
  if (GEOPARK_IDS[place.id]) {
    return {
      type: "geopark",
      year: GEOPARK_IDS[place.id],
      label: LABELS.geopark,
      shortLabel: LABELS.geoparkShort,
    };
  }
  if (BIOSPHERE_IDS[place.id]) {
    return {
      type: "biosphere",
      year: BIOSPHERE_IDS[place.id],
      label: LABELS.biosphere,
      shortLabel: LABELS.biosphereShort,
    };
  }
  if (LIVING_HERITAGE_IDS[place.id]) {
    return {
      type: "living-heritage",
      year: LIVING_HERITAGE_IDS[place.id],
      label: LABELS.livingHeritage,
      shortLabel: LABELS.livingHeritageShort,
    };
  }
  if (TENTATIVE_IDS.has(place.id)) {
    return {
      type: "tentative",
      label: LABELS.tentative,
      shortLabel: LABELS.tentativeShort,
    };
  }

  // Fallback: detect future places explicitly tagged with UNESCO in name/tags
  const combined = `${place.name.tr} ${place.name.en} ${(place.tags?.tr ?? []).join(" ")} ${(place.tags?.en ?? []).join(" ")}`.toLowerCase();
  if (combined.includes("unesco")) {
    if (combined.includes("geçici") || combined.includes("aday") || combined.includes("tentative")) {
      return {
        type: "tentative",
        label: LABELS.tentative,
        shortLabel: LABELS.tentativeShort,
      };
    }
    return {
      type: "world-heritage",
      label: LABELS.worldHeritage,
      shortLabel: LABELS.worldHeritageShort,
    };
  }

  return null;
}

// Official UNESCO Creative Cities Network — Gastronomy in Turkey
export const UNESCO_GASTRONOMY_CITIES: Record<string, UnescoGastronomyCityInfo> = {
  gaziantep: {
    cityId: "gaziantep",
    year: 2015,
    title: {
      tr: "UNESCO Gastronomi Şehri (2015)",
      en: "UNESCO City of Gastronomy (2015)",
      de: "UNESCO-Stadt der Gastronomie (2015)",
      pl: "Miasto Gastronomii UNESCO (2015)",
      ru: "Город гастрономии ЮНЕСКО (2015)",
      nl: "UNESCO Stad van de Gastronomie (2015)",
      lt: "UNESCO gastronomijos miestas (2015)",
    },
    subtitle: {
      tr: "Türkiye’den UNESCO Yaratıcı Şehirler Ağı’na gastronomi alanında kabul edilen ilk şehir.",
      en: "Turkey’s first city inducted into the UNESCO Creative Cities Network for Gastronomy.",
      de: "Die erste Stadt der Türkei im UNESCO Creative Cities Network für Gastronomie.",
      pl: "Pierwsze miasto w Turcji w Sieci Miast Kreatywnych UNESCO w dziedzinie gastronomii.",
      ru: "Первый город Турции, включённый в Сеть творческих городов ЮНЕСКО в области гастрономии.",
      nl: "De eerste Turkse stad in het UNESCO Creative Cities Network voor Gastronomie.",
      lt: "Pirmasis Turkijos miestas UNESCO kūrybinių miestų gastronomijos tinkle.",
    },
  },
  hatay: {
    cityId: "hatay",
    year: 2017,
    title: {
      tr: "UNESCO Gastronomi Şehri (2017)",
      en: "UNESCO City of Gastronomy (2017)",
      de: "UNESCO-Stadt der Gastronomie (2017)",
      pl: "Miasto Gastronomii UNESCO (2017)",
      ru: "Город гастрономии ЮНЕСКО (2017)",
      nl: "UNESCO Stad van de Gastronomie (2017)",
      lt: "UNESCO gastronomijos miestas (2017)",
    },
    subtitle: {
      tr: "600’den fazla özgün tarifiyle UNESCO Yaratıcı Şehirler Ağı’nın gastronomi başkentlerinden biri.",
      en: "Inducted into the UNESCO Creative Cities Network for Gastronomy with 600+ heritage recipes.",
      de: "Teil des UNESCO Creative Cities Network für Gastronomie mit über 600 historischen Rezepten.",
      pl: "Członek Sieci Miast Kreatywnych UNESCO w dziedzinie gastronomii z ponad 600 tradycyjnymi przepisami.",
      ru: "Включён в Сеть творческих городов ЮНЕСКО в области гастрономии с более чем 600 рецептами.",
      nl: "Onderdeel van het UNESCO Creative Cities Network voor Gastronomie met 600+ erfgoedrecepten.",
      lt: "UNESCO kūrybinių miestų gastronomijos tinklo narys su daugiau nei 600 tradicinių receptų.",
    },
  },
  afyonkarahisar: {
    cityId: "afyonkarahisar",
    year: 2019,
    title: {
      tr: "UNESCO Gastronomi Şehri (2019)",
      en: "UNESCO City of Gastronomy (2019)",
      de: "UNESCO-Stadt der Gastronomie (2019)",
      pl: "Miasto Gastronomii UNESCO (2019)",
      ru: "Город гастрономии ЮНЕСКО (2019)",
      nl: "UNESCO Stad van de Gastronomie (2019)",
      lt: "UNESCO gastronomijos miestas (2019)",
    },
    subtitle: {
      tr: "Manda kaymağı, sucuğu ve yüzyıllık mutfak mirasıyla UNESCO Yaratıcı Şehirler Ağı üyesi.",
      en: "Member of the UNESCO Creative Cities Network for Gastronomy, famed for buffalo kaymak and sujuk.",
      de: "Mitglied des UNESCO Creative Cities Network für Gastronomie, berühmt für Büffel-Kaymak und Sucuk.",
      pl: "Członek Sieci Miast Kreatywnych UNESCO, słynący z bawolego kajmaku i kiełbasy sucuk.",
      ru: "Член Сети творческих городов ЮНЕСКО, знаменитый буйволиным каймаком и суджуком.",
      nl: "Lid van het UNESCO Creative Cities Network voor Gastronomie, bekend om buffelkaymak en sucuk.",
      lt: "UNESCO kūrybinių miestų gastronomijos tinklo narys, garsėjantis buivolių kaimaku ir sudžuku.",
    },
  },
};

export function getUnescoGastronomyCity(cityId: string): UnescoGastronomyCityInfo | null {
  return UNESCO_GASTRONOMY_CITIES[cityId] ?? null;
}

// UNESCO Intangible Cultural Heritage (Food & Culinary Traditions of Turkey)
export function getDishUnescoInfo(dish: LocalDish, cityId: string): DishUnescoInfo | null {
  const text = `${dish.name.tr} ${dish.name.en}`.toLocaleLowerCase("tr");

  // 1. Ceremonial Keşkek Tradition (UNESCO ICH 2011)
  if (text.includes("keşkek") || text.includes("keskek") || text.includes("keşkeği")) {
    return {
      type: "intangible-heritage",
      year: 2011,
      label: {
        tr: "UNESCO Kültürel Miras (2011)",
        en: "UNESCO Cultural Heritage (2011)",
        de: "UNESCO-Kulturerbe (2011)",
        pl: "Dziedzictwo UNESCO (2011)",
        ru: "Наследие ЮНЕСКО (2011)",
        nl: "UNESCO Cultureel Erfgoed (2011)",
        lt: "UNESCO kultūros paveldas (2011)",
      },
    };
  }

  // 2. Mesir Macunu Festival (UNESCO ICH 2012)
  if (text.includes("mesir")) {
    return {
      type: "intangible-heritage",
      year: 2012,
      label: {
        tr: "UNESCO Kültürel Miras (2012)",
        en: "UNESCO Cultural Heritage (2012)",
        de: "UNESCO-Kulturerbe (2012)",
        pl: "Dziedzictwo UNESCO (2012)",
        ru: "Наследие ЮНЕСКО (2012)",
        nl: "UNESCO Cultureel Erfgoed (2012)",
        lt: "UNESCO kultūros paveldas (2012)",
      },
    };
  }

  // 3. Turkish Coffee Culture and Tradition (UNESCO ICH 2013)
  if (text.includes("türk kahve") || text.includes("turkish coffee") || text.includes("dibek kahve")) {
    return {
      type: "intangible-heritage",
      year: 2013,
      label: {
        tr: "UNESCO Kültürel Miras (2013)",
        en: "UNESCO Cultural Heritage (2013)",
        de: "UNESCO-Kulturerbe (2013)",
        pl: "Dziedzictwo UNESCO (2013)",
        ru: "Наследие ЮНЕСКО (2013)",
        nl: "UNESCO Cultureel Erfgoed (2013)",
        lt: "UNESCO kultūros paveldas (2013)",
      },
    };
  }

  // 4. Flatbread Making & Sharing Culture: Lavash, Katmer, Yufka (UNESCO ICH 2016)
  if (text.includes("lavaş") || text.includes("lavas") || text.includes("katmer") || text.includes("yufka") || text.includes("şebit")) {
    return {
      type: "intangible-heritage",
      year: 2016,
      label: {
        tr: "UNESCO Kültürel Miras (2016)",
        en: "UNESCO Cultural Heritage (2016)",
        de: "UNESCO-Kulturerbe (2016)",
        pl: "Dziedzictwo UNESCO (2016)",
        ru: "Наследие ЮНЕСКО (2016)",
        nl: "UNESCO Cultureel Erfgoed (2016)",
        lt: "UNESCO kultūros paveldas (2016)",
      },
    };
  }

  // 5. Culture of Çay (Tea) (UNESCO ICH 2022)
  if (text.includes("simit-çay") || text.includes("rize çayı") || text.includes("turkish tea")) {
    return {
      type: "intangible-heritage",
      year: 2022,
      label: {
        tr: "UNESCO Çay Kültürü (2022)",
        en: "UNESCO Tea Culture (2022)",
        de: "UNESCO-Teekultur (2022)",
        pl: "Kultura herbaty UNESCO (2022)",
        ru: "Культура чая ЮНЕСКО (2022)",
        nl: "UNESCO Theecultuur (2022)",
        lt: "UNESCO arbatos kultūra (2022)",
      },
    };
  }

  // 6. Signature dishes of official UNESCO Creative Cities of Gastronomy
  const gastroCity = UNESCO_GASTRONOMY_CITIES[cityId];
  if (gastroCity) {
    return {
      type: "gastronomy-city",
      year: gastroCity.year,
      label: {
        tr: "UNESCO Gastronomi",
        en: "UNESCO Gastronomy",
        de: "UNESCO Gastronomie",
        pl: "UNESCO Gastronomia",
        ru: "ЮНЕСКО Гастрономия",
        nl: "UNESCO Gastronomie",
        lt: "UNESCO gastronomija",
      },
    };
  }

  return null;
}

export function getUnescoFilterLabel(language: Language): string {
  return t(language, {
    tr: "UNESCO",
    en: "UNESCO",
    de: "UNESCO",
    pl: "UNESCO",
    ru: "ЮНЕСКО",
    nl: "UNESCO",
    lt: "UNESCO",
  });
}
