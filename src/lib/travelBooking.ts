import { Language } from "@/types/guide";

export interface AirportInfo {
  iata: string;
  name: string;
  isNearby?: boolean;
}

export interface RailInfo {
  type: "yht" | "express" | "regional";
  badge: Record<Language, string>;
  note: Record<Language, string>;
}

// Direct commercial airports & nearest-airport fallbacks for all 81 provinces of Turkey
const CITY_AIRPORTS: Record<string, AirportInfo> = {
  adana: { iata: "COV", name: "Çukurova Int'l Airport" },
  adiyaman: { iata: "ADF", name: "Adıyaman Airport" },
  afyonkarahisar: { iata: "KZR", name: "Zafer Airport", isNearby: true },
  agri: { iata: "AJI", name: "Ağrı Ahmed-i Hani Airport" },
  aksaray: { iata: "NAV", name: "Nevşehir Kapadokya", isNearby: true },
  amasya: { iata: "MZH", name: "Amasya Merzifon Airport" },
  ankara: { iata: "ESB", name: "Ankara Esenboğa Airport" },
  antalya: { iata: "AYT", name: "Antalya Airport" },
  ardahan: { iata: "KSY", name: "Kars Harakani Airport", isNearby: true },
  artvin: { iata: "RZV", name: "Rize-Artvin Airport" },
  aydin: { iata: "ADB", name: "İzmir Adnan Menderes", isNearby: true },
  balikesir: { iata: "EDO", name: "Balıkesir Koca Seyit" },
  bartin: { iata: "ONQ", name: "Zonguldak Airport", isNearby: true },
  batman: { iata: "BAL", name: "Batman Airport" },
  bayburt: { iata: "TZX", name: "Trabzon Airport", isNearby: true },
  bilecik: { iata: "YEI", name: "Bursa Yenişehir", isNearby: true },
  bingol: { iata: "BGG", name: "Bingöl Airport" },
  bitlis: { iata: "MSR", name: "Muş Airport", isNearby: true },
  bolu: { iata: "SAW", name: "Istanbul Sabiha Gökçen", isNearby: true },
  burdur: { iata: "ISE", name: "Isparta Süleyman Demirel", isNearby: true },
  bursa: { iata: "YEI", name: "Bursa Yenişehir Airport" },
  canakkale: { iata: "CKZ", name: "Çanakkale Airport" },
  cankiri: { iata: "ESB", name: "Ankara Esenboğa", isNearby: true },
  corum: { iata: "MZH", name: "Amasya Merzifon", isNearby: true },
  denizli: { iata: "DNZ", name: "Denizli Çardak Airport" },
  diyarbakir: { iata: "DIY", name: "Diyarbakır Airport" },
  duzce: { iata: "SAW", name: "Istanbul Sabiha Gökçen", isNearby: true },
  edirne: { iata: "IST", name: "Istanbul Airport", isNearby: true },
  elazig: { iata: "EZS", name: "Elazığ Airport" },
  erzincan: { iata: "ERC", name: "Erzincan Yıldırım Akbulut" },
  erzurum: { iata: "ERZ", name: "Erzurum Airport" },
  eskisehir: { iata: "AOE", name: "Eskişehir Hasan Polatkan" },
  gaziantep: { iata: "GZT", name: "Gaziantep Airport" },
  giresun: { iata: "OGU", name: "Ordu-Giresun Airport" },
  gumushane: { iata: "TZX", name: "Trabzon Airport", isNearby: true },
  hakkari: { iata: "YKO", name: "Hakkari Yüksekova Airport" },
  hatay: { iata: "HTY", name: "Hatay Airport" },
  igdir: { iata: "IGD", name: "Iğdır Şehit Bülent Aydın" },
  isparta: { iata: "ISE", name: "Isparta Süleyman Demirel" },
  istanbul: { iata: "IST", name: "Istanbul (IST / SAW)" },
  izmir: { iata: "ADB", name: "İzmir Adnan Menderes" },
  kahramanmaras: { iata: "KCM", name: "Kahramanmaraş Airport" },
  karabuk: { iata: "ONQ", name: "Zonguldak Airport", isNearby: true },
  karaman: { iata: "KYA", name: "Konya Airport", isNearby: true },
  kars: { iata: "KSY", name: "Kars Harakani Airport" },
  kastamonu: { iata: "KFS", name: "Kastamonu Airport" },
  kayseri: { iata: "ASR", name: "Kayseri Erkilet Airport" },
  kirikkale: { iata: "ESB", name: "Ankara Esenboğa", isNearby: true },
  kirklareli: { iata: "IST", name: "Istanbul Airport", isNearby: true },
  kirsehir: { iata: "NAV", name: "Nevşehir Kapadokya", isNearby: true },
  kilis: { iata: "GZT", name: "Gaziantep Airport", isNearby: true },
  kocaeli: { iata: "SAW", name: "Istanbul Sabiha Gökçen", isNearby: true },
  konya: { iata: "KYA", name: "Konya Airport" },
  kutahya: { iata: "KZR", name: "Zafer Airport" },
  malatya: { iata: "MLX", name: "Malatya Airport" },
  manisa: { iata: "ADB", name: "İzmir Adnan Menderes", isNearby: true },
  mardin: { iata: "MQM", name: "Mardin Prof. Dr. Aziz Sancar" },
  mersin: { iata: "COV", name: "Çukurova Int'l Airport" },
  mugla: { iata: "BJV", name: "Milas-Bodrum / Dalaman (DLM)" },
  mus: { iata: "MSR", name: "Muş Sultan Alparslan" },
  nevsehir: { iata: "NAV", name: "Nevşehir Kapadokya Airport" },
  nigde: { iata: "ASR", name: "Kayseri Airport", isNearby: true },
  ordu: { iata: "OGU", name: "Ordu-Giresun Airport" },
  osmaniye: { iata: "COV", name: "Çukurova Int'l Airport", isNearby: true },
  rize: { iata: "RZV", name: "Rize-Artvin Airport" },
  sakarya: { iata: "SAW", name: "Istanbul Sabiha Gökçen", isNearby: true },
  samsun: { iata: "SZF", name: "Samsun Çarşamba Airport" },
  sanliurfa: { iata: "GNY", name: "Şanlıurfa GAP Airport" },
  siirt: { iata: "SXZ", name: "Siirt Airport" },
  sinop: { iata: "NOP", name: "Sinop Airport" },
  sirnak: { iata: "NKT", name: "Şırnak Şerafettin Elçi" },
  sivas: { iata: "VAS", name: "Sivas Nuri Demirağ Airport" },
  tekirdag: { iata: "IST", name: "Istanbul / Çorlu (TEQ)" },
  tokat: { iata: "TJK", name: "Tokat Airport" },
  trabzon: { iata: "TZX", name: "Trabzon Airport" },
  tunceli: { iata: "EZS", name: "Elazığ Airport", isNearby: true },
  usak: { iata: "USQ", name: "Uşak / İzmir (ADB)", isNearby: true },
  van: { iata: "VAN", name: "Van Ferit Melen Airport" },
  yalova: { iata: "SAW", name: "Istanbul Sabiha Gökçen", isNearby: true },
  yozgat: { iata: "ASR", name: "Kayseri Airport", isNearby: true },
  zonguldak: { iata: "ONQ", name: "Zonguldak Çaycuma Airport" },
};

