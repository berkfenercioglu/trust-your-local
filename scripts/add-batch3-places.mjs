import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi";
const PLACES_PATH = path.join(ROOT, "src", "data", "places.json");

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
const GEMINI_KEY = process.env.GEMINI_API_KEY;

const NEW_PLACES = [
  // TRABZON (+6)
  {
    id: "trabzon-ayasofya",
    cityId: "trabzon",
    wikiQuery: "Hagia Sophia Trabzon",
    name: { tr: "Trabzon Ayasofya Camii ve Müzesi", en: "Hagia Sophia of Trabzon" },
    category: "historical",
    neighborhood: "Ortahisar",
    lat: 41.0034,
    lng: 39.6961,
    rating: 4.7,
    reviewCount: 6400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "13. yüzyıl Geç Bizans freskleri ve Karadeniz manzaralı bahçesiyle Trabzon'un simge yapısı.",
      en: "13th-century Late Byzantine landmark famed for its carved stone reliefs and Black Sea garden views.",
    },
    description: {
      tr: "1238-1263 yılları arasında Trabzon İmparatorluğu döneminde inşa edilen yapı, dış cephesindeki taş kabartmaları ve iç mekandaki freskleriyle Karadeniz'in en önemli Orta Çağ eserlerinden biridir.",
      en: "Built in the mid-13th century during the Empire of Trebizond, this medieval landmark showcases intricate stone reliefs on its south facade and historic Byzantine frescoes inside.",
    },
    insiderTip: {
      tr: "Güney cephesindeki Adem ve Havva kabartmalarını mutlaka incele; bahçesindeki çay ocağında Karadeniz'e karşı mola ver.",
      en: "Look closely at the Adam and Eve stone reliefs on the south porch, then enjoy tea in the sea-view garden.",
    },
    tags: { tr: ["Bizans", "Tarihi", "Karadeniz"], en: ["Byzantine", "Historical", "Black Sea"] },
    mustSee: true,
  },
  {
    id: "trabzon-boztepe",
    cityId: "trabzon",
    wikiQuery: "Boztepe Trabzon",
    name: { tr: "Boztepe Seyir Terası", en: "Boztepe Panoramic Hill" },
    category: "nature",
    neighborhood: "Boztepe",
    lat: 40.9965,
    lng: 39.7267,
    rating: 4.6,
    reviewCount: 8200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Trabzon şehir merkezi, liman ve Karadeniz'i kuş bakışı izleyen en popüler seyir noktası.",
      en: "Trabzon's signature hilltop overlook with sweeping views of the city, harbor, and Black Sea.",
    },
    description: {
      tr: "Şehrin hemen sırtında yükselen Boztepe, ahşap yürüyüş yolları, seyir terasları ve semaverde çay bahçeleriyle hem yerlilerin hem gezginlerin gün batımı durağıdır.",
      en: "Rising right behind downtown Trabzon, Boztepe offers timber viewing terraces and traditional samovar tea gardens overlooking the harbor and coast.",
    },
    insiderTip: {
      tr: "Gün batımından 30 dakika önce çık; şehir ışıkları yanarken semaverde çay eşliğinde izlemek en güzel anıdır.",
      en: "Arrive 30 minutes before sunset to watch the city lights come alive over a pot of local Black Sea tea.",
    },
    tags: { tr: ["Manzara", "Gün Batımı", "Çay"], en: ["Views", "Sunset", "Tea"] },
  },
  {
    id: "trabzon-ataturk-kosku",
    cityId: "trabzon",
    wikiQuery: "Ataturk Pavilion Trabzon",
    name: { tr: "Atatürk Köşkü", en: "Atatürk Pavilion" },
    category: "museum",
    neighborhood: "Soğuksu",
    lat: 40.9854,
    lng: 39.6968,
    rating: 4.8,
    reviewCount: 9100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 19:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Çam ormanları içinde yer alan 19. yüzyıl köşkü; Atatürk'ün vasiyetini yazdığı tarihi mekan.",
      en: "19th-century pine-framed mansion where Atatürk stayed and drafted his will in 1937.",
    },
    description: {
      tr: "Soğuksu sırtlarında Avrupa ve Batı Rönesans mimarisi etkileriyle inşa edilen beyaz köşk, dönem mobilyaları, fotoğrafları ve bakımlı çiçek bahçeleriyle müze olarak gezilebilir.",
      en: "Set among pine groves on Soğuksu Hill, this white European-style mansion preserves period furniture, historic photographs, and manicured gardens.",
    },
    insiderTip: {
      tr: "Sabah 09:30 öncesi gidersen tur otobüsleri gelmeden bahçede sakin fotoğraf çekebilirsin.",
      en: "Visit before 09:30 to enjoy the gardens and rooms peacefully before tour buses arrive.",
    },
    tags: { tr: ["Müze", "Tarih", "Bahçe"], en: ["Museum", "History", "Garden"] },
    mustSee: true,
  },
  {
    id: "trabzon-cal-magarasi",
    cityId: "trabzon",
    wikiQuery: "Cal Cave Trabzon",
    name: { tr: "Çal Mağarası", en: "Çal Cave" },
    category: "nature",
    neighborhood: "Düzköy",
    lat: 40.8691,
    lng: 39.3834,
    rating: 4.7,
    reviewCount: 4800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "İçinden yeraltı deresi akan, sarkıt-dikitleri ve şelalesiyle dünyanın en uzun mağaralarından biri.",
      en: "One of the world's longest caves, featuring an underground stream, waterfall, and dramatic stalactites.",
    },
    description: {
      tr: "Düzköy ilçesi Çalköy'de 1050 metre rakımda yer alan mağaranın ilk 1 kilometrelik bölümü ahşap yürüyüş yollarıyla aydınlatılmış olup yeraltı su kanalı boyunca eşsiz bir yürüyüş sunar.",
      en: "Located at 1,050m altitude in Düzköy, Çal Cave features an illuminated wooden walkway winding through 1 km of limestone caverns above a flowing subterranean stream.",
    },
    insiderTip: {
      tr: "Yazın bile mağara içi serin (12-14°C) ve nemlidir; ince bir ceket ve kaymaz tabanlı ayakkabı al.",
      en: "Even in summer the cave stays cool (12-14°C) and damp—bring a light jacket and grippy shoes.",
    },
    tags: { tr: ["Mağara", "Doğa", "Şelale"], en: ["Cave", "Nature", "Waterfall"] },
  },
  {
    id: "trabzon-sera-golu",
    cityId: "trabzon",
    wikiQuery: "Sera Lake Trabzon",
    name: { tr: "Sera Gölü Tabiat Parkı", en: "Sera Lake Nature Park" },
    category: "nature",
    neighborhood: "Akçaabat",
    lat: 40.9869,
    lng: 39.6152,
    rating: 4.5,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz (araç girişi ücretli)", en: "Free on foot" },
    hours: "08:00 - 22:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "1950'deki heyelanla oluşmuş, yemyeşil yamaçlarla çevrili sakin göl ve yürüyüş alanı.",
      en: "Peaceful landslide-formed lake surrounded by lush green slopes just minutes from Akçaabat.",
    },
    description: {
      tr: "Trabzon merkezine yalnızca 12 km uzaklıktaki Sera Gölü, göl kenarı yürüyüş parkuru, deniz bisikleti ve göl manzaralı kahvaltı mekanlarıyla şehir içi nefes alma noktasıdır.",
      en: "Just 12 km from central Trabzon, Sera Lake offers lakeside walking trails, pedal boats, and traditional Black Sea breakfast spots.",
    },
    insiderTip: {
      tr: "Sera Gölü gezisini hemen yakındaki Akçaabat'ta gerçek Akçaabat köftesi yiyerek birleştir.",
      en: "Pair your lakeside walk with authentic Akçaabat meatballs in nearby Akçaabat town.",
    },
    tags: { tr: ["Göl", "Doğa", "Kahvaltı"], en: ["Lake", "Nature", "Breakfast"] },
  },
  {
    id: "trabzon-bedesten",
    cityId: "trabzon",
    wikiQuery: "Trabzon Bedesten",
    name: { tr: "Tarihi Trabzon Bedesteni ve Kemeraltı Çarşısı", en: "Historic Trabzon Bedesten & Bazaar" },
    category: "culture",
    neighborhood: "Çarşı, Ortahisar",
    lat: 41.0067,
    lng: 39.7263,
    rating: 4.5,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Osmanlı'dan kalma tek kubbeli bedesten ve bakırcılar, hasır bilezikçilerle dolu tarihi çarşı.",
      en: "Ottoman domed covered bazaar surrounded by coppersmiths and traditional Trabzon silver weavers.",
    },
    description: {
      tr: "16. yüzyılda inşa edilen Trabzon Bedesteni, çevresindeki Bakırcılar Çarşısı ve Kemeraltı sokaklarıyla kentin el sanatlarını ve yerel esnaf kültürünü yaşatan canlı ticaret merkezidir.",
      en: "Built in the 16th century, the Trabzon Bedesten anchors the surrounding coppersmith alleys and local craft workshops in the old town.",
    },
    insiderTip: {
      tr: "Bakırcılar Çarşısı'nda el dövmesi bakır cezve ve Trabzon telkari/hasır işçiliğini yerinde izleyebilirsin.",
      en: "Watch artisans hand-hammer copper coffee pots and weave traditional Trabzon silver filigree in the side alleys.",
    },
    tags: { tr: ["Çarşı", "El Sanatları", "Osmanlı"], en: ["Bazaar", "Crafts", "Ottoman"] },
  },

  // ÇANAKKALE (+6)
  {
    id: "canakkale-assos",
    cityId: "canakkale",
    wikiQuery: "Temple of Athena Assos",
    name: { tr: "Assos Antik Kenti ve Athena Tapınağı", en: "Assos Ancient City & Temple of Athena" },
    category: "historical",
    neighborhood: "Behramkale, Ayvacık",
    lat: 39.4906,
    lng: 26.3366,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "moderate",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Aristoteles'in felsefe okulu kurduğu, Midilli Adası'na bakan volkanik tepe üzerindeki antik kent.",
      en: "Hilltop ancient Greek city where Aristotle founded a philosophy school, overlooking Lesbos Island.",
    },
    description: {
      tr: "MÖ 6. yüzyılda inşa edilen Anadolu'nun tek Dor düzenindeki Athena Tapınağı'na ev sahipliği yapan Assos, antik tiyatrosu, surları ve hemen altındaki taş limanıyla büyüleyicidir.",
      en: "Home to Anatolia's only Doric Temple of Athena (6th century BC), Assos pairs dramatic ancient ruins with panoramic Aegean views and a stone harbor below.",
    },
    insiderTip: {
      tr: "Athena Tapınağı'nda gün batımını izle, ardından aşağıdaki Assos Antik Limanı'na inip deniz kenarında akşam yemeği ye.",
      en: "Watch sunset from the Temple of Athena, then head down to the stone Assos Harbor for seaside dinner.",
    },
    tags: { tr: ["Antik Kent", "Gün Batımı", "Ege"], en: ["Ancient City", "Sunset", "Aegean"] },
    mustSee: true,
  },
  {
    id: "canakkale-bozcaada-kalesi",
    cityId: "canakkale",
    wikiQuery: "Bozcaada Castle",
    name: { tr: "Bozcaada Kalesi ve Rum Mahallesi", en: "Bozcaada Castle & Old Greek Quarter" },
    category: "historical",
    neighborhood: "Bozcaada",
    lat: 39.8371,
    lng: 26.0736,
    rating: 4.8,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "09:00 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Feribottan iner inmez karşılayan görkemli ada kalesi ve begonvilli taş sokaklar.",
      en: "Imposing island fortress greeting every ferry, paired with bougainvillea-draped cobblestone alleys.",
    },
    description: {
      tr: "Fenikeliler, Cenevizliler, Venedikliler ve Osmanlılar tarafından kullanılan Bozcaada Kalesi, Türkiye'nin en iyi korunmuş kalelerinden biridir; hemen ardında adanın renkli Rum Mahallesi uzanır.",
      en: "Used by Phoenicians, Genoese, Venetians, and Ottomans, Bozcaada Castle is one of Turkey's best-preserved fortresses, opening directly onto the island's charming stone quarter.",
    },
    insiderTip: {
      tr: "Kale surlarından liman manzarasını çektikten sonra Rum Mahallesi'nde damla sakızlı kurabiye ve gelincik şerbeti dene.",
      en: "After climbing the castle walls, sample mastic cookies and poppy sherbet in the nearby Greek Quarter.",
    },
    tags: { tr: ["Ada", "Kale", "Sokaklar"], en: ["Island", "Castle", "Old Town"] },
    mustSee: true,
  },
  {
    id: "canakkale-kilitbahir",
    cityId: "canakkale",
    wikiQuery: "Kilitbahir Castle",
    name: { tr: "Kilitbahir Kalesi", en: "Kilitbahir Castle" },
    category: "historical",
    neighborhood: "Eceabat",
    lat: 40.1481,
    lng: 26.3794,
    rating: 4.7,
    reviewCount: 4200,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "09:00 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Fatih Sultan Mehmet'in 1462'de Boğaz'ı kilitlemek için yaptırdığı yonca planlı eşsiz kale.",
      en: "Unique cloverleaf fortress built by Mehmed the Conqueror in 1462 to guard the Dardanelles strait.",
    },
    description: {
      tr: "Çanakkale Boğazı'nın en dar noktasında yer alan ve adı 'Denizin Kilidi' anlamına gelen Kilitbahir Kalesi, üç yapraklı yonca mimarisi ve boğaz manzarasıyla eşsizdir.",
      en: "Standing at the narrowest point of the Dardanelles, Kilitbahir ('Lock of the Sea') features a rare three-leaf clover design and interactive Ottoman maritime exhibits.",
    },
    insiderTip: {
      tr: "Çanakkale merkezden Kilitbahir motoruna binip 7 dakikada geçebilirsin; boğazdan kalenin fotoğrafı harika çıkar.",
      en: "Hop on the 7-minute passenger boat from Çanakkale center—the view of the castle from the water is unforgettable.",
    },
    tags: { tr: ["Osmanlı", "Kale", "Boğaz"], en: ["Ottoman", "Castle", "Strait"] },
  },
  {
    id: "canakkale-aynali-carsi",
    cityId: "canakkale",
    wikiQuery: "Aynali Carsi Canakkale",
    name: { tr: "Tarihi Aynalı Çarşı", en: "Historic Aynalı Çarşı (Mirrored Bazaar)" },
    category: "culture",
    neighborhood: "Kemalpaşa",
    lat: 40.1492,
    lng: 26.4039,
    rating: 4.5,
    reviewCount: 5300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Çanakkale türküsüne adını veren, 1890 yapımı kemerli tarihi kapalı çarşı.",
      en: "1890 vaulted covered bazaar immortalized in the famous Çanakkale folk song.",
    },
    description: {
      tr: "1890 yılında II. Abdülhamid döneminde yaptırılan Aynalı Çarşı, geleneksel Çanakkale seramikleri, yerel hediyelikler ve nostaljik atmosferiyle şehir merkezinin kalbidir.",
      en: "Built in 1890, this atmospheric arched arcade in downtown Çanakkale is the go-to spot for traditional local ceramics and regional crafts.",
    },
    insiderTip: {
      tr: "Çarşı çıkışında Kordon Boyu'na yürüyüp filmde kullanılan gerçek Truva Atı heykelini görebilirsin.",
      en: "Walk 5 minutes down to the waterfront promenade to see the iconic wooden Trojan Horse from the 2004 film.",
    },
    tags: { tr: ["Çarşı", "Seramik", "Kültür"], en: ["Bazaar", "Ceramics", "Culture"] },
  },
  {
    id: "canakkale-deniz-muzesi",
    cityId: "canakkale",
    wikiQuery: "Canakkale Naval Museum",
    name: { tr: "Çanakkale Deniz Müzesi ve Nusret Mayın Gemisi", en: "Çanakkale Naval Museum & Nusret Minelayer" },
    category: "museum",
    neighborhood: "Fevzipaşa",
    lat: 40.1462,
    lng: 26.4005,
    rating: 4.8,
    reviewCount: 4900,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 60,
    shortDesc: {
      tr: "Çimenlik Kalesi içinde yer alan müze ve Çanakkale Deniz Savaşı'nın kaderini değiştiren Nusret'in birebir kopyası.",
      en: "Set inside 15th-century Çimenlik Castle with a full-scale replica of the legendary Nusret minelayer.",
    },
    description: {
      tr: "Fatih Sultan Mehmet'in yaptırdığı Çimenlik Kalesi'ni de kapsayan müze parkında, 1915 Çanakkale Deniz Savaşları'na ait toplar, haritalar ve Nusret Mayın Gemisi sergilenir.",
      en: "Encompassing Ottoman Çimenlik Castle, this open-air and indoor naval museum tells the story of the 1915 Gallipoli naval campaign.",
    },
    insiderTip: {
      tr: "Pazartesi günleri kapalı olduğunu unutma; Nusret gemisinin güvertesine çıkıp boğazı izlemek çok etkileyicidir.",
      en: "Closed Mondays—step aboard the Nusret deck for dramatic views straight across the Dardanelles.",
    },
    tags: { tr: ["Müze", "Denizcilik", "Tarih"], en: ["Museum", "Naval", "History"] },
  },
  {
    id: "canakkale-kazdaglari",
    cityId: "canakkale",
    wikiQuery: "Mount Ida Turkey Kazdagi",
    name: { tr: "Kazdağları ve Ayazma Pınarı Tabiat Parkı", en: "Mount Ida (Kazdağları) & Ayazma Springs" },
    category: "nature",
    neighborhood: "Bayramiç",
    lat: 39.7495,
    lng: 26.8433,
    rating: 4.7,
    reviewCount: 3600,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat parkı girişi", en: "Nature park entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Mitolojideki ilk güzellik yarışmasının geçtiği, buz gibi kaynak suları ve yüksek oksijenli ormanlar.",
      en: "Mythic Mount Ida's lush mountain springs, waterfalls, and oxygen-rich pine forests.",
    },
    description: {
      tr: "Alpler'den sonra dünyanın en yüksek oksijen oranına sahip bölgelerinden biri olan Kazdağları'nda yer alan Ayazma Pınarı, şelaleleri ve yürüyüş rotalarıyla yaz sıcağında serin bir kaçış sunar.",
      en: "Famed for its ultra-clean mountain air and cold cascading springs, Ayazma Nature Park is the cool green heart of Mount Ida.",
    },
    insiderTip: {
      tr: "Yaz aylarında bile akşamüstü serin olur; yol üzerindeki köylerde taze Bayramiç beyazı nektarini ve zeytinyağı alabilirsin.",
      en: "Pack a light layer even in summer, and stop at roadside stalls for local Bayramiç white nectarines and olive oil.",
    },
    tags: { tr: ["Doğa", "Şelale", "Mitoloji"], en: ["Nature", "Waterfall", "Mythology"] },
  },

  // MARDİN (+6)
  {
    id: "mardin-ulu-cami",
    cityId: "mardin",
    wikiQuery: "Great Mosque of Mardin",
    name: { tr: "Mardin Ulu Camii", en: "Great Mosque of Mardin" },
    category: "historical",
    neighborhood: "Artuklu",
    lat: 37.3128,
    lng: 40.7357,
    rating: 4.8,
    reviewCount: 6200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 40,
    shortDesc: {
      tr: "12. yüzyıl Artuklu mimarisinin dilimli kubbesi ve tek minaresiyle Mardin siluetinin kalbi.",
      en: "12th-century Artuqid masterpiece whose ribbed dome and carved minaret define Mardin's skyline.",
    },
    description: {
      tr: "1176 yılında Artuklular tarafından inşa edilen Mardin Ulu Camii, sarı kalker taşından işlenmiş minaresi, geniş avlusu ve Mezopotamya'ya açılan sokaklarıyla eski şehrin merkezidir.",
      en: "Built in 1176 by the Artuqid dynasty in golden limestone, the Great Mosque anchors Old Mardin's maze of vaulted stone alleys.",
    },
    insiderTip: {
      tr: "Caminin etrafındaki dar 'abbara' (tonozlu geçit) sokaklarında yürüyerek eski Mardin'in fotoğraf açılarını yakala.",
      en: "Wander the vaulted stone 'abbara' passageways right beside the mosque for the most atmospheric photos.",
    },
    tags: { tr: ["Artuklu", "Mimari", "Eski Şehir"], en: ["Artuqid", "Architecture", "Old Town"] },
    mustSee: true,
  },
  {
    id: "mardin-midyat-konukevi",
    cityId: "mardin",
    wikiQuery: "Midyat Guest House",
    name: { tr: "Midyat Devlet Konuk Evi ve Eski Midyat", en: "Midyat Guest House & Historic Quarter" },
    category: "culture",
    neighborhood: "Midyat",
    lat: 37.4191,
    lng: 41.3728,
    rating: 4.7,
    reviewCount: 7900,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:30 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Sarı Midyat taşından dantel gibi işlenmiş teraslı konak ve gümüş telkari çarşısı.",
      en: "Lace-like carved limestone mansion with panoramic terraces above Midyat's silver filigree bazaar.",
    },
    description: {
      tr: "Üç katlı taş işçiliği ve geniş avlularıyla Midyat'ın en ikonik konağı olan yapı, terasından tüm Eski Midyat siluetini sunar; hemen çevresinde Süryani gümüş telkari atölyeleri yer alır.",
      en: "This three-story carved-stone mansion showcases traditional Syriac-Anatolian masonry and opens onto Midyat's famed telkari silver filigree workshops.",
    },
    insiderTip: {
      tr: "Konuk evi terasından fotoğraf çektikten sonra aşağıdaki telkari ustalarından el yapımı gümüş işçiliğini yakından gör.",
      en: "Visit the telkari silver filigree workshops right below the mansion to watch artisans weave fine silver wire by hand.",
    },
    tags: { tr: ["Taş İşçiliği", "Telkari", "Manzara"], en: ["Stonework", "Silver Filigree", "Views"] },
    mustSee: true,
  },
  {
    id: "mardin-mor-gabriel",
    cityId: "mardin",
    wikiQuery: "Mor Gabriel Monastery",
    name: { tr: "Mor Gabriel Manastırı", en: "Mor Gabriel Monastery" },
    category: "historical",
    neighborhood: "Midyat",
    lat: 37.3227,
    lng: 41.5369,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 16:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "MS 397'de kurulan, dünyanın ayakta kalan en eski Süryani Ortodoks manastırı.",
      en: "Founded in 397 AD, the world's oldest surviving Syriac Orthodox monastery.",
    },
    description: {
      tr: "Midyat'a 23 km uzaklıkta meşe ormanlarıyla çevrili bir tepede kurulu olan Mor Gabriel Manastırı, 1600 yılı aşkın kesintisiz ibadet geleneği ve 6. yüzyıl Bizans mozaikleriyle benzersizdir.",
      en: "Perched on an oak-covered plateau 23 km from Midyat, Mor Gabriel has hosted uninterrupted monastic life for over 1,600 years and preserves 6th-century mosaics.",
    },
    insiderTip: {
      tr: "Öğle arası (11:30-13:00) ziyarete kapalı olabiliyor; sabah veya 13:30 sonrası gitmeye özen göster.",
      en: "The monastery often closes for midday break (11:30-13:00)—plan your visit for morning or after 13:30.",
    },
    tags: { tr: ["Manastır", "Süryani", "Tarih"], en: ["Monastery", "Syriac", "History"] },
  },
  {
    id: "mardin-muzesi",
    cityId: "mardin",
    wikiQuery: "Mardin Museum",
    name: { tr: "Mardin Müzesi", en: "Mardin Archaeological Museum" },
    category: "museum",
    neighborhood: "Cumhuriyet Meydanı, Artuklu",
    lat: 37.3123,
    lng: 40.7336,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "1895 yapımı Süryani Katolik Patrikhanesi binasında Mezopotamya'nın 10.000 yıllık hazineleri.",
      en: "10,000 years of Mesopotamian artifacts housed in an ornate 1895 stone patriarchate building.",
    },
    description: {
      tr: "Asur, Urartu, Roma, Bizans ve Artuklu dönemlerine ait tabletler, mühürler, takılar ve etnografik eserler sergilenen müze, binasının taş kemerli mimarisiyle de göz kamaştırır.",
      en: "Displaying Assyrian tablets, cylinder seals, Roman glass, and Artuqid metalwork inside a grand 19th-century stone courtyard building.",
    },
    insiderTip: {
      tr: "Cumhuriyet Meydanı'ndan doğrudan girişi var; müze avlusundaki Mezopotamya ovası manzarasını kaçırma.",
      en: "Right on Cumhuriyet Square—don't miss the sweeping Mesopotamian plains view from the museum courtyard.",
    },
    tags: { tr: ["Müze", "Mezopotamya", "Arkeoloji"], en: ["Museum", "Mesopotamia", "Archaeology"] },
  },
  {
    id: "mardin-beyazsu",
    cityId: "mardin",
    wikiQuery: "Beyazsu Mardin",
    name: { tr: "Beyazsu Vadisi", en: "Beyazsu Valley" },
    category: "nature",
    neighborhood: "Nusaybin - Midyat Yolu",
    lat: 37.1812,
    lng: 41.2588,
    rating: 4.5,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 22:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Mardin'in kurak tepeleri ortasında buz gibi akan berrak kaynak suyu ve su üstü sedirleri.",
      en: "Lush oasis valley with crystal-clear cold springs and wooden dining platforms over the water.",
    },
    description: {
      tr: "Midyat ile Nusaybin arasında yer alan Beyazsu, özellikle yaz sıcaklarında buz gibi akan deresinin üzerine kurulmuş ahşap tahtlarda dinlenmek için yöre halkının favori vahasıdır.",
      en: "Tucked between Midyat and Nusaybin, Beyazsu is a refreshing green canyon where locals gather on shaded wooden decks right over the icy stream.",
    },
    insiderTip: {
      tr: "Mardin-Midyat arası geçişte öğle molası için ideal; suyun üstündeki sedirlerde taze alabalık veya çay keyfi yap.",
      en: "The perfect midday cool-down stop between Mardin and Midyat—relax on the over-water platforms with tea or fresh trout.",
    },
    tags: { tr: ["Vaha", "Doğa", "Serinlik"], en: ["Oasis", "Nature", "Springs"] },
  },
  {
    id: "mardin-sakip-sabanci-muzesi",
    cityId: "mardin",
    wikiQuery: "Sakip Sabanci Mardin City Museum",
    name: { tr: "Sakıp Sabancı Mardin Kent Müzesi", en: "Sakıp Sabancı Mardin City Museum" },
    category: "museum",
    neighborhood: "Artuklu",
    lat: 37.3125,
    lng: 40.7289,
    rating: 4.7,
    reviewCount: 2700,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 50,
    shortDesc: {
      tr: "1889 yapımı Süvari Kışlası'nda Mardin'in çok kültürlü kent yaşamı ve çağdaş sanat galerisi.",
      en: "Restored 1889 Ottoman cavalry barracks showcasing Mardin's multicultural heritage and contemporary art.",
    },
    description: {
      tr: "Mardin'in mimari dokusunu, esnaf geleneğini, mutfağını ve çok dinli tarihini interaktif sergi salonlarıyla anlatan müze, alt katında Dilek Sabancı Sanat Galerisi'ni barındırır.",
      en: "Interactive galleries trace Mardin's architectural heritage, crafts, and multi-faith history, paired with rotating contemporary art exhibitions.",
    },
    insiderTip: {
      tr: "Kasımiye Medresesi'ne inmeden önce uğrarsan Mardin'in tarihini çok daha net bağlamla gezersin.",
      en: "Visit before exploring the old town to get rich context on Mardin's stone architecture and traditions.",
    },
    tags: { tr: ["Kent Müzesi", "Sanat", "Kültür"], en: ["City Museum", "Art", "Culture"] },
  },

  // ESKİŞEHİR (+6)
  {
    id: "eskisehir-balmumu-muzesi",
    cityId: "eskisehir",
    wikiQuery: "Yilmaz Buyukersen Wax Museum Eskisehir",
    name: { tr: "Yılmaz Büyükerşen Balmumu Heykeller Müzesi", en: "Eskişehir Wax Sculptures Museum" },
    category: "museum",
    neighborhood: "Odunpazarı",
    lat: 39.7634,
    lng: 30.5256,
    rating: 4.7,
    reviewCount: 11200,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "10:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 50,
    shortDesc: {
      tr: "Türkiye'nin ilk balmumu heykeller müzesi; 200'den fazla tarihi ve çağdaş figür.",
      en: "Turkey's first wax museum featuring over 200 lifelike historical and cultural figures.",
    },
    description: {
      tr: "Odunpazarı'nın kalbinde yer alan müzede Atatürk'ten Osmanlı padişahlarına, bilim insanlarından sanatçılara kadar 200'ü aşkın el yapımı balmumu heykel sergilenir; gelirleri kız çocuklarının eğitimine bağışlanır.",
      en: "Located in historic Odunpazarı, this museum displays over 200 handcrafted wax figures of Turkish and world icons, with ticket proceeds supporting girls' education.",
    },
    insiderTip: {
      tr: "Hafta sonları kapıda kuyruk olabiliyor; sabah 10:00 açılışında gidersen rahatça gezersin.",
      en: "Weekend queues can get long—arrive right at 10:00 AM opening for a relaxed visit.",
    },
    tags: { tr: ["Müze", "Odunpazarı", "Aile"], en: ["Museum", "Odunpazarı", "Family"] },
    mustSee: true,
  },
  {
    id: "eskisehir-cam-sanatlari",
    cityId: "eskisehir",
    wikiQuery: "Contemporary Glass Arts Museum Eskisehir",
    name: { tr: "Çağdaş Cam Sanatları Müzesi", en: "Contemporary Glass Arts Museum" },
    category: "museum",
    neighborhood: "Odunpazarı",
    lat: 39.7636,
    lng: 30.5249,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "10:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 40,
    shortDesc: {
      tr: "Restore edilmiş 3 tarihi Odunpazarı konağında Türkiye'nin ilk cam sanatları müzesi.",
      en: "Turkey's first glass arts museum set inside three restored traditional Ottoman mansions.",
    },
    description: {
      tr: "Yerli ve yabancı cam sanatçılarının üfleme ve sıcak cam eserlerini barındıran müze, canlı cam üfleme atölyesiyle de ziyaretçilere benzersiz bir deneyim sunar.",
      en: "Showcasing luminous blown-glass sculptures by Turkish and international artists, with live glassblowing demonstrations in the courtyard.",
    },
    insiderTip: {
      tr: "Balmumu Müzesi ile hemen yan yana; ikisini tek yürüyüşte art arda gezebilirsin.",
      en: "Right next door to the Wax Museum—combine both easily in one Odunpazarı stroll.",
    },
    tags: { tr: ["Cam Sanatı", "Müze", "Odunpazarı"], en: ["Glass Art", "Museum", "Odunpazarı"] },
  },
  {
    id: "eskisehir-kursunlu-kulliyesi",
    cityId: "eskisehir",
    wikiQuery: "Kursunlu Mosque Eskisehir",
    name: { tr: "Kurşunlu Camii ve Külliyesi (Lületaşı Müzesi)", en: "Kurşunlu Complex & Meerschaum Museum" },
    category: "historical",
    neighborhood: "Odunpazarı",
    lat: 39.7646,
    lng: 30.5284,
    rating: 4.7,
    reviewCount: 4700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "1525 yapımı Osmanlı külliyesi, sıcak cam atölyeleri ve dünyaca ünlü Lületaşı Müzesi.",
      en: "1525 Ottoman mosque complex housing Eskişehir's famous Meerschaum (White Gold) Museum and glass studios.",
    },
    description: {
      tr: "Çoban Mustafa Paşa tarafından 1525'te yaptırılan külliye; cami, kervansaray ve medrese odalarında bugün Eskişehir'in simgesi lületaşı ustaları ve el sanatları atölyelerini ağırlıyor.",
      en: "Built in 1525, this serene stone complex now hosts the Meerschaum Museum and working artisan studios where Eskişehir's famous white stone is carved.",
    },
    insiderTip: {
      tr: "Avludaki atölyelerde ustaların bembeyaz lületaşını ince ince oymasını izleyebilir, sertifikalı el işi parçalar alabilirsin.",
      en: "Peek into the courtyard workshops to watch master carvers sculpt Eskişehir's famous white meerschaum stone.",
    },
    tags: { tr: ["Osmanlı", "Lületaşı", "El Sanatları"], en: ["Ottoman", "Meerschaum", "Crafts"] },
  },
  {
    id: "eskisehir-kentpark",
    cityId: "eskisehir",
    wikiQuery: "Kentpark Eskisehir",
    name: { tr: "Kentpark ve Yapay Plaj", en: "Kentpark & Inland Beach" },
    category: "nature",
    neighborhood: "Şeker",
    lat: 39.7764,
    lng: 30.5561,
    rating: 4.6,
    reviewCount: 6500,
    priceLevel: "free",
    entryFee: { tr: "Park ücretsiz", en: "Park free" },
    hours: "07:00 - 23:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Porsuk Çayı kenarında Türkiye'nin ilk yapay deniz plajı, göleti ve yürüyüş yollarıyla dev şehir parkı.",
      en: "Expansive riverside park famous for Turkey's first inland sandy beach, koi ponds, and shaded trails.",
    },
    description: {
      tr: "300 bin metrekarelik alana yayılan Kentpark, Bozkır'ın ortasında gerçek kumlu yapay plajı, aşk adası, restoranları ve geniş çim alanlarıyla Eskişehir'in modern yüzünü gösterir.",
      en: "Spanning 300,000 sqm along the Porsuk River, Kentpark surprises visitors with a real-sand inland beach, tranquil ponds, and green picnic lawns.",
    },
    insiderTip: {
      tr: "Tramvayla kolayca ulaşılır; yaz günlerinde akşam serinliğinde gölet çevresinde yürümek çok keyiflidir.",
      en: "Easily reached by tram—stroll around the koi pond in the cool evening breeze.",
    },
    tags: { tr: ["Park", "Doğa", "Yürüyüş"], en: ["Park", "Nature", "Walk"] },
  },
  {
    id: "eskisehir-devrim-arabasi",
    cityId: "eskisehir",
    wikiQuery: "Devrim car Eskisehir",
    name: { tr: "TÜRASAŞ Devrim Arabaları Müzesi", en: "Devrim Car Museum" },
    category: "museum",
    neighborhood: "Tepebaşı",
    lat: 39.7745,
    lng: 30.5062,
    rating: 4.8,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1961'de 129 günde üretilen Türkiye'nin ilk yerli otomobili Devrim'in sergilendiği müze.",
      en: "Museum showcasing 'Devrim', Turkey's first indigenous automobile built in 129 days in 1961.",
    },
    description: {
      tr: "Türk mühendislerinin 1961 yılında Eskişehir Demiryolu Fabrikası'nda ürettiği efsanevi Devrim otomobilinin ayakta kalan tek örneği, üretim sürecine ait belgeler ve fotoğraflarla burada sergilenir.",
      en: "Houses the sole surviving prototype of Turkey's historic 1961 Devrim sedan alongside original blueprints, tools, and engineering photos.",
    },
    insiderTip: {
      tr: "Gar binasına yürüme mesafesinde; ücretsiz ve çok etkileyici bir 30 dakikalık durak.",
      en: "Walking distance from Eskişehir Train Station—a free, inspiring 30-minute stop.",
    },
    tags: { tr: ["Müze", "Otomobil", "Tarih"], en: ["Museum", "Automobile", "History"] },
  },
  {
    id: "eskisehir-yazilikaya-midas",
    cityId: "eskisehir",
    wikiQuery: "Midas Monument Yazilikaya",
    name: { tr: "Yazılıkaya (Midas Anıtı) ve Frig Vadisi", en: "Midas Monument (Yazılıkaya) & Phrygian Valley" },
    category: "historical",
    neighborhood: "Han",
    lat: 39.2014,
    lng: 30.7136,
    rating: 4.8,
    reviewCount: 3300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "MÖ 6. yüzyılda kayaya oyulmuş 17 metrelik dev Frigya Midas Anıtı ve antik kaya yerleşimi.",
      en: "Monumental 17-meter Phrygian rock-cut facade from the 6th century BC in the heart of Phrygian Valley.",
    },
    description: {
      tr: "Frigyalıların dini merkezi olan Yazılıkaya platosu, geometrik desenlerle işlenmiş dev Midas Anıtı, kaya mezarları ve antik su sarnıçlarıyla açık hava hazinesidir.",
      en: "The sacred capital of ancient Phrygia, featuring the towering geometric Midas Monument, rock-cut tombs, and ancient cisterns atop a volcanic plateau.",
    },
    insiderTip: {
      tr: "Eskişehir merkezden araçla yaklaşık 1 saat sürer; sabah ışığı anıtın doğu cephesini altın gibi aydınlatır.",
      en: "About 1 hour south of Eskişehir by car—morning sunlight illuminates the carved facade in warm gold.",
    },
    tags: { tr: ["Frigya", "Antik Kent", "Kaya Anıtı"], en: ["Phrygia", "Ancient", "Rock Monument"] },
  },

  // KONYA (+6)
  {
    id: "konya-sille",
    cityId: "konya",
    wikiQuery: "Sille Konya",
    name: { tr: "Tarihi Sille Köyü ve Aya Elena Kilisesi", en: "Historic Sille Village & Aya Elena Church" },
    category: "historical",
    neighborhood: "Selçuklu",
    lat: 37.9289,
    lng: 32.4201,
    rating: 4.7,
    reviewCount: 7100,
    priceLevel: "free",
    entryFee: { tr: "Köy ücretsiz, kilise ekonomik", en: "Village free, church budget" },
    hours: "09:00 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "5.000 yıllık tarihi taş köy, MS 327 yapımı Aya Elena Kilisesi, dere kenarı taş köprüler ve kafeler.",
      en: "5,000-year-old stone valley village featuring the 327 AD Aya Elena Church, stone bridges, and cozy cafes.",
    },
    description: {
      tr: "Konya merkezine yalnızca 8 km uzaklıktaki Sille, Hristiyanlığın ilk dönemlerinden kalma kaya oyma mekanları, İmparator Konstantin'in annesi Helena'nın yaptırdığı kilise ve restore edilmiş taş evleriyle büyüleyicidir.",
      en: "Just 8 km from Konya, Sille preserves early Christian rock dwellings, the 4th-century Aya Elena Church, and restored stone houses lining a peaceful creek.",
    },
    insiderTip: {
      tr: "Dere kenarındaki taş kafelerde kahve içip gün batımında kayalara oyulmuş mağaraların manzarasını izle.",
      en: "Enjoy Turkish coffee by the stone creek and watch sunset glow across the rock-carved cliff caves.",
    },
    tags: { tr: ["Tarihi Köy", "Kilise", "Fotoğraf"], en: ["Historic Village", "Church", "Photography"] },
    mustSee: true,
  },
  {
    id: "konya-kelebek-bahcesi",
    cityId: "konya",
    wikiQuery: "Konya Tropical Butterfly Garden",
    name: { tr: "Konya Tropikal Kelebek Bahçesi", en: "Konya Tropical Butterfly Garden" },
    category: "nature",
    neighborhood: "Selçuklu",
    lat: 37.9553,
    lng: 32.4926,
    rating: 4.7,
    reviewCount: 14500,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 60,
    shortDesc: {
      tr: "Avrupa'nın en büyük kelebek uçuş alanına sahip, 60'tan fazla tropikal kelebek türünü barındıran cam sera.",
      en: "Europe's largest butterfly flight area with 60+ tropical butterfly species flying freely in a lush dome.",
    },
    description: {
      tr: "Kelebek kanadı şeklindeki modern mimarisiyle dikkat çeken bahçe, yıl boyu 26°C sıcaklık ve %80 nem oranıyla tropikal bitkiler arasında binlerce kelebeği yakından görme imkanı sunar.",
      en: "Shaped like a giant butterfly, this climate-controlled tropical conservatory lets thousands of exotic butterflies flutter freely among tropical flora.",
    },
    insiderTip: {
      tr: "İçerisi tropikal sıcak ve nemlidir; parlak renkli kıyafet giyersen kelebekler omzuna konabilir!",
      en: "It's warm and humid inside—wear bright colors and butterflies may even land on your shoulder!",
    },
    tags: { tr: ["Doğa", "Aile", "Kelebek"], en: ["Nature", "Family", "Butterflies"] },
    mustSee: true,
  },
  {
    id: "konya-alaeddin-tepesi",
    cityId: "konya",
    wikiQuery: "Alaeddin Mosque Konya",
    name: { tr: "Alâeddin Tepesi ve Alâeddin Camii", en: "Alaeddin Hill & Alaeddin Mosque" },
    category: "historical",
    neighborhood: "Karatay",
    lat: 37.8732,
    lng: 32.4926,
    rating: 4.6,
    reviewCount: 8900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 45,
    shortDesc: {
      tr: "Anadolu Selçuklu Devleti'nin başkenti Konya'nın kalbindeki tarihi höyük ve 12. yüzyıl sultan camii.",
      en: "Historic central mound and 12th-century Seljuk royal mosque housing the tombs of eight Anatolian sultans.",
    },
    description: {
      tr: "Konya'nın tam merkezindeki höyük üzerinde yükselen Alâeddin Camii, abanoz ağacından oyma minberi ve avlusundaki Selçuklu sultan türbeleriyle Anadolu Selçuklu tarihinin başyapıtıdır.",
      en: "Crowning Konya's central park mound, this 12th-century mosque preserves an intricate ebony minbar and the royal mausoleums of the Seljuk sultans.",
    },
    insiderTip: {
      tr: "Camiyi gezdikten sonra tepedeki çay bahçesinde oturup Mevlana Caddesi'ne doğru yürüyüşe geçebilirsin.",
      en: "Take a tea break in the hilltop park before strolling straight down Mevlana Avenue toward the Mevlana Museum.",
    },
    tags: { tr: ["Selçuklu", "Tarih", "Park"], en: ["Seljuk", "History", "Park"] },
  },
  {
    id: "konya-ince-minareli",
    cityId: "konya",
    wikiQuery: "Ince Minaret Medrese Konya",
    name: { tr: "İnce Minareli Medrese (Taş ve Ahşap Eserler Müzesi)", en: "Ince Minare Madrasa & Museum" },
    category: "museum",
    neighborhood: "Selçuklu",
    lat: 37.8729,
    lng: 32.4896,
    rating: 4.8,
    reviewCount: 4300,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1264 yapımı Selçuklu taç kapısı ve Anadolu'nun en görkemli taş/ahşap kabartma koleksiyonu.",
      en: "1264 Seljuk masterpiece famed for its calligraphic stone portal and medieval stone & wood carvings.",
    },
    description: {
      tr: "Vezir Sahip Ata tarafından yaptırılan medrese, taş üzerine işlenmiş Yasin ve Fetih sureleriyle süslü devasa taç kapısı ve içindeki çift başlı Selçuklu kartalı kabartmalarıyla büyüleyicidir.",
      en: "Built in 1264, this madrasa features one of Anatolia's most ornate stone portals and displays iconic Seljuk double-headed eagle reliefs inside.",
    },
    insiderTip: {
      tr: "Alâeddin Tepesi'ne 2 dakika yürüme mesafesinde; içerdeki çift başlı Selçuklu kartalı kabartmasını mutlaka gör.",
      en: "Just a 2-minute walk from Alaeddin Hill—don't miss the famous Seljuk double-headed eagle stone relief inside.",
    },
    tags: { tr: ["Selçuklu", "Müze", "Mimari"], en: ["Seljuk", "Museum", "Architecture"] },
  },
  {
    id: "konya-karatay-medresesi",
    cityId: "konya",
    wikiQuery: "Karatay Madrasa Konya",
    name: { tr: "Karatay Medresesi (Çini Eserler Müzesi)", en: "Karatay Madrasa (Tile Museum)" },
    category: "museum",
    neighborhood: "Karatay",
    lat: 37.8749,
    lng: 32.4928,
    rating: 4.8,
    reviewCount: 4600,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1251 yapımı medresenin yıldızlı gökyüzünü andıran turkuaz Selçuklu çini kubbesi.",
      en: "1251 Seljuk madrasa crowned by a breathtaking turquoise-and-cobalt starry mosaic tile dome.",
    },
    description: {
      tr: "Emir Celaleddin Karatay tarafından yaptırılan yapı, kubbesini kaplayan firuze ve patlıcan moru yıldız çinileri ve Kubadabad Sarayı çinileriyle dünyanın en özel çini müzelerinden biridir.",
      en: "Famous for its celestial turquoise-and-cobalt tile dome and royal ceramic tiles excavated from the Seljuk Kubadabad Palace.",
    },
    insiderTip: {
      tr: "Kubbenin tam altındaki havuzun kenarından yukarı bak; turkuaz yıldız çinilerinin simetrisi baş döndürücüdür.",
      en: "Stand beside the central pool and look straight up—the symmetry of the turquoise starry dome is mesmerizing.",
    },
    tags: { tr: ["Çini", "Selçuklu", "Müze"], en: ["Tiles", "Seljuk", "Museum"] },
  },
  {
    id: "konya-japon-parki",
    cityId: "konya",
    wikiQuery: "Kyoto Japanese Park Konya",
    name: { tr: "Konya Kyoto Japon Parkı", en: "Konya Kyoto Japanese Park" },
    category: "nature",
    neighborhood: "Selçuklu",
    lat: 37.9631,
    lng: 32.5174,
    rating: 4.6,
    reviewCount: 7200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 22:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Kyoto ile kardeş şehir projesiyle kurulmuş gölet, ahşap köprüler ve Japon çay evi.",
      en: "Serene Kyoto sister-city garden with koi ponds, red wooden bridges, and a traditional Japanese tea pavilion.",
    },
    description: {
      tr: "Türkiye'nin en büyük Japon bahçelerinden biri olan park, taş fenerleri, Japon akçaağaçları, koi balıklı göleti ve pagoda mimarili kafesiyle huzurlu bir mola noktasıdır.",
      en: "One of Turkey's largest Japanese gardens, featuring stone lanterns, koi ponds, Japanese maples, and a pagoda-style lakeside cafe.",
    },
    insiderTip: {
      tr: "Tropikal Kelebek Bahçesi'ne çok yakın; ikisini aynı yarım günde birleştirebilirsin.",
      en: "Very close to the Tropical Butterfly Garden—easy to visit both in the same half-day.",
    },
    tags: { tr: ["Bahçe", "Doğa", "Huzur"], en: ["Garden", "Nature", "Peaceful"] },
  },

  // ŞANLIURFA (+6)
  {
    id: "sanliurfa-harran",
    cityId: "sanliurfa",
    wikiQuery: "Harran beehive houses",
    name: { tr: "Harran Kümbet Evleri ve İlk İslam Üniversitesi", en: "Harran Beehive Houses & Ancient University" },
    category: "historical",
    neighborhood: "Harran",
    lat: 36.8639,
    lng: 39.0315,
    rating: 4.6,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ören yeri ücretsiz, kültür evi ekonomik", en: "Ruins free, cultural house budget" },
    hours: "08:30 - 18:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "Yazın serin kışın sıcak tutan konik kerpiç kümbet evler ve 8. yüzyıl Harran Üniversitesi kalıntıları.",
      en: "Iconic mud-brick beehive houses and ruins of the 8th-century Harran University on the Mesopotamian plain.",
    },
    description: {
      tr: "Mezopotamya'nın en eski yerleşimlerinden Harran, üst üste bindirilmiş tuğlalardan yapılan eşsiz konik kümbet evleri ve tarihin ilk bilim merkezlerinden Ulu Camii/Üniversite kalıntılarıyla ünlüdür.",
      en: "One of Mesopotamia's oldest settlements, Harran is famed for its conical mud-brick beehive homes and the ruins of one of the world's earliest universities.",
    },
    insiderTip: {
      tr: "Harran Kültür Evi'nin içine girip konik tavanın yaz sıcağında içeriyi nasıl serin tuttuğunu bizzat hisset.",
      en: "Step inside the Harran Cultural House to feel how the conical mud-brick domes stay naturally cool in desert heat.",
    },
    tags: { tr: ["Mezopotamya", "Mimari", "Antik"], en: ["Mesopotamia", "Architecture", "Ancient"] },
    mustSee: true,
  },
  {
    id: "sanliurfa-halfeti",
    cityId: "sanliurfa",
    wikiQuery: "Halfeti sunken mosque",
    name: { tr: "Halfeti Batık Şehir ve Rumkale", en: "Halfeti Sunken City & Rumkale" },
    category: "nature",
    neighborhood: "Halfeti",
    lat: 37.2454,
    lng: 37.8689,
    rating: 4.8,
    reviewCount: 9600,
    priceLevel: "budget",
    entryFee: { tr: "Tekne turu ekonomik", en: "Boat tour budget" },
    hours: "09:00 - 18:30",
    durationMinutes: 120,
    shortDesc: {
      tr: "Fırat Nehri suları altında kalan Savaşan Köyü minaresi, siyah güller ve kayalık Rumkale.",
      en: "Cittaslow river town where a sunken mosque minaret rises from the Euphrates alongside cliff-top Rumkale.",
    },
    description: {
      tr: "Birecik Barajı sonrası bir kısmı sular altında kalan 'Sakin Şehir' Halfeti, Fırat Nehri üzerinde yapılan tekne turlarıyla suyun ortasından yükselen minareyi ve görkemli Rumkale'yi görme imkanı sunar.",
      en: "Partially submerged by the Euphrates dam, this Cittaslow gem offers scenic boat tours past the iconic sunken minaret and dramatic Rumkale fortress.",
    },
    insiderTip: {
      tr: "Tekne turunu gün batımına yakın saatte yap; Fırat üzerindeki altın ışık ve su üstündeki minare efsane görünür.",
      en: "Take the late-afternoon boat tour when golden light reflects off the Euphrates and the sunken minaret.",
    },
    tags: { tr: ["Fırat", "Tekne Turu", "Sakin Şehir"], en: ["Euphrates", "Boat Tour", "Cittaslow"] },
    mustSee: true,
  },
  {
    id: "sanliurfa-arkeoloji-muzesi",
    cityId: "sanliurfa",
    wikiQuery: "Sanliurfa Archaeology Museum",
    name: { tr: "Şanlıurfa Arkeoloji ve Haleplibahçe Mozaik Müzesi", en: "Şanlıurfa Archaeology & Mosaic Museum" },
    category: "museum",
    neighborhood: "Haleplibahçe, Eyyübiye",
    lat: 37.1525,
    lng: 38.7805,
    rating: 4.9,
    reviewCount: 8300,
    priceLevel: "moderate",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Göbeklitepe'nin birebir replikası, 11.500 yıllık Balıklıgöl Adamı heykeli ve Amazon Kraliçeleri mozaikleri.",
      en: "Home to the 11,500-year-old Urfa Man statue, Göbeklitepe replicas, and world-famous Amazon Queen mosaics.",
    },
    description: {
      tr: "Türkiye'nin en büyük müze kompleksi olan Şanlıurfa Müzesi, dünyanın bilinen en eski gerçek boyutlu insan heykeli 'Urfa Adamı'nı ve Fırat taşlarıyla yapılmış benzersiz Roma mozaiklerini barındırır.",
      en: "Turkey's largest museum complex, showcasing the world's oldest life-sized human statue (Urfa Man) alongside exquisite Roman mosaics of Amazon Queens.",
    },
    insiderTip: {
      tr: "Göbeklitepe'ye gitmeden önce bu müzeyi gezersen T biçimli dikilitaşların anlamını çok daha iyi kavrarsın.",
      en: "Visit this museum before Göbeklitepe—its full-scale replicas and context make the ancient site come alive.",
    },
    tags: { tr: ["Müze", "Mozaik", "Neolitik"], en: ["Museum", "Mosaics", "Neolithic"] },
    mustSee: true,
  },
  {
    id: "sanliurfa-gumruk-han",
    cityId: "sanliurfa",
    wikiQuery: "Gumruk Hani Sanliurfa",
    name: { tr: "Tarihi Gümrük Hanı", en: "Historic Gümrük Han" },
    category: "culture",
    neighborhood: "Eyyübiye",
    lat: 37.1502,
    lng: 38.7918,
    rating: 4.7,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:30 - 21:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1563 yapımı Osmanlı hanının ortasından geçen berrak su kanalı etrafında menengiç kahvesi ve mırra keyfi.",
      en: "1563 Ottoman caravanserai courtyard where locals sip menengiç coffee and mırra beside a flowing spring.",
    },
    description: {
      tr: "Kanuni Sultan Süleyman döneminde yaptırılan iki katlı taş han, bugün üst katında geleneksel terzileri, avlusunda ise Urfa'nın en otantik çay ve kahve kültürünü yaşatıyor.",
      en: "Built in 1563 under Suleiman the Magnificent, this two-story stone caravanserai is the living social heart of Old Urfa.",
    },
    insiderTip: {
      tr: "Balıklıgöl yürüyüşünden hemen sonra burada sütlü menengiç kahvesi veya acı mırra içmeden Urfa'dan ayrılma!",
      en: "Right after Balıklıgöl, sit in the shaded courtyard for a cup of wild-pistachio menengiç coffee or traditional mırra.",
    },
    tags: { tr: ["Han", "Kahve", "Tarihi Çarşı"], en: ["Caravanserai", "Coffee", "Old Bazaar"] },
  },
  {
    id: "sanliurfa-kalesi",
    cityId: "sanliurfa",
    wikiQuery: "Urfa Castle",
    name: { tr: "Şanlıurfa Kalesi", en: "Urfa Castle" },
    category: "historical",
    neighborhood: "Eyyübiye",
    lat: 37.1459,
    lng: 38.7852,
    rating: 4.6,
    reviewCount: 4500,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:30 - 18:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Balıklıgöl'e tepeden bakan, iki Korint sütunu ve efsanevi mancınık öyküsüyle ünlü antik kale.",
      en: "Hilltop fortress overlooking Balıklıgöl, crowned by two towering Corinthian columns.",
    },
    description: {
      tr: "Damlacık Dağı eteğinde yer alan kale, MÖ 2. yüzyıla uzanan temelleri, 25 burcu ve üzerindeki iki ikiz sütunuyla tüm eski Urfa'yı ve Balıklıgöl platosunu panoramik olarak kucaklar.",
      en: "Built on foundations dating to the 2nd century BC, Urfa Castle commands panoramic views over Balıklıgöl and the limestone roofs of Old Urfa.",
    },
    insiderTip: {
      tr: "Balıklıgöl'ü yukarıdan en iyi fotoğraflayabileceğin nokta; merdivenler dik olduğundan güneşin yumuşadığı saatte çık.",
      en: "The best elevated photo angle of Balıklıgöl—climb up in late afternoon when the sun softens.",
    },
    tags: { tr: ["Kale", "Manzara", "Tarih"], en: ["Castle", "Views", "History"] },
  },
  {
    id: "sanliurfa-karahantepe",
    cityId: "sanliurfa",
    wikiQuery: "Karahantepe",
    name: { tr: "Karahantepe Ören Yeri (Taş Tepeler)", en: "Karahantepe Archaeological Site" },
    category: "historical",
    neighborhood: "Haliliye",
    lat: 37.0908,
    lng: 39.3056,
    rating: 4.8,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz / MüzeKart", en: "Free / MuseumPass" },
    hours: "08:30 - 17:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "Göbeklitepe'nin çağdaşı, 250'den fazla T biçimli dikilitaş ve ana kayaya oyulmuş insan başı kabartmaları.",
      en: "Sister site to Göbeklitepe with 250+ T-shaped pillars and 11,000-year-old bedrock-carved human sculptures.",
    },
    description: {
      tr: "Tek Tek Dağları Milli Parkı içinde yer alan Karahantepe, Taş Tepeler projesinin en çarpıcı keşiflerinden biri olup Neolitik çağın insan figürlü tapınak mimarisini gün yüzüne çıkarıyor.",
      en: "Located in the Tek Tek Mountains, Karahantepe is a groundbreaking Neolithic site revealing dramatic human-head carvings and monumental stone pillars.",
    },
    insiderTip: {
      tr: "Şanlıurfa merkezden araçla yaklaşık 50 dk; Göbeklitepe ile aynı günde birleştirip 12.000 yıl öncesine yolculuk yapabilirsin.",
      en: "About 50 minutes from Urfa center—combine with Göbeklitepe for an unforgettable Neolithic day trip.",
    },
    tags: { tr: ["Neolitik", "Taş Tepeler", "Arkeoloji"], en: ["Neolithic", "Stone Hills", "Archaeology"] },
  },
];

