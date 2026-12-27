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
  // DÜZCE (+6)
  {
    id: "duzce-samandere-selalesi",
    cityId: "duzce",
    wikiQuery: "Samandere Waterfall Duzce",
    name: { tr: "Samandere Şelalesi Tabiat Anıtı", en: "Samandere Waterfall Natural Monument" },
    category: "nature",
    neighborhood: "Samandere, Merkez",
    lat: 40.6928,
    lng: 31.2611,
    rating: 4.8,
    reviewCount: 7200,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Anıtı giriş ücreti", en: "Natural Monument entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Türkiye'nin ilk tescilli Tabiat Anıtı; 500 metrelik kayın ormanı içinde şelale, cadı kazanı ve asma köprüler.",
      en: "Turkey's first registered Natural Monument—cascading waterfalls, mossy boulders, and suspension bridges inside lush beech woods.",
    },
    description: {
      tr: "Düzce'nin en sevilen doğa harikası Samandere Şelalesi, ahşap yürüyüş köprüleri, dev kayın ağaçları ve buz gibi çağlayanlarıyla yaz sıcağında serin bir orman yürüyüşü sunar.",
      en: "Winding through ancient beech trees, Samandere's wooden bridges cross rushing cascades and swirling 'witch's cauldron' rock pools.",
    },
    insiderTip: {
      tr: "Güzeldere Şelalesi ile aynı gün gez; şelale kenarındaki ahşap tesiste kiremitte alabalık harikadır.",
      en: "Pair with Güzeldere Waterfall on the same day and enjoy fresh trout right beside the stream.",
    },
    tags: { tr: ["Şelale", "Tabiat Anıtı", "Orman"], en: ["Waterfall", "Nature", "Forest"] },
    mustSee: true,
  },
  {
    id: "duzce-efteni-golu",
    cityId: "duzce",
    wikiQuery: "Efteni Lake Bird Sanctuary Duzce",
    name: { tr: "Efteni Gölü Kuş Cenneti", en: "Lake Efteni Bird Sanctuary" },
    category: "nature",
    neighborhood: "Gölyaka",
    lat: 40.7611,
    lng: 31.0456,
    rating: 4.7,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "150'den fazla göçmen kuş türüne ev sahipliği yapan, ahşap gözlem kulesi ve göl üstü iskeleli huzurlu sulak alan.",
      en: "Peaceful wetland sanctuary hosting 150+ migratory bird species with wooden watchtowers and mirror-like sunset piers.",
    },
    description: {
      tr: "Gölyaka'daki Efteni Gölü, nilüfer çiçekleri, sazlıkları ve gün batımında suya yansıyan dağ siluetiyle İstanbul–Ankara yolunda nefes almak için eşsiz bir doğa durağıdır.",
      en: "A serene stop between Istanbul and Ankara, Lake Efteni glows at sunset with mountain reflections and water lilies.",
    },
    insiderTip: {
      tr: "Güzeldere Şelalesi'ne çıkarken tam yol üstündedir; gün batımında ahşap iskeleden fotoğraf çek.",
      en: "Right on the road to Güzeldere Waterfall—stop at the wooden pier at sunset.",
    },
    tags: { tr: ["Kuş Cenneti", "Göl", "Gün Batımı"], en: ["Birdwatching", "Lake", "Sunset"] },
  },
  {
    id: "duzce-fakilli-magarasi",
    cityId: "duzce",
    wikiQuery: "Fakilli Cave Akcakoca Duzce",
    name: { tr: "Fakıllı Mağarası (Akçakoca)", en: "Fakıllı Limestone Cave (Akçakoca)" },
    category: "nature",
    neighborhood: "Akçakoca",
    lat: 41.0558,
    lng: 31.1894,
    rating: 4.6,
    reviewCount: 3800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Akçakoca'ya 8 km mesafede fındık bahçeleri içinde yer alan, beyaz sarkıt ve dikitli 350 metrelik serin mağara.",
      en: "Illuminated 350m limestone cavern tucked amidst Akçakoca's hazelnut orchards with sparkling white stalactites.",
    },
    description: {
      tr: "Fındık ağaçlarıyla çevrili Fakıllı Köyü'ndeki mağara, astım hastalarına iyi gelen serin nemli havası ve 'Beyaz Oda' adlı sarkıt galerisiyle Akçakoca gezisinin en keyifli durağıdır.",
      en: "Surrounded by green hazelnut groves, Fakıllı Cave's 'White Room' displays luminous travertine formations.",
    },
    insiderTip: {
      tr: "Akçakoca Ceneviz Kalesi plajı ile birleştirip akşam sahilde taze Karadeniz balığı ye!",
      en: "Combine with Genoese Castle Beach and finish with fresh Black Sea fish on the Akçakoca waterfront.",
    },
    tags: { tr: ["Mağara", "Akçakoca", "Doğa"], en: ["Cave", "Akçakoca", "Nature"] },
  },
  {
    id: "duzce-purenli-yaylasi",
    cityId: "duzce",
    wikiQuery: "Purenli Plateau Duzce",
    name: { tr: "Pürenli Yaylası ve Göleti", en: "Pürenli Alpine Plateau & Pond" },
    category: "nature",
    neighborhood: "Gölyaka",
    lat: 40.6689,
    lng: 31.0286,
    rating: 4.9,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "1400 metre rakımda çam ormanlarının kucağında ahşap yayla evleri, küçük gölet ve Türkiye'nin en popüler kamp alanı.",
      en: "1,400m alpine meadow encircled by dense pines, traditional timber chalets, and a tranquil pond—beloved by campers.",
    },
    description: {
      tr: "İstanbul'a sadece 2.5 saat mesafedeki Pürenli Yaylası, ilkbaharda mor çiğdemler ve yazın serin yıldızlı geceleriyle şehir stresinden tamamen kopmak isteyenlerin gözdesidir.",
      en: "Just 2.5 hours from Istanbul, Pürenli enchants visitors with spring wildflowers, pine-scented air, and starry highland skies.",
    },
    insiderTip: {
      tr: "Son birkaç kilometresi stabilize orman yoludur; yanına termosla çay ve akşam için polar al.",
      en: "The final stretch is a gravel forest road—pack a warm layer even in summer.",
    },
    tags: { tr: ["Yayla", "Kamp", "Orman"], en: ["Plateau", "Camping", "Forest"] },
    mustSee: true,
  },
  {
    id: "duzce-akcakoca-yukari-mahalle",
    cityId: "duzce",
    wikiQuery: "Akcakoca Historic Houses Duzce",
    name: { tr: "Akçakoca Tarihi Yukarı Mahalle Pazarı", en: "Akçakoca Historic Yukarı Mahalle & Local Market" },
    category: "culture",
    neighborhood: "Akçakoca",
    lat: 41.0842,
    lng: 31.1194,
    rating: 4.7,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "150 yıllık Osmanlı ahşap konakları arasında hafta sonları kurulan el yapımı mantı, gözleme ve fındık pazarı.",
      en: "150-year-old Ottoman timber mansions hosting a beloved weekend market of handmade mantı, gözleme, and local hazelnuts.",
    },
    description: {
      tr: "Sivil mimari koruma altındaki Yukarı Mahalle, taş sokakları ve yerel kadınların açtığı yöresel lezzet tezgahlarıyla Akçakoca'nın en sıcak, samimi yüzünü sunar.",
      en: "A preserved hilltop quarter where local women serve homemade Black Sea pastries beneath 19th-century wooden bay windows.",
    },
    insiderTip: {
      tr: "Pazar günleri kurulan yerel pazarda 'melengücceği tatlısı' ve taze kavrulmuş Akçakoca fındığı tat!",
      en: "Visit on Sunday for the lively local market and try traditional melengücceği dessert.",
    },
    tags: { tr: ["Tarihi Evler", "Yerel Pazar", "Gastronomi"], en: ["Historic Houses", "Market", "Food"] },
  },
  {
    id: "duzce-melen-cayi-rafting",
    cityId: "duzce",
    wikiQuery: "Melen River Rafting Duzce",
    name: { tr: "Melen Çayı Rafting Parkuru (Cumayeri)", en: "Melen River Rafting Gorge (Cumayeri)" },
    category: "nature",
    neighborhood: "Dokuzdeğirmen, Cumayeri",
    lat: 40.9169,
    lng: 30.9583,
    rating: 4.8,
    reviewCount: 5600,
    priceLevel: "moderate",
    entryFee: { tr: "Rafting turu ücretli", en: "Guided rafting paid" },
    hours: "09:00 - 18:00",
    durationMinutes: 150,
    shortDesc: {
      tr: "İstanbul ve Ankara'ya en yakın 13 km'lik adrenalin dolu rafting parkuru ve nehir kenarı köy kahvaltısı.",
      en: "13 km white-water rafting gorge—the closest major rafting adventure to Istanbul and Ankara, with riverside village breakfasts.",
    },
    description: {
      tr: "İlkbaharda coşan sularıyla 3+ zorluk derecesine ulaşan Büyük Melen Çayı, profesyonel rehberler eşliğinde 2 saatlik güvenli ve heyecan dolu bir rafting deneyimi sunar.",
      en: "Surging through green forest hills, the Melen River delivers an exhilarating 2-hour guided white-water run.",
    },
    insiderTip: {
      tr: "Nisan–Haziran arası su seviyesi en yüksek ve heyecanlıdır; yanına yedek kıyafet al.",
      en: "April to June offers the biggest rapids—bring a dry change of clothes.",
    },
    tags: { tr: ["Rafting", "Macera", "Nehir"], en: ["Rafting", "Adventure", "River"] },
  },

  // ZONGULDAK (+6)
  {
    id: "zonguldak-eregli-aleMDar-gemisi",
    cityId: "zonguldak",
    wikiQuery: "Gazi Alemdar Ship Museum Eregli",
    name: { tr: "Gazi Alemdar Gemi Müzesi ve Ereğli Sahili", en: "Gazi Alemdar Historic Ship Museum (Ereğli)" },
    category: "museum",
    neighborhood: "Karadeniz Ereğli",
    lat: 41.2806,
    lng: 31.4189,
    rating: 4.8,
    reviewCount: 5200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "Kurtuluş Savaşı'nın tek deniz zaferini kazanan efsanevi Alemdar Gemisi'nin birebir müzesi ve Ereğli sahil kordonu.",
      en: "Full-scale museum replica of the heroic 1921 Alemdar ship on Karadeniz Ereğli's scenic Black Sea promenade.",
    },
    description: {
      tr: "1921'de Kurtuluş Savaşı'nın tek deniz çarpışmasını kazanan Gazi Alemdar Gemisi'nin anısına yapılan müze, Karadeniz Ereğli'nin palmiyeli sahil yürüyüş yolunun simgesidir.",
      en: "Honoring Turkey's sole naval victory of the 1921 War of Independence, this waterfront museum anchors Ereğli's breezy coastal park.",
    },
    insiderTip: {
      tr: "Ereğli'ye gelmişken meşhur Osmanlı çileği reçelinden ve Ereğli pidesinden tatmadan dönme!",
      en: "Try rare fragrant Ottoman strawberry jam and crispy Ereğli pide right along the waterfront.",
    },
    tags: { tr: ["Müze Gemi", "Tarih", "Sahil"], en: ["Ship Museum", "History", "Coast"] },
    mustSee: true,
  },
  {
    id: "zonguldak-harmankaya-selaleleri",
    cityId: "zonguldak",
    wikiQuery: "Harmankaya Waterfalls Zonguldak",
    name: { tr: "Harmankaya Şelaleleri Kanyonu", en: "Harmankaya Waterfalls Forest Trail" },
    category: "nature",
    neighborhood: "Kokaksu, Merkez",
    lat: 41.4086,
    lng: 31.8025,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Zonguldak merkeze sadece 15 dakika mesafede sık kayın ormanı içinde art arda dökülen üç gizli şelale.",
      en: "Three secluded forest waterfalls cascading through a lush beech gorge just 15 minutes from downtown Zonguldak.",
    },
    description: {
      tr: "Kömür şehri imajını tamamen yıkan yemyeşil Harmankaya Kanyonu, yürüyüş patikaları, kayalık geçitleri ve serin göletleriyle doğa fotoğrafçılarının gizli adresidir.",
      en: "Shattering the coal-town stereotype, Harmankaya hides emerald forest pools and three cascading waterfalls minutes from the city.",
    },
    insiderTip: {
      tr: "Su geçirmez yürüyüş ayakkabısı giy; yağmur sonrası dere geçişleri biraz ıslak olabilir.",
      en: "Wear waterproof trail shoes—stream crossings get lively after rain.",
    },
    tags: { tr: ["Şelale", "Trekking", "Doğa"], en: ["Waterfall", "Trekking", "Nature"] },
  },
  {
    id: "zonguldak-kapuz-plaji",
    cityId: "zonguldak",
    wikiQuery: "Kapuz Beach Zonguldak",
    name: { tr: "Kapuz Plajı ve Fener Mahallesi Seyir Kayalıkları", en: "Kapuz Blue-Flag Beach & Lighthouse Quarter" },
    category: "nature",
    neighborhood: "Fener / Kapuz, Merkez",
    lat: 41.4644,
    lng: 31.8114,
    rating: 4.6,
    reviewCount: 4900,
    priceLevel: "budget",
    entryFee: { tr: "Plaj girişi ekonomik / Fener ücretsiz", en: "Beach budget / Lighthouse free" },
    hours: "08:00 - 21:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Mavi bayraklı Karadeniz koyu ve Fransız döneminden kalma tarihi Fener Mahallesi'nin deniz feneri manzarası.",
      en: "Blue-Flag Black Sea cove beside Zonguldak's historic cliffside Lighthouse Quarter with sweeping sea views.",
    },
    description: {
      tr: "Zonguldak'ın en sevilen mavi bayraklı plajı Kapuz ve hemen yukarısındaki 1908 yapımı tarihi Deniz Feneri, dik yamaçların Karadeniz'le buluştuğu eşsiz bir gün batımı manzarası sunar.",
      en: "Combining a sheltered Blue-Flag beach with the historic 1908 cliffside lighthouse and tree-lined French-era villas.",
    },
    insiderTip: {
      tr: "Gün batımında Fener Mahallesi'ndeki kafe teraslarında oturup Karadeniz'e bakan feneri izle!",
      en: "Watch the sun dip into the Black Sea from the historic Fener neighborhood terraces.",
    },
    tags: { tr: ["Plaj", "Deniz Feneri", "Karadeniz"], en: ["Beach", "Lighthouse", "Black Sea"] },
  },
  {
    id: "zonguldak-devrek-bastoncular",
    cityId: "zonguldak",
    wikiQuery: "Devrek Walking Stick Bazaar Zonguldak",
    name: { tr: "Devrek Bastoncular Çarşısı (UNESCO Yaşayan Miras)", en: "Devrek Artisanal Walking-Stick Bazaar" },
    category: "culture",
    neighborhood: "Devrek",
    lat: 41.2192,
    lng: 31.9558,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "Kızılcık ağacından oyulan dünyaca ünlü yılan motifli Devrek bastonlarının yapıldığı asırlık el sanatları çarşısı.",
      en: "Centuries-old craft quarter where master carvers hand-sculpt world-famous cornelian-cherry Devrek walking sticks.",
    },
    description: {
      tr: "1800'lerden beri kızılcık dalının kurutulup işlenmesiyle yapılan Devrek bastonları, dünya liderlerine hediye edilen nadide bir Türk el sanatıdır; çarşıda ustaları çalışırken izleyebilirsin.",
      en: "Watch fourth-generation artisans carve coiled-serpent motifs into seasoned cornelian-cherry wood—a prized Turkish craft.",
    },
    insiderTip: {
      tr: "Devrek'e uğramışken meşhur çıtır Devrek simidi ve beyaz baklava tatmayı unutma!",
      en: "Try crispy Devrek sesame simit and famous local white baklava while browsing the workshops.",
    },
    tags: { tr: ["El Sanatları", "Baston", "Çarşı"], en: ["Crafts", "Artisans", "Bazaar"] },
  },
  {
    id: "zonguldak-bolucu-yenice-ormanlari",
    cityId: "zonguldak",
    wikiQuery: "Caycuma Kadıoglu Mosaics Zonguldak",
    name: { tr: "Kadıoğlu Roma Mozaikleri ve Çaycuma Filyos Vadisi", en: "Kadıoğlu Roman Villa Mosaics (Çaycuma)" },
    category: "historical",
    neighborhood: "Çaycuma",
    lat: 41.4586,
    lng: 32.0472,
    rating: 4.6,
    reviewCount: 1400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "MS 3. yüzyıldan kalma Roma villasında kusursuz korunmuş mitolojik tanrı ve mevsim mozaikleri.",
      en: "Remarkably preserved 3rd-century Roman villa floor mosaics depicting mythological figures along the Filyos Valley.",
    },
    description: {
      tr: "Filyos (Tios) Antik Kenti'ne çok yakın konumdaki Kadıoğlu Köyü'nde bulunan Roma villası, Batı Karadeniz'in en nadir ve renkli antik mozaik tabanlarını yerinde sergiler.",
      en: "Minutes from ancient Tios (Filyos), these colorful 3rd-century Roman floor mosaics are a hidden archaeological gem.",
    },
    insiderTip: {
      tr: "Filyos Antik Kenti ve kumsalı ile aynı gün gez; Çaycuma'da manda yoğurdu mutlaka dene!",
      en: "Combine with ancient Filyos and try rich local water-buffalo yogurt in Çaycuma.",
    },
    tags: { tr: ["Mozaik", "Roma", "Arkeoloji"], en: ["Mosaics", "Roman", "Archaeology"] },
  },
  {
    id: "zonguldak-kizilcapinar-baraji",
    cityId: "zonguldak",
    wikiQuery: "Eregli Castle and Mosque Zonguldak",
    name: { tr: "Karadeniz Ereğli Kalesi ve Orhangazi Camii (Ayasofya)", en: "Ereğli Byzantine Citadel & Orhangazi Mosque" },
    category: "historical",
    neighborhood: "Karadeniz Ereğli",
    lat: 41.2842,
    lng: 31.4169,
    rating: 4.6,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Antik Herakleia Pontika'nın surları ve 4. yüzyılda kilise olarak yapılıp 1360'ta camiye çevrilen tarihi yapı.",
      en: "Ancient Heraclea Pontica fortress walls and a 4th-century Byzantine basilica converted into Orhangazi Mosque in 1360.",
    },
    description: {
      tr: "Mitolojide Herkül'ün yeraltına indiği Cehennemağzı Mağaraları'nın hemen üstündeki tarihi tepede yer alan kale ve Orhangazi Camii, Ereğli'nin 2500 yıllık tarihini özetler.",
      en: "Crowning the hill above the mythical Caves of Hades, the citadel and 4th-century basilica-mosque trace 2,500 years of history.",
    },
    insiderTip: {
      tr: "Cehennemağzı Mağaraları ve Gazi Alemdar Gemisi ile üçlü Ereğli yürüyüşü yapabilirsin.",
      en: "Pairs effortlessly with the Caves of Hades and Gazi Alemdar Ship Museum.",
    },
    tags: { tr: ["Bizans", "Kale", "Tarih"], en: ["Byzantine", "Castle", "History"] },
  },

  // KIRKLARELİ (+6)
  {
    id: "kirklareli-kiyikoy",
    cityId: "kirklareli",
    wikiQuery: "Kiyikoy Vize Kirklareli",
    name: { tr: "Kıyıköy, Aya Nikola Kaya Manastırı ve Pabuçdere", en: "Kıyıköy Fishing Village & St. Nicholas Rock Monastery" },
    category: "historical",
    neighborhood: "Vize",
    lat: 41.6356,
    lng: 28.0956,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "İki nehir arasında Karadeniz'e uzanan Bizans surlu balıkçı kasabası ve 6. yüzyıl kayaya oyulmuş Aya Nikola Manastırı.",
      en: "Byzantine-walled Black Sea fishing village nestled between two rivers, featuring the 6th-century rock-cut St. Nicholas Monastery.",
    },
    description: {
      tr: "Istranca Ormanları'nın Karadeniz'le buluştuğu Kıyıköy, Bizans dönemi kale kapısı, kayalara oyulmuş dünyanın en eski kaya manastırlarından Aya Nikola ve Pabuçdere sandal turlarıyla büyüleyicidir.",
      en: "Framed by Strandja forests and the Black Sea, Kıyıköy blends ancient Byzantine gates, a 6th-century cliff monastery, and peaceful river boat rides.",
    },
    insiderTip: {
      tr: "Pabuçdere'de küçük kayıkla orman içi dere turu yapıp limanda taze Karadeniz kalkanı veya hamsi ye!",
      en: "Rent a small rowboat on Pabuçdere River and dine on fresh Black Sea fish at the harbor.",
    },
    tags: { tr: ["Balıkçı Kasabası", "Kaya Manastırı", "Karadeniz"], en: ["Fishing Village", "Monastery", "Black Sea"] },
    mustSee: true,
  },
  {
    id: "kirklareli-vize-antik-tiyatro",
    cityId: "kirklareli",
    wikiQuery: "Vize Ancient Theater Kirklareli",
    name: { tr: "Vize (Cittaslow) Antik Tiyatrosu ve Küçük Ayasofya", en: "Vize Cittaslow: Roman Theater & Little Hagia Sophia" },
    category: "historical",
    neighborhood: "Vize",
    lat: 41.5736,
    lng: 27.7664,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Trakya'nın tek bilinen antik Roma tiyatrosu, 6. yüzyıl Gazi Süleyman Paşa Camii (Küçük Ayasofya) ve Sakin Şehir atmosferi.",
      en: "Thrace's only excavated Roman theater and a 6th-century Byzantine basilica in Turkey's tranquil Cittaslow town of Vize.",
    },
    description: {
      tr: "Eski Trak Krallığı'nın başkenti Vize, Cittaslow (Sakin Şehir) unvanı, 4000 kişilik antik Roma tiyatrosu ve Justinianus döneminden kalma Küçük Ayasofya'sıyla kültür hazinesidir.",
      en: "Ancient capital of the Thracian kingdom, slow-city Vize preserves a 4,000-seat Roman theater and a Justinian-era basilica.",
    },
    insiderTip: {
      tr: "Kıyıköy'e giderken tam yol üstündedir; Vize'nin meşhur ıhlamur balından mutlaka al!",
      en: "Right on the road to Kıyıköy—pick up fragrant local linden-blossom honey in town.",
    },
    tags: { tr: ["Cittaslow", "Roma Tiyatrosu", "Trakya"], en: ["Cittaslow", "Roman Theater", "Thrace"] },
  },
  {
    id: "kirklareli-ataturk-evi",
    cityId: "kirklareli",
    wikiQuery: "Ataturk House Kirklareli",
    name: { tr: "Kırklareli Atatürk Evi ve Yayla Mahallesi", en: "Kırklareli Atatürk House & Historic Yayla Quarter" },
    category: "museum",
    neighborhood: "Yayla, Merkez",
    lat: 41.7372,
    lng: 27.2286,
    rating: 4.8,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Selanik'teki Atatürk Evi'nin birebir kopyası ve hemen çevresindeki 19. yüzyıl Rum-Osmanlı konakları.",
      en: "Faithful replica of Atatürk's Thessaloniki birthplace surrounded by charming 19th-century timber mansions in Yayla Quarter.",
    },
    description: {
      tr: "Kırklareli'nin en fotojenik bölgesi Yayla Mahallesi'nde yer alan Atatürk Evi, aslına uygun pembe dış cephesi ve dönem odalarıyla şehrin en çok ziyaret edilen kültürel durağıdır.",
      en: "Set in Kırklareli's picturesque Yayla neighborhood, this pink-hued replica house is lined with historic cafes and mansions.",
    },
    insiderTip: {
      tr: "Çıkışta Kırklareli'nin meşhur hardaliyesini (alkolsüz üzüm-hardal içeceği) ve Kırklareli köftesini dene!",
      en: "Sample Kırklareli's unique non-alcoholic spiced grape drink (hardaliye) and local grilled köfte nearby.",
    },
    tags: { tr: ["Müze", "Tarihi Mahalle", "Ücretsiz"], en: ["Museum", "Historic Quarter", "Free"] },
  },
  {
    id: "kirklareli-igneada-feneri",
    cityId: "kirklareli",
    wikiQuery: "Igneada Lighthouse Kirklareli",
    name: { tr: "İğneada (Limanköy) Fransız Feneri ve Mert Gölü", en: "İğneada Historic Lighthouse & Lake Mert" },
    category: "nature",
    neighborhood: "İğneada, Demirköy",
    lat: 41.8869,
    lng: 28.0289,
    rating: 4.8,
    reviewCount: 4600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "1866'da Sultan Abdülaziz'in yaptırdığı Türkiye'nin en batıdaki Karadeniz feneri ve kano yapılan Mert Gölü.",
      en: "1866 cliffside Black Sea lighthouse near the Bulgarian border and tranquil Lake Mert for longoz kayaking.",
    },
    description: {
      tr: "İğneada Longoz Ormanları'nın denize kavuştuğu Mert Gölü'nde kano yapabilir, ardından 5 km ilerideki Limanköy sırtlarında 160 yıllık tarihi Fransız Feneri'nden Karadeniz'i izleyebilirsin.",
      en: "Paddle a kayak where the flooded forest meets the Black Sea at Lake Mert, then catch sunset at the 1866 Limanköy Lighthouse.",
    },
    insiderTip: {
      tr: "Mert Gölü'nde sabah erken saatte kano kiralayıp longoz ağaçlarının içine doğru kürek çekmek efsanedir!",
      en: "Rent a morning kayak on Lake Mert to glide silently into the submerged longoz tree tunnels.",
    },
    tags: { tr: ["Deniz Feneri", "Kano", "Longoz"], en: ["Lighthouse", "Kayaking", "Longoz"] },
    mustSee: true,
  },
  {
    id: "kirklareli-asagi-pinar",
    cityId: "kirklareli",
    wikiQuery: "Asagi Pinar Open Air Museum Kirklareli",
    name: { tr: "Aşağı Pınar Açık Hava Köy Müzesi (8200 Yıllık Neolitik)", en: "Aşağı Pınar 8,200-Year-Old Neolithic Village" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 41.7167,
    lng: 27.2244,
    rating: 4.6,
    reviewCount: 1600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Anadolu'dan Avrupa'ya ilk tarım kültürünün geçtiği 8200 yıllık Neolitik köy canlandırması ve arkeoloji parkı.",
      en: "Reconstructed 8,200-year-old Neolithic village marking the historic bridge where farming spread from Anatolia into Europe.",
    },
    description: {
      tr: "Avrupa tarih öncesi arkeolojisi için kilit önem taşıyan Aşağı Pınar, aslına uygun canlandırılmış Neolitik kerpiç evleri ve sergi alanıyla zaman yolculuğu yaşatır.",
      en: "Walk through life-sized reconstructed Neolithic wattle-and-daub homes at one of Thrace's most important prehistoric sites.",
    },
    insiderTip: {
      tr: "Şehir merkezine sadece 10 dakika mesafededir; özellikle çocuklu aileler için çok öğretici.",
      en: "Just 10 minutes from downtown—great open-air stop for history lovers and families.",
    },
    tags: { tr: ["Neolitik", "Açık Hava Müzesi", "Tarih"], en: ["Neolithic", "Open-Air Museum", "History"] },
  },
  {
    id: "kirklareli-luleburgaz-sokullu",
    cityId: "kirklareli",
    wikiQuery: "Sokullu Mehmet Pasa Mosque Luleburgaz",
    name: { tr: "Sokullu Mehmet Paşa Külliyesi (Lüleburgaz - Mimar Sinan)", en: "Sokullu Mehmet Paşa Complex (Mimar Sinan)" },
    category: "historical",
    neighborhood: "Lüleburgaz",
    lat: 41.4044,
    lng: 27.3503,
    rating: 4.8,
    reviewCount: 4400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Mimar Sinan'ın 1569'da Avrupa yolu üzerindeki en görkemli menzil külliyesi; cami, medrese, arasta ve çifte hamam.",
      en: "Mimar Sinan's grand 1569 Ottoman roadside complex on the historic Istanbul–Europe highway, uniting mosque, madrasa, and hamam.",
    },
    description: {
      tr: "Sadrazam Sokullu Mehmet Paşa için Mimar Sinan'ın inşa ettiği külliye, geniş kubbeli camisi, kemerli arastası ve zarif taş işçiliğiyle Trakya'daki en önemli Osmanlı mimari eseridir.",
      en: "Designed by Mimar Sinan in 1569, this harmonious stone complex served imperial caravans traveling between Istanbul and Europe.",
    },
    insiderTip: {
      tr: "İstanbul–Edirne yolunda Lüleburgaz'dan geçerken 30 dakikalık harika bir mimari mola noktasıdır.",
      en: "An effortless 30-minute architectural detour if you're driving between Istanbul and Edirne.",
    },
    tags: { tr: ["Mimar Sinan", "Osmanlı", "Külliye"], en: ["Mimar Sinan", "Ottoman", "Architecture"] },
  },

  // BİLECİK (+6)
  {
    id: "bilecik-harmankaya-kanyonu",
    cityId: "bilecik",
    wikiQuery: "Harmankaya Canyon Tabiat Parki Bilecik",
    name: { tr: "Harmankaya Kanyonu Tabiat Parkı", en: "Harmankaya Canyon Nature Park" },
    category: "nature",
    neighborhood: "Yenipazar / İnhisar",
    lat: 40.1389,
    lng: 30.4814,
    rating: 4.8,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "600 metre yüksekliğinde dik kireçtaşı duvarları, 3 km'lik kanyon geçişi ve nefes kesen seyir terası.",
      en: "Soaring 600-meter limestone canyon walls with dramatic cliffside viewpoints and a thrilling 3 km gorge.",
    },
    description: {
      tr: "Bilecik'in en etkileyici doğa harikası Harmankaya Kanyonu, sarp kaya duvarları, şelale göletleri ve uçurum kenarındaki seyir alanıyla doğa sporcuları ve fotoğrafçıları büyüler.",
      en: "Towering vertical cliffs frame turquoise stream pools and dramatic viewpoints overlooking one of Marmara's deepest gorges.",
    },
    insiderTip: {
      tr: "Kanyonun içine inmek profesyonel ekipman ister ama üst seyir terasından manzara herkese açık ve muhteşemdir!",
      en: "The upper rim viewpoint is easy to reach and delivers jaw-dropping views straight down the 600m gorge.",
    },
    tags: { tr: ["Kanyon", "Manzara", "Doğa"], en: ["Canyon", "Views", "Nature"] },
    mustSee: true,
  },
  {
    id: "bilecik-kure-dursun-fakih",
    cityId: "bilecik",
    wikiQuery: "Dursun Fakih Tomb Sogut Bilecik",
    name: { tr: "Dursun Fakıh Türbesi ve Osmanlı Kuruluş Tepesi", en: "Dursun Fakıh Hilltop Shrine (Söğüt)" },
    category: "historical",
    neighborhood: "Küre, Söğüt",
    lat: 40.0564,
    lng: 30.1472,
    rating: 4.8,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Osmanlı Devleti'nin ilk kadısı ve ilk bağımsızlık hutbesini okuyan Dursun Fakıh'ın tüm ovaya hakim zirve türbesi.",
      en: "Panoramic hilltop shrine of Dursun Fakıh, the first chief judge who read the Ottoman Empire's founding proclamation in 1299.",
    },
    description: {
      tr: "Şeyh Edebali'nin damadı ve Osman Gazi'nin bacanağı Dursun Fakıh'ın yüksek bir tepe üzerindeki türbesi, Söğüt ovasına 360 derece bakan eşsiz bir tarih ve manzara noktasıdır.",
      en: "Crowning a breezy hilltop above Söğüt, this serene stone shrine honors the scholar who proclaimed Ottoman independence.",
    },
    insiderTip: {
      tr: "Ertuğrul Gazi Türbesi'ne sadece 10 dakika mesafededir; tepedeki rüzgar ve manzara harikadır.",
      en: "Just 10 minutes from Ertuğrul Gazi's Tomb—don't miss the 360-degree valley panorama.",
    },
    tags: { tr: ["Osmanlı Kuruluş", "Söğüt", "Manzara"], en: ["Ottoman Heritage", "Söğüt", "Panorama"] },
  },
  {
    id: "bilecik-osmaneli-tarihi-evler",
    cityId: "bilecik",
    wikiQuery: "Osmaneli Historic Houses Bilecik",
    name: { tr: "Tarihi Osmaneli Konakları ve Aya Yorgi Kilisesi", en: "Historic Osmaneli Mansions & St. George Church" },
    category: "culture",
    neighborhood: "Osmaneli",
    lat: 40.3586,
    lng: 30.0119,
    rating: 4.7,
    reviewCount: 2500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Sakarya Nehri kıyısında restore edilmiş rengarenk 19. yüzyıl Osmanlı konakları, Rüstem Paşa Camii ve tarihi kilise.",
      en: "Colorful restored 19th-century Ottoman mansions along the Sakarya River, paired with a 1518 mosque and historic Greek church.",
    },
    description: {
      tr: "Antik Roma'dan beri İpek Yolu geçiş noktası olan Osmaneli, ahşap cumbalı konakları, 1876 yapımı Aya Yorgi Kilisesi ve meşhur ayva lokumuyla sakin bir kültür kasabasıdır.",
      en: "A quiet Silk Road town on the Sakarya River boasting restored timber mansions, the 1876 St. George Church, and famous quince lokum.",
    },
    insiderTip: {
      tr: "Osmaneli'nin coğrafi işaretli ayva lokumu ve Lefke bezi dokumalarını yerel kooperatiften alabilirsin!",
      en: "Taste Osmaneli's signature quince lokum and browse handwoven Lefke cotton textiles.",
    },
    tags: { tr: ["Tarihi Evler", "İpek Yolu", "Kültür"], en: ["Historic Houses", "Silk Road", "Culture"] },
  },
  {
    id: "bilecik-kucukelmalı-tabiat-parki",
    cityId: "bilecik",
    wikiQuery: "Kucukelmali Nature Park Pazaryeri Bilecik",
    name: { tr: "Küçükelmalı Tabiat Parkı ve Göleti", en: "Küçükelmalı Forest Lake Nature Park" },
    category: "nature",
    neighborhood: "Pazaryeri",
    lat: 39.9614,
    lng: 29.8742,
    rating: 4.7,
    reviewCount: 3200,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Çam ve meşe ormanlarının göle yansıdığı, ahşap yürüyüş parkurlu ve kamp alanlı sakin gölet.",
      en: "Serene pine-and-oak forested lake offering easy lakeside trails, wooden docks, and peaceful picnic meadows.",
    },
    description: {
      tr: "Pazaryeri ilçesindeki Küçükelmalı Göleti, şehir gürültüsünden uzak tertemiz havası ve özellikle sonbahardaki renk cümbüşüyle Bilecik'in en sevilen mesire yeridir.",
      en: "A quiet highland lake surrounded by dense oak and pine woods, glowing gold in autumn.",
    },
    insiderTip: {
      tr: "Pazaryeri merkezden geçerken meşhur Pazaryeri bozası ve helvası tatmayı unutma!",
      en: "Stop in Pazaryeri town for famous traditional fermented boza and sesame halva.",
    },
    tags: { tr: ["Göl", "Orman", "Piknik"], en: ["Lake", "Forest", "Picnic"] },
  },
  {
    id: "bilecik-metristepe-zafer-aniti",
    cityId: "bilecik",
    wikiQuery: "Metristepe Monument Bozuyuk Bilecik",
    name: { tr: "Metristepe Zafer Anıtı (İnönü Savaşları)", en: "Metristepe Victory Memorial (1921)" },
    category: "historical",
    neighborhood: "Bozüyük",
    lat: 39.8556,
    lng: 30.1236,
    rating: 4.8,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Atatürk'ün 'Siz orada yalnız düşmanı değil, milletin makus talihini de yendiniz' sözüne konu olan 1921 İnönü Zaferi tepesi.",
      en: "Historic 1921 battlefield ridge overlooking the İnönü plain, commemorated by a striking hilltop Victory Monument.",
    },
    description: {
      tr: "I. ve II. İnönü Zaferlerinin kazanıldığı 1300 metre rakımlı Metristepe, 24 metrelik anıtsal sütunları ve İnönü Ovası'na bakan geniş panoramasıyla derin bir tarih durağıdır.",
      en: "At 1,300m elevation, Metristepe honors the decisive 1921 Battles of İnönü with sweeping views across the valley.",
    },
    insiderTip: {
      tr: "Tepede rüzgar sert eser; panoramik anıt fotoğrafı için öğleden sonra ışığı harikadır.",
      en: "Bring a windbreaker—the hilltop breeze is brisk and afternoon light illuminates the monument beautifully.",
    },
    tags: { tr: ["Anıt", "Tarih", "Manzara"], en: ["Monument", "History", "Views"] },
  },
  {
    id: "bilecik-pelitozu-golepark",
    cityId: "bilecik",
    wikiQuery: "Pelitozu Lake Park Bilecik",
    name: { tr: "Pelitözü Gölpark ve Yaşayan Şehir Müzesi", en: "Pelitözü Lake Park & Living City Museum" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 40.1742,
    lng: 29.9619,
    rating: 4.6,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 23:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Şehir merkezine 5 dakika mesafede çam ağaçlı göl yürüyüş yolu, deniz bisikleti ve Bilecik'in interaktif kent müzesi.",
      en: "Lakeside walking and cycling park 5 minutes from downtown, paired with Bilecik's interactive Living City Museum.",
    },
    description: {
      tr: "Bilecik'in en canlı dinlenme alanı Pelitözü Gölpark, göl çevresi kafeleri ve hemen şehir merkezindeki Osmanlı Padişahları Tarih Şeridi ile keyifli bir akşamüstü rotası sunar.",
      en: "Bilecik's favorite lakeside promenade with cafes, pedal boats, and easy access to downtown's Ottoman Heritage Trail.",
    },
    insiderTip: {
      tr: "Göl kenarında akşamüstü yürüyüşü yapıp ardından merkezde meşhur Bilecik bıldırcın kebabı veya nohutlu mantı dene.",
      en: "Take a late-afternoon loop around the lake, then try local chickpea mantı in town.",
    },
    tags: { tr: ["Göl Parkı", "Yürüyüş", "Müze"], en: ["Lake Park", "Walk", "Museum"] },
  },

  // UŞAK (+6)
  {
    id: "usak-clandras-koprusu",
    cityId: "usak",
    wikiQuery: "Clandras Bridge Karahalli Usak",
    name: { tr: "Clandras Köprüsü (2500 Yıllık Frig Köprüsü ve Şelale)", en: "Clandras Ancient Phrygian Bridge & Waterfall" },
    category: "historical",
    neighborhood: "Karahallı",
    lat: 38.3742,
    lng: 29.4769,
    rating: 4.8,
    reviewCount: 7900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Banaz Çayı üzerinde 2500 yıllık tek kemerli antik Frig taş köprüsü ve hemen yanından dökülen serin şelale.",
      en: "2,500-year-old single-arch Phrygian stone bridge spanning the Banaz River right beside a lush cascading waterfall.",
    },
    description: {
      tr: "Ulubey Kanyonu'na yakın konumdaki Clandras Köprüsü, iki uç kayaya oturan 24 metrelik zarif kemeri, köprünün dibinden dökülen şelalesi ve çınar gölgesindeki çay bahçesiyle Uşak'ın en fotojenik kartpostalıdır.",
      en: "Anchored into sheer canyon rock for 2,500 years, Clandras Bridge and its adjacent waterfall create Uşak's most iconic postcard scene.",
    },
    insiderTip: {
      tr: "Ulubey Kanyonu Cam Teras ve Blaundus Antik Kenti ile aynı gün harika bir üçgen rota oluşturur!",
      en: "Combine Clandras Bridge, Ulubey Canyon Glass Terrace, and ancient Blaundus into one unforgettable day trip.",
    },
    tags: { tr: ["Frig Köprüsü", "Şelale", "Fotoğraf"], en: ["Ancient Bridge", "Waterfall", "Photography"] },
    mustSee: true,
  },
  {
    id: "usak-tasyaran-vadisi",
    cityId: "usak",
    wikiQuery: "Tasyaran Valley Usak",
    name: { tr: "Taşyaran Vadisi Tabiat Parkı", en: "Taşyaran Sculpted Rock Valley" },
    category: "nature",
    neighborhood: "Yenişehir, Merkez",
    lat: 38.6019,
    lng: 29.0756,
    rating: 4.7,
    reviewCount: 6400,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Su ve rüzgarın milyonlarca yılda ressam paleti gibi oyduğu kıvrımlı mermer-granit kanyon ve berrak dere.",
      en: "Surreal water-sculpted granite and marble canyon whose swirling rock waves resemble an artist's palette.",
    },
    description: {
      tr: "İzmir–Uşak karayolu üzerindeki Taşyaran Vadisi, akarsuyun kayaları dalga dalga şekillendirdiği jeolojik oluşumları ve vadi tabanına inen seyir patikasıyla büyüleyici bir doğa durağıdır.",
      en: "Right off the İzmir–Uşak highway, Taşyaran's smooth, wave-carved rock walls and canyon stream are a photographer's dream.",
    },
    insiderTip: {
      tr: "İzmir'den Uşak veya Denizli'ye giderken tam yol üstündedir; 45 dakikalık harika bir doğa molası verir.",
      en: "An effortless 45-minute scenic stop right along the İzmir–Uşak highway.",
    },
    tags: { tr: ["Kanyon", "Jeoloji", "Fotoğraf"], en: ["Canyon", "Geology", "Photography"] },
    mustSee: true,
  },
  {
    id: "usak-ataturk-etnografya-muzesi",
    cityId: "usak",
    wikiQuery: "Ataturk and Ethnography Museum Usak",
    name: { tr: "Atatürk ve Etnografya Müzesi (Trikopis'in Teslim Olduğu Konak)", en: "Atatürk & Ethnography Museum (Historic Mansion)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 38.6756,
    lng: 29.4033,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1922'de Atatürk'ün karargah olarak kullandığı tarihi Kaftancı Konağı ve dünyaca ünlü antik Uşak halıları.",
      en: "19th-century mansion used as Atatürk's 1922 headquarters, also displaying world-renowned historic Uşak carpets.",
    },
    description: {
      tr: "Kurtuluş Savaşı'nın dönüm noktası olan Yunan Başkomutanı Trikopis'in kılıcını teslim ettiği tarihi konak, bugün hem Atatürk'ün çalışma odasını hem de meşhur Uşak halı kültürünü sergiler.",
      en: "Site of the historic 1922 surrender during the War of Independence, pairing period rooms with classic handwoven Uşak carpets.",
    },
    insiderTip: {
      tr: "Müze çıkışında merkezde meşhur Uşak tarhana çorbası ve demir tatlısı tatmayı unutma!",
      en: "Try authentic sun-dried Uşak tarhana soup right downtown after your visit.",
    },
    tags: { tr: ["Müze", "Atatürk", "Uşak Halısı"], en: ["Museum", "History", "Carpets"] },
  },
  {
    id: "usak-kent-tarihi-muzesi",
    cityId: "usak",
    wikiQuery: "Usak City History Museum",
    name: { tr: "Uşak Kent Tarihi Müzesi (İlk Elektrik ve Şeker Fabrikası)", en: "Uşak City History Museum (Firsts of Turkey)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 38.6742,
    lng: 29.4061,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "Türkiye'nin ilk elektrik santrali, ilk şeker fabrikası ve dünyaca ünlü Uşak halılarının öyküsünü anlatan modern müze.",
      en: "Engaging city museum celebrating Uşak's 'City of Firsts' legacy—Turkey's first sugar factory, power plant, and royal carpets.",
    },
    description: {
      tr: "1920'lerin tarihi belediye binasında yer alan müze, 'İlkler Şehri Uşak'ın sanayi, dokuma ve sosyal tarihini balmumu figürler ve interaktif sergilerle canlandırır.",
      en: "Housed in a restored 1920s civic building, this museum brings Uşak's pioneering industrial and carpet-weaving heritage to life.",
    },
    insiderTip: {
      tr: "Tarihi Bedesten ve Ulu Camii'ye yürüyerek 3 dakikadır; giriş tamamen ücretsiz.",
      en: "Free entry and a 3-minute walk from the historic covered bazaar and Great Mosque.",
    },
    tags: { tr: ["Kent Müzesi", "Tarih", "Ücretsiz"], en: ["City Museum", "History", "Free"] },
  },
  {
    id: "usak-ulubey-pepuza",
    cityId: "usak",
    wikiQuery: "Pepuza Ancient City Usak",
    name: { tr: "Pepuza Antik Kenti ve Cılandıras Kaya Manastırı", en: "Pepuza Ancient City & Canyon Rock Monastery" },
    category: "historical",
    neighborhood: "Karayakuplu, Ulubey",
    lat: 38.3958,
    lng: 29.4356,
    rating: 4.6,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Ulubey Kanyonu derinliklerinde 2. yüzyılda 'Yeni Kudüs' ilan edilen gizemli antik kent ve 3 katlı kaya manastırı.",
      en: "Mysterious 2nd-century 'New Jerusalem' of early Montanism hidden deep inside Ulubey Canyon with a 3-story rock monastery.",
    },
    description: {
      tr: "Erken Hristiyanlık tarihinin en ilginç merkezlerinden Pepuza, Ulubey Kanyonu'nun sessiz vadisinde kayalara oyulmuş çok katlı manastırı ve Roma köprüsü kalıntılarıyla keşif tutkunlarını büyüler.",
      en: "Tucked in a tranquil arm of Ulubey Canyon, Pepuza preserves a multi-story cliffside monastery and ancient Roman bridge ruins.",
    },
    insiderTip: {
      tr: "Clandras Köprüsü'ne sadece 10 dakika mesafededir; tamamen sakin, kalabalıksız bir kanyon keşfi sunar.",
      en: "Just 10 minutes from Clandras Bridge—a wonderfully quiet, off-the-beaten-path canyon ruin.",
    },
    tags: { tr: ["Antik Kent", "Kaya Manastırı", "Kanyon"], en: ["Ancient City", "Monastery", "Canyon"] },
  },
  {
    id: "usak-murat-dagi-termal",
    cityId: "usak",
    wikiQuery: "Murat Mountain Thermal Usak",
    name: { tr: "Banaz Hamamboğazı ve Murat Dağı Termal Yaylası", en: "Hamamboğazı Thermal Springs & Mount Murat" },
    category: "nature",
    neighborhood: "Banaz",
    lat: 38.7986,
    lng: 29.7486,
    rating: 4.6,
    reviewCount: 3300,
    priceLevel: "budget",
    entryFee: { tr: "Tesis ücretli / Orman ücretsiz", en: "Thermal paid / Forest free" },
    hours: "08:00 - 22:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Çam ormanları içinde üç farklı mineral yapısına sahip (gazoz, kara su, sarıkız) şifalı termal kaynaklar.",
      en: "Pine-forested thermal retreat offering three distinct natural mineral hot springs in the foothills of Mount Murat.",
    },
    description: {
      tr: "Uşak–Afyon yolu üzerindeki Banaz Hamamboğazı, serin çam ormanlarının ortasında doğal mineralli sıcak sularıyla dört mevsim huzurlu bir termal mola sunar.",
      en: "Nestled in fragrant pine woods along the Uşak–Afyon route, Hamamboğazı is prized for its healing mineral baths.",
    },
    insiderTip: {
      tr: "Yol üstünde kısa bir mola verip çam havası eşliğinde termal suyun keyfini çıkarabilirsin.",
      en: "An easy highway detour for a relaxing pine-forest thermal soak.",
    },
    tags: { tr: ["Termal", "Çam Ormanı", "Kaplıca"], en: ["Thermal", "Pine Forest", "Hot Springs"] },
  },

  // KARAMAN (+6)
  {
    id: "karaman-binbirkilise",
    cityId: "karaman",
    wikiQuery: "Binbirkilise Madensehri Karaman",
    name: { tr: "Binbirkilise Ören Yeri (Madenşehri ve Karadağ)", en: "Binbirkilise (Thousand and One Churches)" },
    category: "historical",
    neighborhood: "Madenşehri, Karadağ",
    lat: 37.4369,
    lng: 33.1539,
    rating: 4.8,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Sönmüş Karadağ yanardağının eteklerinde 5–9. yüzyıllardan kalma onlarca bazalt taş Bizans kilisesi ve manastırı.",
      en: "Dramatic volcanic-stone ruins of dozens of 5th–9th century Byzantine churches scattered across the slopes of Mount Karadağ.",
    },
    description: {
      tr: "Erken Hristiyanlık döneminin en önemli manastır merkezlerinden Binbirkilise, koyu volkanik andezit taşından yapılmış kemerli bazilikaları ve Karadağ'ın vahşi yılkı atlarıyla büyüleyici bir açık hava müzesidir.",
      en: "Once a major Byzantine pilgrimage center, Binbirkilise's dark basalt basilicas rise starkly across Mount Karadağ's volcanic ridges.",
    },
    insiderTip: {
      tr: "Madenşehri'nden yukarı Değle Ören Yeri'ne doğru çık; şanslıysan Karadağ'ın özgür yılkı atlarını görürsün!",
      en: "Drive up from Madenşehri to Değle ruins—keep an eye out for Mount Karadağ's famous wild horses!",
    },
    tags: { tr: ["Bizans", "Antik Kent", "Yılkı Atları"], en: ["Byzantine", "Ancient Ruins", "Wild Horses"] },
    mustSee: true,
  },
  {
    id: "karaman-aktekke-mader-i-mevlana",
    cityId: "karaman",
    wikiQuery: "Aktekke Mosque Karaman",
    name: { tr: "Aktekke Camii (Mader-i Mevlana Türbesi)", en: "Aktekke Mosque (Tomb of Rumi's Mother)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 37.1819,
    lng: 33.2156,
    rating: 4.9,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "Mevlana Celaleddin Rumi'nin annesi Mümine Hatun ve ailesinin medfun bulunduğu 1370 yapımı Karamanoğlu külliyesi.",
      en: "1370 Karamanid mosque and tranquil shrine housing the tomb of Mümine Hatun, mother of the poet Rumi.",
    },
    description: {
      tr: "Mevlana'nın Konya'ya gitmeden önce 7 yıl yaşadığı ve evlendiği Karaman'daki Aktekke Camii, annesi Mümine Hatun'un türbesiyle Anadolu'nun en huzurlu manevi mekanlarındandır.",
      en: "Before moving to Konya, Rumi lived and married in Karaman for seven years—his mother rests inside this serene 14th-century mosque.",
    },
    insiderTip: {
      tr: "Karaman'ın tam merkezindedir; çıkışta Karamanoğlu Mehmet Bey'in Türkçeyi resmi dil ilan ettiği meydanda yürü!",
      en: "Right in downtown Karaman—walk through the nearby square celebrating the 1277 declaration of Turkish as official language.",
    },
    tags: { tr: ["Mevlana", "Karamanoğlu", "Tarih"], en: ["Rumi", "Medieval", "History"] },
    mustSee: true,
  },
  {
    id: "karaman-incesu-magarasi",
    cityId: "karaman",
    wikiQuery: "Incesu Cave Taskale Karaman",
    name: { tr: "İncesu Mağarası (Taşkale)", en: "İncesu Travertine Cave (Taşkale)" },
    category: "nature",
    neighborhood: "Taşkale",
    lat: 37.1208,
    lng: 33.6356,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "Taşkale Tahıl Ambarları'na 10 dakika mesafede 1356 metrelik traverten havuzlu ve sarkıtlı büyüleyici mağara.",
      en: "1,356-meter limestone cave 10 minutes from Taşkale, featuring illuminated travertine pools and sparkling stalactites.",
    },
    description: {
      tr: "Miyosen döneminden kalma kireçtaşları içinde oluşan İncesu Mağarası, katmanlı traverten havuzları ve kolay ahşap yürüyüş platformuyla Taşkale gezisinin vazgeçilmez tamamlayıcısıdır.",
      en: "Carved into Miocene limestone, İncesu's terraced travertine pools and easy walkway pair naturally with Taşkale.",
    },
    insiderTip: {
      tr: "Taşkale Tahıl Ambarları + Manazan Mağaraları + İncesu Mağarası üçlüsünü tek yarım günde gez!",
      en: "Combine Taşkale Granaries, Manazan Cliff Caves, and İncesu Cave in one seamless half-day.",
    },
    tags: { tr: ["Mağara", "Taşkale", "Traverten"], en: ["Cave", "Taşkale", "Travertine"] },
  },
  {
    id: "karaman-ermeneK-turkuaz-golu",
    cityId: "karaman",
    wikiQuery: "Ermenek Turkuaz Lake Karaman",
    name: { tr: "Ermenek Turkuaz Gölü ve Zeyve Pazarı", en: "Ermenek Turquoise Lake & 600-Year-Old Zeyve Market" },
    category: "nature",
    neighborhood: "Ermenek",
    lat: 36.6056,
    lng: 32.9228,
    rating: 4.9,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz / Tekne turu ücretli", en: "Free / Boat tour paid" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Toros kanyonları arasında Norveç fiyortlarını andıran turkuaz göl ve 300 asırlık çınar altındaki 600 yıllık Zeyve Pazarı.",
      en: "Fjord-like turquoise canyon lake in the Taurus Mountains paired with the 600-year-old shaded Zeyve village market.",
    },
    description: {
      tr: "Toros Dağları'nın kalbindeki Ermenek Baraj Gölü, sarp kanyon duvarları arasındaki turkuaz sularında tekne turları ve su değirmenli tarihi Zeyve Pazarı ile Akdeniz'in saklı cennetidir.",
      en: "Carved through soaring Taurus cliffs, Ermenek's electric-turquoise lake and historic plane-tree Zeyve Market are a hidden gem.",
    },
    insiderTip: {
      tr: "Göl üzerinde kanyon tekne turu yapıp Ermenek'in meşhur batırık ve pekmez helvasını tat!",
      en: "Take a canyon boat ride on the turquoise lake and sample Ermenek's signature grape-molasses halva.",
    },
    tags: { tr: ["Turkuaz Göl", "Kanyon", "Toroslar"], en: ["Turquoise Lake", "Canyon", "Mountains"] },
    mustSee: true,
  },
  {
    id: "karaman-tartanzade-konagi",
    cityId: "karaman",
    wikiQuery: "Tartan Evi Mansion Karaman",
    name: { tr: "Tartan Evi (1810 Duvar Resimli Osmanlı Konağı)", en: "Tartan House (1810 Painted Ottoman Mansion)" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 37.1803,
    lng: 33.2119,
    rating: 4.7,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1810 yapımı tarihi konak; üst kat duvarlarında İstanbul Boğazı, Kız Kulesi ve vapur freskleriyle benzersiz.",
      en: "1810 Ottoman mansion famous for its charming upstairs wall frescoes depicting Istanbul's Bosphorus, Maiden's Tower, and steamships.",
    },
    description: {
      tr: "Karaman'ın en zarif sivil mimari örneği Tartan Evi, kalem işi tavanları ve 200 yıl önce Anadolu'nun ortasına çizilmiş İstanbul manzaralı duvar resimleriyle ziyaretçileri şaşırtır.",
      en: "Preserving 200-year-old hand-painted ceilings and unexpected Bosphorus murals right in the heart of Central Anatolia.",
    },
    insiderTip: {
      tr: "Karaman Kalesi ve Hatuniye Medresesi'ne yürüyerek 5 dakikadır; üst kattaki İstanbul fresklerini kaçırma!",
      en: "Five minutes on foot from Karaman Castle—head upstairs to see the 19th-century Istanbul murals.",
    },
    tags: { tr: ["Osmanlı Konağı", "Fresk", "Ücretsiz"], en: ["Ottoman Mansion", "Frescoes", "Free"] },
  },
  {
    id: "karaman-yunus-emre-camii",
    cityId: "karaman",
    wikiQuery: "Yunus Emre Mosque Karaman",
    name: { tr: "Yunus Emre Camii ve Türbesi", en: "Yunus Emre Mosque & Shrine" },
    category: "historical",
    neighborhood: "Kirişçi, Merkez",
    lat: 37.1769,
    lng: 33.2211,
    rating: 4.8,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 30,
    shortDesc: {
      tr: "1349 yapımı Karamanoğlu zaviyesi; Anadolu'nun sevgi ve hoşgörü şairi Yunus Emre'nin anısını yaşatan huzurlu külliye.",
      en: "1349 Karamanid mosque and serene shrine honoring Anatolia's beloved humanist poet Yunus Emre.",
    },
    description: {
      tr: "Türkçenin büyük halk şairi Yunus Emre'ye adanan 14. yüzyıl cami ve türbesi, sade taş mimarisi ve çevresindeki huzurlu parkıyla Karaman'ın kültür rotasının kalbindedir.",
      en: "Dedicated to the 13th-century poet of love and tolerance, this tranquil stone complex is a cornerstone of Karaman's heritage.",
    },
    insiderTip: {
      tr: "Karaman'da mutlaka meşhur 'calla' (güveç) veya 'arabaşı' çorbası deneyip Karaman koyun yoğurdu tadabilirsin.",
      en: "Try traditional Karaman clay-pot 'calla' stew at a local restaurant near the historic center.",
    },
    tags: { tr: ["Yunus Emre", "Karamanoğlu", "Kültür"], en: ["Yunus Emre", "Heritage", "Culture"] },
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