// YHT (High-Speed Train) cities
const YHT_CITIES = new Set([
  "istanbul",
  "kocaeli",
  "sakarya",
  "bilecik",
  "eskisehir",
  "ankara",
  "konya",
  "karaman",
  "kirikkale",
  "yozgat",
  "sivas",
]);

// Iconic Scenic Express lines (Doğu Ekspresi, Van Gölü Ekspresi)
const EASTERN_EXPRESS_CITIES = new Set(["kars", "erzurum", "erzincan", "kayseri"]);
const VAN_EXPRESS_CITIES = new Set(["van", "bitlis", "mus", "elazig", "malatya"]);

// Active TCDD Mainline & Regional passenger rail cities
const REGIONAL_RAIL_CITIES = new Set([
  "izmir",
  "aydin",
  "denizli",
  "manisa",
  "usak",
  "afyonkarahisar",
  "balikesir",
  "kutahya",
  "isparta",
  "burdur",
  "adana",
  "mersin",
  "osmaniye",
  "gaziantep",
  "diyarbakir",
  "batman",
  "siirt",
  "samsun",
  "amasya",
  "zonguldak",
  "karabuk",
  "cankiri",
  "edirne",
  "tekirdag",
  "kirklareli",
  "nigde",
]);

export function getCityAirportInfo(cityId: string): AirportInfo {
  return CITY_AIRPORTS[cityId] ?? { iata: "IST", name: "Istanbul Airport", isNearby: true };
}