async function fetchWikimediaPhoto(query) {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=5&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=1200&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocal/1.0 (https://trustyourlocal.app)" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (info.mime === "image/jpeg" || info.mime === "image/png") {
        const thumb = info.thumburl || info.url;
        if (thumb) {
          return {
            imageUrl: thumb,
            imageCredit: "Wikimedia Commons",
          };
        }
      }
    }
  } catch (e) {
    console.warn("Wiki photo failed for", query, e.message);
  }
  return null;
}

async function translateAllNewPlaces(places) {
  // Collect unique English strings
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
  const BATCH = 40;

  for (let i = 0; i < list.length; i += BATCH) {
    const slice = list.slice(i, i + BATCH);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
      GEMINI_KEY
    )}`;
    const prompt = `Translate this JSON array of English travel-guide strings into natural German (de), Polish (pl), Russian (ru), Dutch (nl), and Lithuanian (lt). Return ONLY valid JSON {"de":[...],"pl":[...],"ru":[...],"nl":[...],"lt":[...]} where each array has exact length ${slice.length}.\n${JSON.stringify(
      slice
    )}`;

    let parsed = null;
    for (let attempt = 1; attempt <= 5; attempt++) {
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
        await new Promise((r) => setTimeout(r, attempt * 5000));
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
    if (!parsed) throw new Error(`Failed to translate batch starting at ${i}`);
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

  // 1. Fetch real Wikimedia Commons photos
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

  // 2. Translate to DE, PL, RU, NL, LT
  await translateAllNewPlaces(toAdd);

  // 3. Save to places.json
  const merged = [...existing, ...toAdd];
  fs.writeFileSync(PLACES_PATH, JSON.stringify(merged, null, 2) + "\n", "utf8");
  console.log(`Saved ${merged.length} total places to places.json!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
