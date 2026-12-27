import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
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

const NEW_PLACES = [
  // ÇORUM (+6)
  {
    id: "corum-alacahoyuk",
    cityId: "corum",
    wikiQuery: "Alaca Hoyuk Sphinx Gate Corum",
    name: { tr: "Alacahöyük Ören Yeri ve Sfenksli Kapı", en: "Alacahöyük Ancient City & Sphinx Gate" },
    category: "historical",
    neighborhood: "Alaca",
    lat: 40.2344,
    lng: 34.6964,
    rating: 4.8,
    reviewCount: 4200,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:00 - 18:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Hatti Kral Mezarları, güneş kurslarının bulunduğu 4500 yıllık uygarlık merkezi ve anıtsal Sfenksli Kapı.",
      en: "4,500-year-old Hattian and Hittite religious capital famed for its monumental Sphinx Gate and royal sun-disc tombs.",
    },
    description: {
      tr: "Hattuşa'ya sadece 35 km mesafedeki Alacahöyük, Cumhuriyet tarihinin Atatürk'ün emriyle başlatılan ilk milli kazısı olup anıtsal Sfenksli Kapısı ve kral mezarlarıyla Anadolu arkeolojisinin kalbidir.",
      en: "Just 35 km from Hattusa, Alacahöyük was Turkey's first national excavation—home to the iconic Bronze Age Sphinx Gate and royal burials.",
    },
    insiderTip: {
      tr: "Hattuşa ve Yazılıkaya ile aynı gün gez; Alacahöyük Müzesi de hemen ören yerinin içindedir.",
      en: "Combine with Hattusa and Yazılıkaya on a single Hittite heritage day trip.",
    },
    tags: { tr: ["Hitit", "Hatti", "Antik Kent"], en: ["Hittite", "Bronze Age", "Ancient"] },
    mustSee: true,
  },
  {
    id: "corum-saat-kulesi",
    cityId: "corum",
    wikiQuery: "Corum Clock Tower",
    name: { tr: "Çorum Saat Kulesi ve Tarihi Velipaşa Hanı", en: "Çorum Clock Tower & Historic Velipaşa Han" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 40.5489,
    lng: 34.9533,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "1894 yapımı sarı kesme taş Saat Kulesi, çevresindeki taze leblebi dükkanları ve restore edilmiş tarihi konaklar.",
      en: "1894 golden-stone Clock Tower anchoring downtown Çorum, surrounded by warm roasted-chickpea (leblebi) shops and historic khans.",
    },
    description: {
      tr: "Yedi Sekiz Hasan Paşa tarafından 1894'te yaptırılan 27.5 metrelik Saat Kulesi, Çorum meydanının kalbidir. Hemen arkasındaki tarihi Velipaşa Hanı'nda yöresel İskilip dolması tadılabilir.",
      en: "Rising 27.5 meters in the heart of town, the 1894 Clock Tower stands beside historic Velipaşa Han and bustling leblebi roasters.",
    },
    insiderTip: {
      tr: "Saat Kulesi çevresindeki fırınlardan sıcak sıcak yeni kavrulmuş Çorum leblebisi alıp İskilip dolması dene!",
      en: "Grab warm freshly roasted Çorum leblebi right off the square and try slow-steamed İskilip dolması.",
    },
    tags: { tr: ["Saat Kulesi", "Leblebi", "Meydan"], en: ["Clock Tower", "Leblebi", "Square"] },
  },
  {
    id: "corum-incez-kanyonu",
    cityId: "corum",
    wikiQuery: "Incesu Canyon Ortakoy Corum",
    name: { tr: "İncesu Kanyonu ve Kybele Kaya Kabartması", en: "İncesu Canyon & Kybele Rock Relief" },
    category: "nature",
    neighborhood: "Ortaköy",
    lat: 40.2586,
    lng: 35.2528,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "12 km uzunluğundaki sarp kanyon duvarına oyulmuş 2200 yıllık dev Ana Tanrıça Kybele kabartması ve yürüyüş yolu.",
      en: "Dramatic 12 km river canyon hiding a massive 2,200-year-old Hellenistic relief of Mother Goddess Kybele carved into sheer rock.",
    },
    description: {
      tr: "Çekerek Irmağı'nın açtığı 300 metre derinliğindeki İncesu Kanyonu, ahşap yürüyüş köprüleri, berrak akarsuyu ve kaya yüzeyindeki devasa Kybele kabartmasıyla doğa ve tarihi birleştirir.",
      en: "Carved 300 meters deep by the Çekerek River, İncesu Canyon pairs an easy riverside trail with an astonishing ancient cliffside goddess relief.",
    },
    insiderTip: {
      tr: "Şapinuva Hitit kentine sadece 15 dakika mesafededir; kanyon yürüyüşü için rahat spor ayakkabı giy.",
      en: "Wear comfortable sneakers for the canyon walkway—it's just 15 minutes from Hittite Shapinuwa.",
    },
    tags: { tr: ["Kanyon", "Kybele", "Doğa Yürüyüşü"], en: ["Canyon", "Relief", "Hiking"] },
    mustSee: true,
  },
  {
    id: "corum-osmancik-koyunbaba",
    cityId: "corum",
    wikiQuery: "Koyunbaba Bridge Osmancik Corum",
    name: { tr: "Koyunbaba Köprüsü ve Kandiber Kalesi (Osmancık)", en: "Koyunbaba Ottoman Bridge & Kandiber Castle" },
    category: "historical",
    neighborhood: "Osmancık",
    lat: 40.9711,
    lng: 34.8008,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Sultan II. Bayezid'in 1489'da Kızılırmak üzerine yaptırdığı 250 metrelik 19 gözlü görkemli Osmanlı taş köprüsü.",
      en: "1489 monumental 19-arch Ottoman stone bridge spanning 250 meters across the Kızılırmak River beneath Kandiber Castle.",
    },
    description: {
      tr: "535 yıldır Kızılırmak'ın iki yakasını bağlayan Koyunbaba Köprüsü, hemen arkasında sarp kayalıklara kurulu Kandiber Kalesi ile Anadolu'nun en uzun ve zarif tarihi köprülerindendir.",
      en: "Connecting the banks of Turkey's longest river since 1489, Koyunbaba Bridge is framed dramatically by hilltop Kandiber Castle.",
    },
    insiderTip: {
      tr: "Osmancık'tan geçerken meşhur coğrafi işaretli Osmancık pirincinden almayı unutma!",
      en: "Osmancık is famous across Turkey for its prized heirloom rice—grab a bag from a local shop.",
    },
    tags: { tr: ["Osmanlı Köprüsü", "Kızılırmak", "Kale"], en: ["Ottoman Bridge", "River", "Castle"] },
  },
  {
    id: "corum-iskilip-kaya-mezarlari",
    cityId: "corum",
    wikiQuery: "Iskilip Castle and Rock Tombs Corum",
    name: { tr: "İskilip Kalesi, Kaya Mezarları ve Tarihi Arasta", en: "İskilip Castle, Rock Tombs & Historic Crafts Bazaar" },
    category: "historical",
    neighborhood: "İskilip",
    lat: 40.7353,
    lng: 34.4736,
    rating: 4.7,
    reviewCount: 2500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Sarp kireçtaşı kalesinin eteklerine oyulmuş Roma kaya mezarları ve ahşap oymacılarla dolu tarihi İskilip sokakları.",
      en: "Sheer limestone fortress with carved Roman rock tombs rising above historic Ottoman timber streets and artisan workshops.",
    },
    description: {
      tr: "Anadolu'nun en otantik tarih kasabalarından İskilip, 100 metrelik kayalık üzerindeki kalesi, ayakkabıcı-semerci arastası ve meşhur İskilip dolmasıyla kültür gezginlerinin gizli favorisidir.",
      en: "An unspoiled Anatolian heritage town crowned by a 100m cliff citadel and traditional leather and woodcraft workshops.",
    },
    insiderTip: {
      tr: "İskilip'te 12 saat buharda pişen gerçek İskilip dolması için öğleden önce gel (erken tükenir!).",
      en: "Arrive before lunch if you want to taste authentic 12-hour steamed İskilip dolması—it sells out fast.",
    },
    tags: { tr: ["Kaya Mezarları", "Kale", "Gastronomi"], en: ["Rock Tombs", "Castle", "Food"] },
  },
  {
    id: "corum-kargi-yaylasi",
    cityId: "corum",
    wikiQuery: "Kargi Plateau Corum",
    name: { tr: "Kargı Yaylası ve Abdullah Yaylası", en: "Kargı Alpine Plateau & Pine Forests" },
    category: "nature",
    neighborhood: "Kargı",
    lat: 41.1922,
    lng: 34.4864,
    rating: 4.7,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "1500 metre rakımda geleneksel ahşap yayla evleri, buz gibi pınarlar ve meşhur Kargı tulum peyniri.",
      en: "1,500m pine-forested alpine plateau dotted with traditional wooden chalets and famous artisan Kargı tulum cheese.",
    },
    description: {
      tr: "Karadeniz ile İç Anadolu sınırındaki Kargı Yaylası, sık çam ormanları, serin yaz havası ve otantik ahşap yayla mimarisiyle huzurlu bir doğa kaçamağı sunar.",
      en: "Straddling the Black Sea and Central Anatolian highlands, Kargı offers crisp mountain air and timeless wooden plateau houses.",
    },
    insiderTip: {
      tr: "Kargı'da koyun-keçi sütünden yapılan meşhur Kargı tulum peynirini mutlaka tadıp al.",
      en: "Sample authentic mountain-aged Kargı tulum cheese from local plateau producers.",
    },
    tags: { tr: ["Yayla", "Çam Ormanı", "Doğa"], en: ["Plateau", "Pine Forest", "Nature"] },
  },

  // ELAZIĞ (+6)
  {
    id: "elazig-keban-baraji-cir-cir",
    cityId: "elazig",
    wikiQuery: "Circir Waterfall Keban Elazig",
    name: { tr: "Çırçır Şelalesi ve Keban Baraj Gölü", en: "Çırçır Waterfall & Keban Lake (Euphrates)" },
    category: "nature",
    neighborhood: "Keban",
    lat: 38.7986,
    lng: 38.7453,
    rating: 4.7,
    reviewCount: 5800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 22:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "1974'te Keban Barajı ile doğan dünyanın en genç doğal şelalesi; Fırat kıyısında taze alabalık ziyafeti.",
      en: "One of the world's youngest waterfalls, born in 1974 beside Keban Dam—famous for riverside Euphrates trout dining.",
    },
    description: {
      tr: "Keban Baraj Gölü'nün sularının kayalardan süzülmesiyle 1974'te oluşan Çırçır Şelalesi, serin su sesi ve hemen şelalenin dibindeki ahşap alabalık restoranlarıyla Elazığ'ın en sevilen gezisidir.",
      en: "Created naturally by groundwater seepage after Keban Dam filled in 1974, Çırçır pairs rushing cascades with iconic trout restaurants.",
    },
    insiderTip: {
      tr: "Şelale kenarındaki masalarda taze Fırat alabalığı yiyip Keban Baraj duvarını mutlaka gör!",
      en: "Book a table right beside the waterfall for sizzling clay-pot trout.",
    },
    tags: { tr: ["Şelale", "Fırat", "Alabalık"], en: ["Waterfall", "Euphrates", "Trout"] },
    mustSee: true,
  },
  {
    id: "elazig-buzluk-magarasi",
    cityId: "elazig",
    wikiQuery: "Buzluk Cave Harput Elazig",
    name: { tr: "Harput Buzluk Mağarası (Yazın Buz Tutan Doğa Harikası)", en: "Harput Natural Ice Cave (Buzluk)" },
    category: "nature",
    neighborhood: "Harput",
    lat: 38.7206,
    lng: 39.2775,
    rating: 4.6,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Dışarıda 40°C yaz sıcağı varken içinde doğal buz sarkıtları oluşan jeomorfolojik doğa mucizesi.",
      en: "Astonishing geological wonder where natural icicles form inside the cave during 40°C summer heat, while staying warm in winter.",
    },
    description: {
      tr: "Harput Kalesi'ne 6 km mesafedeki Buzluk Mağarası, özel hava sirkülasyonu sayesinde yaz aylarında sıfırın altına düşerek doğal buz tabakaları oluşturur; kışın ise sıcak hava üfler.",
      en: "Thanks to reverse thermal airflow, Harput's Buzluk Cave freezes solid in midsummer and stays surprisingly mild in winter.",
    },
    insiderTip: {
      tr: "Temmuz–Ağustos'ta Harput'u gezerken uğra; mağaranın girişinde bile yüzüne buz gibi klima etkisi vurur!",
      en: "Visit in July or August—stepping near the entrance feels like walking into a natural mountain freezer.",
    },
    tags: { tr: ["Mağara", "Doğa Harikası", "Harput"], en: ["Ice Cave", "Natural Wonder", "Harput"] },
  },
  {
    id: "elazig-saklikapi-kanyonu",
    cityId: "elazig",
    wikiQuery: "Saklikapi Canyon Baskil Elazig",
    name: { tr: "Saklıkapı ve Kara Leylek Kanyonları (Fırat Tekne Turu)", en: "Saklıkapı & Black Stork Canyons (Euphrates)" },
    category: "nature",
    neighborhood: "Baskil",
    lat: 38.4936,
    lng: 38.7428,
    rating: 4.9,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Yürüyüş ücretsiz / Tekne ücretli", en: "Hike free / Boat tour paid" },
    hours: "08:00 - 19:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "2019'da keşfedilen milyonlarca yıllık dar karstik kanyon ve Fırat Nehri üzerinde sarp kayalıklar arasında tekne turu.",
      en: "Recently discovered narrow karst slot canyon and dramatic Black Stork cliffs explored by boat on the Euphrates.",
    },
    description: {
      tr: "Milyonlarca yıl önce Fırat'ın aşındırdığı 4 km'lik Saklıkapı Kanyonu ve sadece teknelerle ulaşılan Kara Leylek Kanyonu, Doğu Anadolu'nun en etkileyici yeni keşif rotasıdır.",
      en: "Carved over millions of years along the Euphrates, these twin canyons offer dramatic slot-canyon walks and turquoise river boat rides.",
    },
    insiderTip: {
      tr: "Kanyonun Fırat'a açıldığı noktada küçük yerel teknelerle Kara Leylek Kanyonu turu yapmayı unutma!",
      en: "Take a local boat from the canyon mouth to glide beneath the soaring cliffs of Black Stork Canyon.",
    },
    tags: { tr: ["Kanyon", "Tekne Turu", "Fırat"], en: ["Canyon", "Boat Tour", "Euphrates"] },
    mustSee: true,
  },
  {
    id: "elazig-kapali-carsi",
    cityId: "elazig",
    wikiQuery: "Elazig Covered Bazaar",
    name: { tr: "Elazığ Tarihi Kapalı Çarşı (Orcik ve Peynirli Ekmek)", en: "Elazığ Historic Covered Bazaar" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 38.6744,
    lng: 39.2225,
    rating: 4.7,
    reviewCount: 6200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Cevizli orcik (sucuk), Ağın leblebisi, tulum peyniri ve taş fırından sıcak peynirli ekmek kokularıyla dolu yerel çarşı.",
      en: "Bustling traditional market filled with walnut orcik (grape-molasses treat), Ağın chickpeas, and wood-fired cheese flatbread.",
    },
    description: {
      tr: "Elazığ'ın en otantik gastronomik kalbi olan Kapalı Çarşı, yöresel baharatçılar, kuru yemişçiler ve hemen sokak başlarındaki taş fırınlarıyla şehrin gerçek ruhunu yansıtır.",
      en: "The culinary heart of Elazığ—sample local walnut orcik, mountain cheeses, and piping-hot peynirli ekmek straight from stone ovens.",
    },
    insiderTip: {
      tr: "Çarşıda mutlaka sıcak taş fırın 'peynirli ekmek' ve hakiki cevizli Elazığ orciği tat!",
      en: "Don't leave without trying hot stone-oven peynirli ekmek and walnut-filled grape-molasses orcik.",
    },
    tags: { tr: ["Çarşı", "Gastronomi", "Orcik"], en: ["Bazaar", "Food", "Local Treats"] },
  },
  {
    id: "elazig-harput-balakgazi",
    cityId: "elazig",
    wikiQuery: "Harput Balakgazi Park Elazig",
    name: { tr: "Balakgazi Parkı ve Cam Seyir Terası (Harput)", en: "Balakgazi Park & Harput Glass Terrace" },
    category: "nature",
    neighborhood: "Harput",
    lat: 38.7056,
    lng: 39.2533,
    rating: 4.7,
    reviewCount: 4900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Elazığ Ovası'na kuş bakışı bakan Harput uçurum kenarı cam seyir terası ve gün batımı çay bahçeleri.",
      en: "Cliffside glass observation deck high in historic Harput offering sweeping sunset views over the Elazığ plain.",
    },
    description: {
      tr: "Harput'un en yüksek uçurum kenarında yer alan Balakgazi Parkı, akşam şehrin ışıklarını izlemek ve meşhur Harput dibek kahvesi içmek için en keyifli noktadır.",
      en: "Perched on Harput's dramatic ridge, Balakgazi Park is the best sunset terrace for Turkish dibek coffee overlooking the valley.",
    },
    insiderTip: {
      tr: "Gün batımında Harput Kalesi gezisinin hemen ardından buraya geçip dibek kahvesi iç!",
      en: "Finish your Harput Castle walk here at sunset with a cup of aromatic Harput dibek coffee.",
    },
    tags: { tr: ["Seyir Terası", "Gün Batımı", "Harput"], en: ["Viewpoint", "Sunset", "Harput"] },
  },
  {
    id: "elazig-palu-kalesi-koprusu",
    cityId: "elazig",
    wikiQuery: "Palu Bridge and Castle Elazig",
    name: { tr: "Palu Kalesi (Urartu) ve Tarihi Palu Köprüsü", en: "Palu Urartian Citadel & Historic Murat Bridge" },
    category: "historical",
    neighborhood: "Palu",
    lat: 38.6989,
    lng: 39.9278,
    rating: 4.7,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Murat Nehri kıyısında 2800 yıllık Urartu çivi yazılı kaya kalesi ve Roma–Artuklu döneminden kalma kemerli taş köprü.",
      en: "2,800-year-old Urartian cuneiform cliff citadel overlooking an ancient stone bridge across the Murat River.",
    },
    description: {
      tr: "Urartu Kralı Menua'nın çivi yazılı kitabesini barındıran sarp Palu Kalesi, hemen altındaki tarihi Murat Nehri köprüsü ve eski hamam-kilise kalıntılarıyla doğunun gizli tarih hazinesidir.",
      en: "Carved with a 2,800-year-old Urartian royal inscription, Palu Citadel towers above a graceful stone bridge over the Murat River.",
    },
    insiderTip: {
      tr: "Kalenin üst kısmındaki Urartu çivi yazılı kitabesi ve Murat Nehri kıvrımı nefes kesicidir.",
      en: "Climb up for the Urartian cuneiform rock inscription and dramatic bends of the Murat River below.",
    },
    tags: { tr: ["Urartu", "Kale", "Tarihi Köprü"], en: ["Urartian", "Citadel", "Historic Bridge"] },
  },

  // ERZİNCAN (+6)
  {
    id: "erzincan-ergan-dagi",
    cityId: "erzincan",
    wikiQuery: "Ergan Mountain Ski Center Erzincan",
    name: { tr: "Ergan Dağı Kayak Merkezi ve Ardıçlı Gölü", en: "Mount Ergan Ski Resort & Alpine Lake" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 39.6311,
    lng: 39.5067,
    rating: 4.8,
    reviewCount: 5100,
    priceLevel: "moderate",
    entryFee: { tr: "Gondol / skipass ücretli", en: "Gondola / ski pass paid" },
    hours: "09:00 - 17:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Munzur Dağları'nın eteklerinde 12 km'lik Türkiye'nin en uzun kesintisiz kayak pistlerinden biri ve modern gondol.",
      en: "Modern alpine resort on the Munzur Mountains with one of Turkey's longest continuous ski runs (12 km) and scenic gondola.",
    },
    description: {
      tr: "Erzincan merkeze sadece 15 dakika mesafedeki Ergan Dağı, kışın toz karlı uzun pistleri, yazın ise Ardıçlı Gölü çevresindeki serin dağ havası ve gondol keyfiyle dört mevsim caziptir.",
      en: "Just 15 minutes from downtown Erzincan, Mount Ergan offers powdery winter slopes and cool summer gondola views over Ardıçlı Lake.",
    },
    insiderTip: {
      tr: "Yazın bile gondolla zirveye çıkıp Munzur Dağları'nın karlı tepelerine karşı kahve içebilirsin!",
      en: "Even in summer, ride the gondola up for crisp mountain air and views of the Munzur peaks.",
    },
    tags: { tr: ["Kayak", "Munzur", "Gondol"], en: ["Skiing", "Mountains", "Gondola"] },
    mustSee: true,
  },
  {
    id: "erzincan-mama-hatun-kulliyesi",
    cityId: "erzincan",
    wikiQuery: "Mama Hatun Complex Tercan Erzincan",
    name: { tr: "Mama Hatun Külliyesi ve Kervansarayı (Tercan)", en: "Mama Hatun Saltukid Mausoleum & Caravanserai" },
    category: "historical",
    neighborhood: "Tercan",
    lat: 39.7764,
    lng: 40.3822,
    rating: 4.8,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "1192'de Saltuklu kadın hükümdar Mama Hatun'un yaptırdığı, Anadolu'da eşi benzeri olmayan dairesel surlu kümbet.",
      en: "1192 architectural masterpiece built by female Saltukid ruler Mama Hatun—a unique circular walled tomb beside a grand Silk Road caravanserai.",
    },
    description: {
      tr: "Anadolu Türk tarihinin en özgün yapılarından biri olan Mama Hatun Külliyesi, yuvarlak taş duvarla çevrili dantel gibi işlenmiş kümbeti, hamamı ve dev kervansaray kapısıyla UNESCO Geçici Listesi'ndedir.",
      en: "On the UNESCO Tentative List, this 12th-century complex pairs a scalloped conical tomb inside a circular stone enclosure with a monumental caravanserai.",
    },
    insiderTip: {
      tr: "Erzincan–Erzurum yolu üzerindedir; taş işçiliği detaylarını görmek için 30 dakikalık mola kesinlikle değer!",
      en: "Right off the Erzincan–Erzurum highway—worth a 30-minute stop for its extraordinary 12th-century stone carvings.",
    },
    tags: { tr: ["UNESCO", "Saltuklu", "Kervansaray"], en: ["UNESCO", "Medieval", "Caravanserai"] },
    mustSee: true,
  },
  {
    id: "erzincan-eksisu-mesire",
    cityId: "erzincan",
    wikiQuery: "Eksisu Mineral Spring Erzincan",
    name: { tr: "Ekşisu Doğal Maden Suyu ve Sazlıklar Kuş Cenneti", en: "Ekşisu Natural Sparkling Spring & Wetlands" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 39.7314,
    lng: 39.6156,
    rating: 4.6,
    reviewCount: 4400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Çeşmelerden bedava doğal gazlı maden suyu akan mesire alanı ve hemen arkasındaki 200 kuş türlü sulak alan.",
      en: "Unique park where naturally carbonated mineral water flows freely from stone fountains beside bird-rich wetlands.",
    },
    description: {
      tr: "Erzincan'ın meşhur doğal maden suyunun kaynağında yer alan Ekşisu, şişeni doldurup taze doğal soda içebileceğin çeşmeleri ve göçmen kuşların uğradığı sazlıklarıyla keyifli bir yerel duraktır.",
      en: "Fill your bottle straight from fountains pouring naturally fizzy mineral spring water, then stroll the tranquil reed wetlands.",
    },
    insiderTip: {
      tr: "Yanında boş bir matara getir; çeşmeden akan buz gibi doğal maden suyu sindirime harika gelir!",
      en: "Bring a reusable bottle to taste ice-cold naturally sparkling mineral water straight from the source.",
    },
    tags: { tr: ["Maden Suyu", "Kuş Cenneti", "Ücretsiz"], en: ["Mineral Spring", "Wetlands", "Free"] },
  },
  {
    id: "erzincan-altintepe",
    cityId: "erzincan",
    wikiQuery: "Altintepe Urartian Fortress Erzincan",
    name: { tr: "Altıntepe Urartu Kalesi ve Tapınağı", en: "Altıntepe Urartian Hilltop Fortress" },
    category: "historical",
    neighborhood: "Üzümlü",
    lat: 39.6969,
    lng: 39.6447,
    rating: 4.5,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "MÖ 9. yüzyıldan kalma Urartu tapınağı, kral mezarları ve Erzincan Ovası'na hakim 60 metrelik antik tepe.",
      en: "9th-century BC Urartian hilltop citadel preserving an ancient temple, royal tombs, and panoramic views of the Erzincan plain.",
    },
    description: {
      tr: "Urartuların en batıdaki güçlü kalesi Altıntepe, anıtsal taş duvarları, duvar resimli kabul salonu (apadana) ve çevresindeki meşhur Cimin üzümü bağlarıyla tarih meraklılarını çeker.",
      en: "The westernmost major Urartian stronghold, rising above vineyards famous for Erzincan's sweet purple Cimin grapes.",
    },
    insiderTip: {
      tr: "Ağustos–Ekim arası Üzümlü'de coğrafi işaretli siyah Cimin üzümünden mutlaka tadıp al!",
      en: "In late summer/autumn, pick up sweet local Cimin grapes from roadside growers in Üzümlü.",
    },
    tags: { tr: ["Urartu", "Antik Kent", "Tarih"], en: ["Urartian", "Ancient", "History"] },
  },
  {
    id: "erzincan-bakircilar-carsisi",
    cityId: "erzincan",
    wikiQuery: "Erzincan Coppersmith Bazaar",
    name: { tr: "Erzincan Bakırcılar Çarşısı ve Tulum Peyniri Dükkanları", en: "Erzincan Coppersmiths & Tulum Cheese Bazaar" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 39.7486,
    lng: 39.4919,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 19:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "El işlemesi Erzincan bakır semaverleri, kahve takımları ve Türkiye'nin en ünlü gerçek deri tulum peyniri.",
      en: "Traditional artisan district famous for hand-engraved Erzincan copperware and Turkey's finest mountain tulum cheese.",
    },
    description: {
      tr: "Asırlık bakır işleme sanatının yaşadığı çarşıda ustaların elinden çıkan bakır cezveleri izleyebilir, hemen yan sokaklarda hakiki Erzincan tulum peyniri ve balı tadabilirsin.",
      en: "Watch master artisans engrave intricate copper coffee sets and taste tangy, crumbly Erzincan tulum cheese.",
    },
    insiderTip: {
      tr: "Gerçek Erzincan tulum peynirini vakumlatıp yanına al; yanında sıcak Erzincan döneri de efsanedir!",
      en: "Ask the cheesemonger to vacuum-seal a block of authentic Erzincan tulum cheese for your trip home.",
    },
    tags: { tr: ["Bakırcılar", "Tulum Peyniri", "Çarşı"], en: ["Copperware", "Tulum Cheese", "Bazaar"] },
  },
  {
    id: "erzincan-kemah-kalesi",
    cityId: "erzincan",
    wikiQuery: "Kemah Castle Erzincan",
    name: { tr: "Kemah Kalesi ve Sultan Melik Türbesi", en: "Kemah Cliff Citadel & Sultan Melik Tomb" },
    category: "historical",
    neighborhood: "Kemah",
    lat: 39.6039,
    lng: 39.0356,
    rating: 4.7,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Karasu (Fırat) Nehri üzerindeki sarp doğal kayalıkta Mengüceklilerin başkenti Kemah Kalesi ve 1190 tarihli kümbet.",
      en: "Dramatic cliff-top fortress of the medieval Mengujekid dynasty rising sheer above the Euphrates alongside a 1190 brick tomb.",
    },
    description: {
      tr: "Evliya Çelebi'nin 'göğe baş uzatmış' diye anlattığı Kemah Kalesi, üç tarafı uçurumlarla çevrili doğal konumu ve hemen karşısındaki geometrik tuğla işçilikli Sultan Melik Türbesi ile etkileyicidir.",
      en: "Surrounded on three sides by sheer river cliffs, medieval Kemah Citadel pairs with the intricate 12th-century brickwork of Sultan Melik's tomb.",
    },
    insiderTip: {
      tr: "Kemah'ın doğal kaynak tuzu (Kemah tuzu) Türkiye'nin en saf kaya tuzlarındandır; mutlaka al.",
      en: "Pick up famous mineral-rich Kemah natural spring salt from a local village shop.",
    },
    tags: { tr: ["Kale", "Mengücekli", "Fırat"], en: ["Castle", "Medieval", "Euphrates"] },
  },

  // BİTLİS (+6)
  {
    id: "bitlis-kalesi-tarihi-carsi",
    cityId: "bitlis",
    wikiQuery: "Bitlis Castle",
    name: { tr: "Bitlis Kalesi ve Tarihi Dere Üstü Çarşısı", en: "Bitlis Citadel & Historic Stone Bridges" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 38.4006,
    lng: 42.1086,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Büyük İskender'in komutanı Bedlis tarafından kurulan sarp kaya kalesi ve 'Beş Minare' türküsüne ilham veren eski şehir.",
      en: "Ancient volcanic-rock citadel founded in Alexander the Great's era, rising over Bitlis's storied 'Five Minarets' old town.",
    },
    description: {
      tr: "Vadi içindeki sarp volkanik kaya bloğuna oturan Bitlis Kalesi, etrafındaki Selçuklu camileri, taş köprüleri ve meşhur büryan kebabı fırınlarıyla Doğu'nun en karakterli şehir merkezidir.",
      en: "Perched on a steep rock outcrop in a narrow valley, Bitlis Castle anchors a historic town of stone bridges, mosques, and famous büryan kebab ovens.",
    },
    insiderTip: {
      tr: "Bitlis'te gerçek tandır büryan kebabı sabah erken saatlerde pişer; öğlene kalmadan ye!",
      en: "Authentic slow-pit Bitlis büryan lamb is best eaten late morning before the ovens sell out.",
    },
    tags: { tr: ["Kale", "Beş Minare", "Büryan"], en: ["Castle", "Old Town", "Büryan Kebab"] },
    mustSee: true,
  },
  {
    id: "bitlis-el-aman-hani",
    cityId: "bitlis",
    wikiQuery: "El Aman Caravanserai Bitlis",
    name: { tr: "El-Aman Hanı (Anadolu'nun En Büyük Kervansarayı)", en: "El-Aman Han (Anatolia's Largest Caravanserai)" },
    category: "historical",
    neighborhood: "Rahva, Merkez",
    lat: 38.4631,
    lng: 42.1794,
    rating: 4.7,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 19:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "16. yüzyılda İpek Yolu kervanlarını sert kış fırtınalarından korumak için yapılan 4000 m²'lik dev taş kervansaray.",
      en: "Monumental 16th-century Silk Road stone caravanserai spanning 4,000 m²—built to shelter caravans from fierce highland blizzards.",
    },
    description: {
      tr: "Bitlis–Tatvan yolu üzerindeki Rahva geçidinde yer alan El-Aman Hanı, kışın tipiden kurtulan yolcuların 'El-aman!' diyerek sığındığı, hamamlı, camili ve dev kemerli görkemli bir Osmanlı hanıdır.",
      en: "Named after the cry of relief ('El-aman!') from travelers escaping winter storms, this massive stone fortress-inn is a Silk Road marvel.",
    },
    insiderTip: {
      tr: "Bitlis ile Tatvan arasında tam yol üstündedir; avluda çay içip 450 yıllık kemerleri fotoğrafla.",
      en: "Right on the main road between Bitlis and Tatvan—stop for tea beneath its 450-year-old vaulted arches.",
    },
    tags: { tr: ["Kervansaray", "İpek Yolu", "Osmanlı"], en: ["Caravanserai", "Silk Road", "Ottoman"] },
  },
  {
    id: "bitlis-tatvan-sahili",
    cityId: "bitlis",
    wikiQuery: "Tatvan Lake Van Coast Bitlis",
    name: { tr: "Tatvan Van Gölü Sahili ve Feribot İskelesi", en: "Tatvan Lake Van Waterfront & Pier" },
    category: "nature",
    neighborhood: "Tatvan",
    lat: 38.4919,
    lng: 42.2856,
    rating: 4.7,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Van Gölü'nün batı kıyısında palmiyeli sahil yürüyüş yolu, Süphan Dağı manzarası ve Nemrut Krateri'ne çıkış kapısı.",
      en: "Breezy western shore of Lake Van with sunset promenades, views of snow-capped Mount Süphan, and the gateway to Nemrut Crater.",
    },
    description: {
      tr: "Türkiye'nin en büyük gölü Van Gölü'nün en canlı sahil kasabası Tatvan, masmavi sodalı göl manzarası, dev tren feribotları ve sahil kafeleriyle bölge gezisinin en konforlu üssüdür.",
      en: "The lively lakeside hub on Lake Van's western shore, offering waterfront cafes, giant train ferries, and easy access to Nemrut Crater.",
    },
    insiderTip: {
      tr: "Nemrut Krater Gölü ve Ahlat Selçuklu Mezarlığı'nı gezmek için Tatvan'da konaklamak en pratik seçimdir.",
      en: "Base yourself in Tatvan for effortless day trips to both Nemrut Crater Lake and Ahlat.",
    },
    tags: { tr: ["Van Gölü", "Sahil", "Gün Batımı"], en: ["Lake Van", "Waterfront", "Sunset"] },
  },
  {
    id: "bitlis-ahlat-emir-bayindir",
    cityId: "bitlis",
    wikiQuery: "Emir Bayindir Tomb Ahlat",
    name: { tr: "Emir Bayındır Kümbeti ve Ahlat Harabe Şehir Mağaraları", en: "Emir Bayındır Tomb & Ahlat Cave Dwellings" },
    category: "historical",
    neighborhood: "Ahlat",
    lat: 38.7492,
    lng: 42.4956,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "1481 yapımı sütunlu galerisiyle Anadolu'nun en zarif Akkoyunlu kümbeti ve hemen yanındaki antik kaya evleri.",
      en: "1481 Aq Qoyunlu cylindrical stone mausoleum famed for its open colonnaded arcade, beside ancient volcanic rock dwellings.",
    },
    description: {
      tr: "Ahlat taşıyla işlenmiş sütunlu pencere kemerleriyle benzersiz bir mimariye sahip Emir Bayındır Kümbeti, hemen arkasındaki vadide yer alan eski Ahlat mağara evleriyle büyüleyici bir açık hava müzesidir.",
      en: "Carved from warm reddish Ahlat volcanic tuff, this 15th-century colonnaded tomb sits beside an ancient canyon of rock-hewn homes.",
    },
    insiderTip: {
      tr: "Ahlat Selçuklu Meydan Mezarlığı'na 5 dakika mesafededir; gün batımında Ahlat taşının kızıl rengi harika parlar.",
      en: "Just 5 minutes from the Seljuk Cemetery—golden hour makes the reddish volcanic tuff glow.",
    },
    tags: { tr: ["Kümbet", "Ahlat", "Mimari"], en: ["Mausoleum", "Ahlat", "Architecture"] },
    mustSee: true,
  },
  {
    id: "bitlis-adilcevaz-kef-kalesi",
    cityId: "bitlis",
    wikiQuery: "Adilcevaz Lake Van Suphan",
    name: { tr: "Adilcevaz Sahili, Tuğrul Bey Camii ve Süphan Dağı Seyri", en: "Adilcevaz Lake Van Shore & Mount Süphan View" },
    category: "nature",
    neighborhood: "Adilcevaz",
    lat: 38.8031,
    lng: 42.7356,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "4058 metrelik Süphan Dağı'nın gölgesinde Van Gölü'nün en berrak kıyıları ve 16. yüzyıl sahil camisi.",
      en: "Crystal-clear Lake Van shores framed by 4,058m Mount Süphan and the lakeside 16th-century Zal Paşa Mosque.",
    },
    description: {
      tr: "Anadolu'nun üçüncü yüksek dağı Süphan'ın eteklerinde kurulu Adilcevaz, masmavi Van Gölü koyları, Urartu Kef Kalesi ve meşhur ince kabuklu Adilcevaz ceviziyle huzurlu bir göl kasabasıdır.",
      en: "Nestled beneath 4,058m Mount Süphan, Adilcevaz charms visitors with sapphire Lake Van coves, Ottoman stonework, and prized local walnuts.",
    },
    insiderTip: {
      tr: "Adilcevaz'dan meşhur ince kabuklu ceviz alıp göl kenarında Süphan Dağı'nı fotoğrafla!",
      en: "Snap a postcard reflection of snow-dusted Mount Süphan from the quiet Adilcevaz waterfront.",
    },
    tags: { tr: ["Süphan Dağı", "Van Gölü", "Ceviz"], en: ["Mount Suphan", "Lake Van", "Views"] },
  },
  {
    id: "bitlis-ihlas-medresesi",
    cityId: "bitlis",
    wikiQuery: "Ihlasiye Madrasa Bitlis",
    name: { tr: "İhlasiye Medresesi ve Ulu Camii", en: "İhlasiye Madrasa (1589) & Bitlis Great Mosque" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 38.3992,
    lng: 42.1069,
    rating: 4.7,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1589 yapımı zarif taş oymalı İhlasiye Medresesi ve 1150 tarihli Anadolu'nun en eski camilerinden Bitlis Ulu Camii.",
      en: "1589 carved-stone İhlasiye Madrasa alongside the 1150 Bitlis Great Mosque—one of Anatolia's oldest surviving mosques.",
    },
    description: {
      tr: "Şerefname'nin yazarı Şeref Han'ın da izlerini taşıyan İhlasiye Medresesi, geometrik taş kabartmaları ve hemen yakındaki 12. yüzyıl Ulu Camii ile Bitlis'in zengin kültür mirasını sergiler.",
      en: "Featuring intricate geometric stone portals, the 16th-century madrasa stands steps from the 1150 Great Mosque.",
    },
    insiderTip: {
      tr: "Bitlis Kalesi yürüyüşüyle aynı rotada; yakındaki çarşıda hakiki Hizan karakovan balı bulabilirsin.",
      en: "Easy to pair with Bitlis Castle—look for pure Hizan wildflower honeycomb honey in nearby shops.",
    },
    tags: { tr: ["Medrese", "Selçuklu", "Taş İşçiliği"], en: ["Madrasa", "Seljuk", "Stonework"] },
  },

  // NİĞDE (+6)
  {
    id: "nigde-tyana-su-kemerleri",
    cityId: "nigde",
    wikiQuery: "Tyana Aqueduct Kemerhisar Nigde",
    name: { tr: "Tyana Antik Kenti, Roma Havuzu ve Su Kemerleri", en: "Tyana Ancient City, Roman Pool & Aqueducts" },
    category: "historical",
    neighborhood: "Kemerhisar, Bor",
    lat: 37.8264,
    lng: 34.5681,
    rating: 4.7,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "2000 yıldır suyu berrak şekilde akan antik Roma Havuzu ve kilometrelerce uzanan görkemli taş su kemerleri.",
      en: "Monumental 2nd-century Roman stone aqueducts fed by a crystal-clear ancient Roman spring pool still flowing after 2,000 years.",
    },
    description: {
      tr: "Hititlerden Romalılara Güney Kapadokya'nın başkenti olan Tyana, İmparator Trajan ve Hadrian döneminden kalma görkemli su kemerleri ve berrak Roma Havuzu ile Anadolu'nun en iyi korunmuş su mühendisliğidir.",
      en: "Capital of southern Cappadocia under Trajan and Hadrian, Tyana preserves soaring limestone aqueducts and a crystal-clear Roman bath pool.",
    },
    insiderTip: {
      tr: "Roma Havuzu'nun suyu yazın bile serindir; su kemerlerinin gün batımı fotoğrafı muhteşem çıkar.",
      en: "Photograph the golden Roman aqueduct arches at sunset right beside the clear spring pool.",
    },
    tags: { tr: ["Roma", "Su Kemeri", "Antik Kent"], en: ["Roman", "Aqueduct", "Ancient City"] },
    mustSee: true,
  },
  {
    id: "nigde-alaeddin-camii-kale",
    cityId: "nigde",
    wikiQuery: "Alaeddin Mosque Nigde",
    name: { tr: "Niğde Kalesi, Saat Kulesi ve Alaeddin Camii", en: "Niğde Citadel, Clock Tower & 1223 Alaeddin Mosque" },
    category: "historical",
    neighborhood: "Kale, Merkez",
    lat: 37.9669,
    lng: 34.6789,
    rating: 4.8,
    reviewCount: 4600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "1223 yapımı Alaeddin Camii'nin güneş vurunca beliren ünlü 'Taçlı Kadın Silueti' gölgesi ve Niğde Kalesi.",
      en: "1223 Seljuk Alaeddin Mosque famous for the sunlit 'Crowned Woman' shadow illusion on its stone portal, beside Niğde Citadel.",
    },
    description: {
      tr: "Niğde'nin tarihi tepesinde yer alan 1223 tarihli Alaeddin Camii, sabah 09:30–11:00 arası güneş ışığının taş oymalara vurmasıyla kapıda beliren 'Taçlı Kadın Silueti' mucizesiyle dünyaca ünlüdür.",
      en: "Crowning old Niğde, the 1223 Seljuk mosque creates a famous optical illusion: morning sunlight casts a crowned woman's silhouette across its carved portal.",
    },
    insiderTip: {
      tr: "Taçlı Kadın siluetini görmek için caminin doğu kapısında 09:30 – 11:00 saatleri arasında bulun!",
      en: "Visit the east portal between 9:30 AM and 11:00 AM to witness the famous sunlit shadow silhouette.",
    },
    tags: { tr: ["Selçuklu", "Kale", "Mimari Mucize"], en: ["Seljuk", "Castle", "Architecture"] },
    mustSee: true,
  },
  {
    id: "nigde-hudavend-hatun-turbesi",
    cityId: "nigde",
    wikiQuery: "Hudavend Hatun Tomb Nigde",
    name: { tr: "Hüdavend Hatun Türbesi (1312 Selçuklu Şaheseri)", en: "Hüdavend Hatun Mausoleum (1312 Seljuk Jewel)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 37.9719,
    lng: 34.6861,
    rating: 4.8,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 30,
    shortDesc: {
      tr: "Selçuklu prensesi Hüdavend Hatun için 1312'de yapılan, çift başlı kartal ve siren kabartmalı eşsiz sekizgen kümbet.",
      en: "1312 octagonal Seljuk princess's mausoleum adorned with intricate double-headed eagles, sirens, and botanical stone reliefs.",
    },
    description: {
      tr: "Anadolu Selçuklu taş oymacılığının zirvesi sayılan Hüdavend Hatun Türbesi, pencerelerinin çevresindeki efsanevi kuş, aslan ve insan yüzlü siren kabartmalarıyla sanat tarihçilerinin gözdesidir.",
      en: "Considered a pinnacle of Anatolian Seljuk sculpture, this 14th-century octagonal tomb is covered in carved eagles, lions, and floral motifs.",
    },
    insiderTip: {
      tr: "Pencere üstlerindeki minik insan yüzlü siren ve çift başlı kartal kabartmalarını yakından incele!",
      en: "Look closely above the window frames to spot the tiny carved double-headed eagles and mythical sirens.",
    },
    tags: { tr: ["Selçuklu", "Taş Oymacılığı", "Ücretsiz"], en: ["Seljuk", "Stone Carving", "Free"] },
  },
  {
    id: "nigde-ciniligol-bolkar",
    cityId: "nigde",
    wikiQuery: "Ciniligol Bolkar Mountains Nigde",
    name: { tr: "Çiniligöl ve Karagöl (Bolkar Dağları Buzul Gölleri)", en: "Çiniligöl & Karagöl Glacial Lakes (Bolkar Peaks)" },
    category: "nature",
    neighborhood: "Ulukışla / Darboğaz",
    lat: 37.3989,
    lng: 34.5586,
    rating: 4.9,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "2600 metre rakımda dünyanın sadece burada yaşayan ötmeyen Toros kurbağasına ev sahipliği yapan zümrüt buzul gölleri.",
      en: "2,600m alpine glacial lakes in the Bolkar Mountains, home to the endemic silent Taurus frog and dramatic mountain reflections.",
    },
    description: {
      tr: "Bolkar Dağları zirvelerinin eteğindeki Karagöl ve Çiniligöl, berrak buzul suları, yaz ortasında bile erimeyen kar lekeleri ve serin kamp alanlarıyla Toroslar'ın en büyüleyici yüksek irtifa rotasıdır.",
      en: "High in the Taurus Mountains, these twin glacial lakes feature snow-fringed ridges and crystal-clear alpine waters.",
    },
    insiderTip: {
      tr: "Haziran sonu – Eylül arası araçla Karagöl'e kadar çıkabilirsin; yanına mutlaka polar/mont al, yazın bile serindir!",
      en: "Accessible by car June–September—bring a warm fleece even in August, as it sits at 2,600 meters.",
    },
    tags: { tr: ["Buzul Gölü", "Toroslar", "Kamp"], en: ["Glacial Lake", "Mountains", "Camping"] },
  },
  {
    id: "nigde-muzesi",
    cityId: "nigde",
    wikiQuery: "Nigde Museum",
    name: { tr: "Niğde Arkeoloji Müzesi (Aksaray–Niğde Mumyaları)", en: "Niğde Archaeology Museum (Mummies & Hittite Art)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 37.9647,
    lng: 34.6761,
    rating: 4.7,
    reviewCount: 2300,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Kapadokya'nın en eski obsidyen aletleri, Hitit Fırtına Tanrısı steli ve 1000 yıllık 'Rahibe' ile çocuk mumyaları.",
      en: "Displays Neolithic obsidian tools, a monumental Hittite Storm God stele, and remarkably preserved 1,000-year-old Anatolian mummies.",
    },
    description: {
      tr: "6 salonlu modern Niğde Müzesi, Köşk Höyük'ten çıkan Neolitik eserler, Tyana Roma heykelleri ve Ihlara–Çanlı Kilise'den getirilen gizemli mumyalarıyla şaşırtıcı derecede zengindir.",
      en: "Six sleek galleries trace Niğde from Neolithic obsidian workshops to Roman Tyana and medieval Cappadocian mummies.",
    },
    insiderTip: {
      tr: "Müzenin hemen yanındaki Tarihi Niğde Bedesteni ve gazozculara uğrayıp meşhur Niğde Gazozu iç!",
      en: "Grab an ice-cold classic Niğde Gazozu (raspberry-scented local soda) right outside the museum.",
    },
    tags: { tr: ["Müze", "Mumya", "Hitit"], en: ["Museum", "Mummies", "Hittite"] },
  },
  {
    id: "nigde-ciftehan-kaplicalari",
    cityId: "nigde",
    wikiQuery: "Ciftehan Thermal Springs Nigde",
    name: { tr: "Çiftehan Termal Kaplıcaları (Kleopatra'nın Şifa Suyu)", en: "Çiftehan Thermal Hot Springs" },
    category: "nature",
    neighborhood: "Çiftehan, Ulukışla",
    lat: 37.5156,
    lng: 34.7819,
    rating: 4.6,
    reviewCount: 4100,
    priceLevel: "moderate",
    entryFee: { tr: "Tesis ücretli", en: "Thermal spa paid" },
    hours: "08:00 - 22:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Toros Dağları geçidinde Roma döneminden beri şifa dağıtan 53°C mineralli termal sular ve modern spa otelleri.",
      en: "Historic 53°C mineral thermal springs tucked in the Taurus Mountain pass, enjoyed since Roman and Seljuk times.",
    },
    description: {
      tr: "Kraliçe Kleopatra'nın bile konakladığı rivayet edilen Çiftehan Kaplıcaları, Aladağlar ve Bolkar yürüyüşlerinin ardından sıcak mineralli sularda dinlenmek için harika bir duraktır.",
      en: "Legend says Cleopatra bathed in Çiftehan's mineral waters—ideal for relaxing after hiking Aladağlar or Bolkar.",
    },
    insiderTip: {
      tr: "Aladağlar veya Çiniligöl gezisinin akşamında burada termal havuzda yorgunluk at!",
      en: "Perfect evening recovery stop after hiking Aladağlar National Park.",
    },
    tags: { tr: ["Termal", "Kaplıca", "Toroslar"], en: ["Thermal", "Hot Springs", "Spa"] },
  },

  // YALOVA (+6)
  {
    id: "yalova-karaca-arboretumu",
    cityId: "yalova",
    wikiQuery: "Karaca Arboretum Yalova",
    name: { tr: "Karaca Arboretumu (Türkiye'nin İlk Özel Canlı Ağaç Müzesi)", en: "Karaca Arboretum (Living Tree Museum)" },
    category: "nature",
    neighborhood: "Samanlı, Merkez",
    lat: 40.6147,
    lng: 29.2286,
    rating: 4.8,
    reviewCount: 6400,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "TEMA kurucusu Hayrettin Karaca'nın oluşturduğu 7000'den fazla nadir ağaç ve bonsai türünü barındıran botanik cennet.",
      en: "Turkey's first private botanical arboretum with over 7,000 rare tree species, Japanese maples, ponds, and bonsai collections.",
    },
    description: {
      tr: "135 dönümlük yemyeşil alana yayılan Karaca Arboretumu, dünyanın dört bir yanından getirilen nadir çamlar, nilüferli göletler ve özellikle ilkbahar-sonbahar renkleriyle İstanbul'a 1 saatlik botanik harikasıdır.",
      en: "Founded by environmentalist Hayrettin Karaca, this lush 13.5-hectare sanctuary showcases rare global conifers, rock gardens, and tranquil ponds.",
    },
    insiderTip: {
      tr: "Termal yolunun tam üzerindedir; Nisan (çiçeklenme) ve Kasım (Japon akçaağaçları) aylarında büyüleyicidir!",
      en: "Right on the road to Yalova Thermal—especially stunning in April blossoms and November crimson maples.",
    },
    tags: { tr: ["Botanik", "Arboretum", "Doğa"], en: ["Botanical", "Arboretum", "Nature"] },
    mustSee: true,
  },
  {
    id: "yalova-delmece-yaylasi",
    cityId: "yalova",
    wikiQuery: "Delmece Plateau Cinarcik Yalova",
    name: { tr: "Delmece Yaylası ve Dipsiz Göl (Çınarcık)", en: "Delmece Highland Plateau & Dipsiz Lake" },
    category: "nature",
    neighborhood: "Teşvikiye, Çınarcık",
    lat: 40.5336,
    lng: 29.0764,
    rating: 4.7,
    reviewCount: 4800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Marmara'nın en yeşil yaylası; kayın-kestane ormanları içinde zümrüt Dipsiz Göl ve şifalı su kaynakları.",
      en: "Lush Marmara alpine plateau wrapped in beech and chestnut forests, hiding the emerald twin ponds of Dipsiz Lake.",
    },
    description: {
      tr: "Çınarcık'tan kıvrılarak çıkılan Delmece Yaylası, yol üzerindeki Erikli Şelalesi ve Dipsiz Göl ile İstanbul ve Bursa'dan günübirlik doğa kaçamağı yapanların en sevdiği serin yayladır.",
      en: "Reached via a scenic forest climb above Çınarcık, Delmece pairs cool mountain meadows with misty Dipsiz Lake.",
    },
    insiderTip: {
      tr: "Aynı gün Erikli Çifte Şelale + Dipsiz Göl + Delmece Yaylası üçlüsünü rahatça gezebilirsin!",
      en: "Combine Erikli Waterfall, Dipsiz Lake, and Delmece Plateau on one easy scenic forest drive.",
    },
    tags: { tr: ["Yayla", "Göl", "Orman"], en: ["Plateau", "Lake", "Forest"] },
    mustSee: true,
  },
  {
    id: "yalova-erikli-selalesi",
    cityId: "yalova",
    wikiQuery: "Erikli Waterfall Cinarcik Yalova",
    name: { tr: "Erikli Çifte Şelale Tabiat Parkı", en: "Erikli Twin Waterfalls Nature Park" },
    category: "nature",
    neighborhood: "Teşvikiye, Çınarcık",
    lat: 40.5789,
    lng: 29.0928,
    rating: 4.7,
    reviewCount: 6200,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "600 metre rakımda sık ıhlamur ve kestane ağaçları arasından dökülen serin çifte şelale ve orman yürüyüşü.",
      en: "Cool double waterfalls tumbling through dense linden and chestnut woods—one of Marmara's favorite weekend escapes.",
    },
    description: {
      tr: "Teşvikiye Köyü'nün yukarısındaki Erikli Yaylası'nda yer alan çifte şelale, yaz sıcağında buz gibi doğal göletleri ve ahşap yürüyüş patikalarıyla doğaseverlere nefes aldırır.",
      en: "Tucked above Teşvikiye village, Erikli's upper and lower waterfalls offer refreshing mist and shaded forest trails.",
    },
    insiderTip: {
      tr: "Hafta sonu kalabalık olabiliyor; sabah 10:00'dan önce gelip şelalenin tadını sakinlik içinde çıkar.",
      en: "Arrive before 10:00 AM on weekends to enjoy the forest waterfalls before day-trippers arrive.",
    },
    tags: { tr: ["Şelale", "Orman", "Doğa"], en: ["Waterfall", "Forest", "Nature"] },
  },
  {
    id: "yalova-ataturk-kosku-termal",
    cityId: "yalova",
    wikiQuery: "Ataturk Mansion Termal Yalova",
    name: { tr: "Termal Atatürk Köşkü Müzesi (1929)", en: "Termal Atatürk Pavilion Museum (1929)" },
    category: "museum",
    neighborhood: "Termal",
    lat: 40.6017,
    lng: 29.1714,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "38 günde inşa edilen 1929 yapımı zarif ahşap köşk; Atatürk'ün 'Yalova benim kentimdir' dediği tarihi mekan.",
      en: "Graceful 1929 timber pavilion built in just 38 days amidst lush botanical thermal gardens, preserving Atatürk's original rooms.",
    },
    description: {
      tr: "Yalova Termal'in asırlık ağaçları arasındaki zarif Atatürk Köşkü, Cumhuriyet'in ilk yıllarındaki önemli kararların alındığı orijinal çalışma odası ve yemek salonuyla büyüleyicidir.",
      en: "Surrounded by century-old trees in Yalova Termal, this intact 1929 residence displays Atatürk's original study, piano, and furnishings.",
    },
    insiderTip: {
      tr: "Köşk gezisinden sonra hemen yanındaki tarihi Kurşunlu Hamam'da açık hava termal havuzuna gir!",
      en: "Right beside the historic open-air thermal pool at Kurşunlu Bath—combine history with a hot spring soak.",
    },
    tags: { tr: ["Atatürk", "Müze", "Termal"], en: ["Atatürk", "Museum", "Thermal"] },
  },
  {
    id: "yalova-cinarcik-sahili",
    cityId: "yalova",
    wikiQuery: "Cinarcik Coast Yalova",
    name: { tr: "Çınarcık Sahili ve Esenköy Koyu", en: "Çınarcık Waterfront & Esenköy Bay" },
    category: "nature",
    neighborhood: "Çınarcık",
    lat: 40.6428,
    lng: 29.1186,
    rating: 4.5,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "İstanbul'dan deniz otobüsüyle 1 saatte ulaşılan Marmara'nın 'İncisi'; sahil kordonu, plajlar ve balık restoranları.",
      en: "Marmara's classic seaside getaway just 1 hour by ferry from Istanbul—lively waterfront promenade, beaches, and seafood.",
    },
    description: {
      tr: "Yemyeşil dağların Marmara Denizi ile buluştuğu Çınarcık ve hemen batısındaki sakin Esenköy Koyu, akşam yürüyüşleri ve deniz kenarı yemekleri için Yalova'nın en canlı sahil şerididir.",
      en: "Where pine-clad hills meet the Sea of Marmara, Çınarcık and quieter Esenköy Bay offer breezy ferry-accessible seaside charm.",
    },
    insiderTip: {
      tr: "Daha sakin ve berrak deniz arıyorsan Çınarcık'tan 15 dakika batıdaki Esenköy koylarına geç!",
      en: "For quieter, clearer water, drive 15 minutes west from Çınarcık to scenic Esenköy Bay.",
    },
    tags: { tr: ["Plaj", "Sahil", "Marmara"], en: ["Beach", "Coast", "Marmara"] },
  },
  {
    id: "yalova-kent-muzesi",
    cityId: "yalova",
    wikiQuery: "Yalova City Museum Waterfront",
    name: { tr: "Yalova Kent Müzesi ve 15 Temmuz Sahil Kordonu", en: "Yalova City Museum & Waterfront Promenade" },
    category: "culture",
    neighborhood: "Merkez Sahil",
    lat: 40.6586,
    lng: 29.2725,
    rating: 4.6,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "İDO iskelesinin hemen yanında 6000 yıllık Yalova tarihini anlatan modern müze ve Yürüyen Köşk'e uzanan sahil yolu.",
      en: "Modern waterfront museum beside the Istanbul ferry pier tracing 6,000 years of Yalova history along a scenic coastal walk.",
    },
    description: {
      tr: "Yalova feribotundan iner inmez karşına çıkan Kent Müzesi, interaktif sergileri ve hemen önündeki deniz kenarı yürüyüş-bisiklet yoluyla şehri tanımak için ideal başlangıçtır.",
      en: "Steps from the Istanbul ferry terminal, the City Museum anchors a flat, breezy coastal promenade leading all the way to the Walking Mansion.",
    },
    insiderTip: {
      tr: "Kent Müzesi'nden başlayıp sahil boyunca yürüyerek 20 dakikada Yürüyen Köşk'e ulaşabilirsin!",
      en: "Start here and enjoy a scenic 20-minute flat waterfront stroll straight to Atatürk's Walking Mansion.",
    },
    tags: { tr: ["Müze", "Sahil Yürüyüşü", "Ücretsiz"], en: ["Museum", "Waterfront", "Free"] },
  },
];