export function getCityRailInfo(cityId: string): RailInfo | null {
  if (YHT_CITIES.has(cityId)) {
    return {
      type: "yht",
      badge: {
        tr: "YHT (Hızlı Tren)",
        en: "High-Speed Train (YHT)",
        de: "Hochgeschwindigkeitszug (YHT)",
        pl: "Kolej Dużych Prędkości (YHT)",
        ru: "Скоростной поезд (YHT)",
        nl: "Hogesnelheidstrein (YHT)",
        lt: "Greitasis traukinys (YHT)",
      },
      note: {
        tr: "TCDD Yüksek Hızlı Tren hattı üzerinde — resmi e-Bilet ile komisyonsuz al.",
        en: "Directly on Turkey’s High-Speed Rail network — book official TCDD tickets.",
        de: "Direkt am türkischen Hochgeschwindigkeitsnetz – offizielle TCDD-Tickets.",
        pl: "Bezpośrednio w sieci szybkich kolei Turcji – oficjalne bilety TCDD.",
        ru: "Напрямую на линии скоростных поездов Турции — официальные билеты TCDD.",
        nl: "Direct aan het Turkse hogesnelheidsnetwerk – officiële TCDD-tickets.",
        lt: "Tiesiogiai Turkijos greitųjų traukinių tinkle – oficialūs TCDD bilietai.",
      },
    };
  }
  if (EASTERN_EXPRESS_CITIES.has(cityId)) {
    return {
      type: "express",
      badge: {
        tr: "Doğu Ekspresi",
        en: "Eastern Express Train",
        de: "Ost-Express (Doğu Ekspresi)",
        pl: "Ekspres Wschodni",
        ru: "Восточный экспресс",
        nl: "Oost-Express trein",
        lt: "Rytų ekspresas",
      },
      note: {
        tr: "Efsanevi Ankara–Kars Doğu Ekspresi güzergahında! TCDD e-Bilet’ten yerini ayırt.",
        en: "On the iconic scenic Ankara–Kars Eastern Express route — book via TCDD.",
        de: "Auf der legendären Strecke des Ost-Express (Ankara–Kars) – über TCDD buchen.",
        pl: "Na kultowej trasie Ekspresu Wschodniego Ankara–Kars – rezerwuj w TCDD.",
        ru: "На знаменитом живописном маршруте Анкара–Карс — бронируйте на TCDD.",
        nl: "Op de iconische schilderachtige route Ankara–Kars – boek via TCDD.",
        lt: "Legendiniame Ankaros–Karso Rytų ekspreso maršrute – rezervuokite TCDD.",
      },
    };
  }
  if (VAN_EXPRESS_CITIES.has(cityId)) {
    return {
      type: "express",
      badge: {
        tr: "Van Gölü Ekspresi",
        en: "Lake Van Express",
        de: "Vansee-Express",
        pl: "Ekspres Jeziora Van",
        ru: "Экспресс озера Ван",
        nl: "Vanmeer-Express",
        lt: "Vano ežero ekspresas",
      },
      note: {
        tr: "Ankara–Tatvan (Van Gölü) manzaralı tren hattı üzerinde — TCDD e-Bilet.",
        en: "Served by the scenic Ankara–Lake Van Express sleeper train via TCDD.",
        de: "Auf der malerischen Strecke des Vansee-Express – offizielle TCDD-Tickets.",
        pl: "Obsługiwane przez malowniczy pociąg Lake Van Express przez TCDD.",
        ru: "Обслуживается живописным поездом «Экспресс озера Ван» через TCDD.",
        nl: "Bereikbaar met de schilderachtige Lake Van Express-trein via TCDD.",
        lt: "Aptarnaujama vaizdingo „Lake Van Express“ traukinio per TCDD.",
      },
    };
  }
  if (REGIONAL_RAIL_CITIES.has(cityId)) {
    return {
      type: "regional",
      badge: {
        tr: "TCDD Tren",
        en: "TCDD Regional Rail",
        de: "TCDD Regionalzug",
        pl: "Pociąg regionalny TCDD",
        ru: "Поезд TCDD",
        nl: "TCDD Regiotrein",
        lt: "TCDD traukinys",
      },
      note: {
        tr: "TCDD anahat ve bölgesel tren seferleriyle ulaşılabilir — resmi e-Bilet.",
        en: "Connected by TCDD mainline & regional trains — check schedules on TCDD.",
        de: "Mit TCDD-Fern- und Regionalzügen erreichbar – Fahrpläne bei TCDD.",
        pl: "Połączenia pociągami głównymi i regionalnymi TCDD.",
        ru: "Доступно поездами дальнего и регионального следования TCDD.",
        nl: "Bereikbaar met TCDD-hoofd- en regiotreinen.",
        lt: "Pasiekiama TCDD pagrindiniais ir regioniniais traukiniais.",
      },
    };
  }
  return null;
}

export function getFlightBookingUrl(iata: string): string {
  return `https://www.aviasales.com/?destination_iata=${encodeURIComponent(iata)}`;
}

export function getTrainBookingUrl(): string {
  return "https://ebilet.tcddtasimacilik.gov.tr/";
}

export function getBusBookingUrl(language: Language): string {
  if (language === "tr") {
    return "https://www.obilet.com/otobus-bileti";
  }
  return "https://www.busbud.com/en/c/turkey";
}