async function fetchWikimediaPhoto(query) {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=960&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocalBot/1.0 (https://trustyourlocal.app)" },
    });
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
      const thumb = info.thumburl || info.url;
      if (!thumb || /map|flag|coat|logo|icon|svg/i.test(thumb)) continue;
      const artist = info.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, "").trim();
      return {
        imageUrl: thumb,
        imageCredit: artist ? `Wikimedia Commons · ${artist.slice(0, 45)}` : "Wikimedia Commons",
      };
    }
  } catch (e) {
    console.warn("Wiki photo failed for", query, e.message);
  }
  return null;
}

async function translateAllNewPlaces(places) {
  const uniq = new Set();
  for (const p of places) {
    uniq.add(p.name.en);
    uniq.add(p.entryFee.en);
    uniq.add(p.shortDesc.en);
    uniq.add(p.description.en);
    uniq.add(p.insiderTip.en);
    p.tags.en.forEach((t) => uniq.add(t));
  }
  const list = Array.from(uniq);
  console.log(`Translating ${list.length} strings to DE, PL, RU, NL, LT...`);

  const targetLangs = ["de", "pl", "ru", "nl", "lt"];
  const dict = { de: {}, pl: {}, ru: {}, nl: {}, lt: {} };
  const BATCH = 25;

  for (let i = 0; i < list.length; i += BATCH) {
    const slice = list.slice(i, i + BATCH);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
      GEMINI_KEY
    )}`;
    const prompt = `Translate this JSON array of English travel-guide strings into natural German (de), Polish (pl), Russian (ru), Dutch (nl), and Lithuanian (lt). Return ONLY valid JSON {"de":[...],"pl":[...],"ru":[...],"nl":[...],"lt":[...]} where each array has exact length ${slice.length}.\n${JSON.stringify(
      slice
    )}`;

    let parsed = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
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
      if (res.status === 429 || res.status === 503 || res.status === 500) {
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
      const data = await res.json();
      try {
        const p = JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text || "");
        if (targetLangs.every((l) => Array.isArray(p[l]) && p[l].length === slice.length)) {
          parsed = p;
          break;
        }
      } catch {}
    }
    if (!parsed) {
      console.warn(`Skipping failed batch at ${i} (fallback to EN)`);
      continue;
    }
    slice.forEach((en, idx) => {
      for (const l of targetLangs) dict[l][en] = parsed[l][idx];
    });
    console.log(`Translated ${Math.min(i + BATCH, list.length)} / ${list.length}`);
  }

  for (const p of places) {
    for (const l of targetLangs) {
      p.name[l] = dict[l][p.name.en] || p.name.en;
      p.entryFee[l] = dict[l][p.entryFee.en] || p.entryFee.en;
      p.shortDesc[l] = dict[l][p.shortDesc.en] || p.shortDesc.en;
      p.description[l] = dict[l][p.description.en] || p.description.en;
      p.insiderTip[l] = dict[l][p.insiderTip.en] || p.insiderTip.en;
      p.tags[l] = p.tags.en.map((t) => dict[l][t] || t);
    }
  }
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(PLACES_PATH, "utf8"));
  const existingIds = new Set(existing.map((p) => p.id));
  const toAdd = NEW_PLACES.filter((p) => !existingIds.has(p.id));
  console.log(`Adding ${toAdd.length} new places...`);

  for (const p of toAdd) {
    const photo = await fetchWikimediaPhoto(p.wikiQuery);
    if (photo) {
      p.imageUrl = photo.imageUrl;
      p.imageCredit = photo.imageCredit;
    }
    delete p.wikiQuery;
  }
  const withPhotos = toAdd.filter((p) => p.imageUrl).length;
  console.log(`Fetched real Wikimedia Commons photos for ${withPhotos} / ${toAdd.length} places`);

  await translateAllNewPlaces(toAdd);

  const merged = [...existing, ...toAdd];
  fs.writeFileSync(PLACES_PATH, JSON.stringify(merged, null, 2) + "\n", "utf8");
  console.log(`Saved ${merged.length} total places to places.json!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
