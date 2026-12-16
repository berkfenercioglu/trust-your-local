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
  // MANİSA (+6)
  {
    id: "manisa-muradiye-camii",
    cityId: "manisa",
    wikiQuery: "Muradiye Mosque Manisa",
    name: { tr: "Muradiye Camii ve Külliyesi (Mimar Sinan)", en: "Muradiye Mosque Complex (Mimar Sinan)" },
    category: "historical",
    neighborhood: "Yunusemre, Merkez",
    lat: 38.6108,
    lng: 27.4244,
    rating: 4.8,
    reviewCount: 6200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Mimar Sinan'ın Ege Bölgesi'ndeki tek eseri; İznik çinileri, kalem işi kubbesi ve hemen yanındaki Arkeoloji Müzesi.",
      en: "Master architect Mimar Sinan's only mosque in the Aegean region, adorned with classic İznik tiles.",
    },
    description: {
      tr: "Sultan III. Murad'ın şehzadeliği sırasında Mimar Sinan'a tasarlattığı 1585 tarihli Muradiye Camii, zarif çifte minareleri ve İznik çinili mihrabıyla Şehzadeler Şehri Manisa'nın tacıdır.",
      en: "Commissioned by Sultan Murad III and designed by Mimar Sinan in 1585, this twin-minaret mosque showcases exquisite İznik tilework.",
    },
    insiderTip: {
      tr: "Cami avlusundaki Sultan Camii yakınlarında her yıl Mesir Macunu festivali yapılır; yerel aktarlarda taze mesir macunu tadabilirsin.",
      en: "Sample authentic 41-spice Mesir Macunu paste from historic herbalists near the mosque courtyard.",
    },
    tags: { tr: ["Mimar Sinan", "Osmanlı", "İznik Çinisi"], en: ["Mimar Sinan", "Ottoman", "Tiles"] },
    mustSee: true,
  },
  {
    id: "manisa-aigai-antik-kenti",
    cityId: "manisa",
    wikiQuery: "Aigai Ancient City Manisa",
    name: { tr: "Aigai Antik Kenti (Aiolis'in Dağ Şehri)", en: "Aigai Ancient City (Hilltop Aeolian Ruins)" },
    category: "historical",
    neighborhood: "Yuntdağı, Yunusemre",
    lat: 38.8317,
    lng: 27.1939,
    rating: 4.8,
    reviewCount: 2400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Yunt Dağları zirvesinde 3 katlı devasa Agora binası, antik meclis (Bouleuterion) ve nefes kesen vadi manzarası.",
      en: "Dramatic mountaintop Aeolian city featuring a rare three-story ancient Agora and sweeping valley panoramas.",
    },
    description: {
      tr: "12 Aiolis kentinden biri olan Aigai, Pergamon (Bergama) ile yarışan görkemli 3 katlı agora duvarları, antik sokakları ve zeytinlikler içindeki sessiz atmosferiyle Ege'nin gizli yıldızıdır.",
      en: "Perched high in the Yunt Mountains, Aigai preserves a towering three-story stone Agora and serene olive-grove views.",
    },
    insiderTip: {
      tr: "Kalabalıktan tamamen uzak gerçek bir antik kent deneyimi; yanına su ve güneş şapkası al.",
      en: "One of the Aegean's least-crowded major ruins—bring water and enjoy the peaceful mountain breeze.",
    },
    tags: { tr: ["Antik Kent", "Agora", "Ege"], en: ["Ancient City", "Agora", "Aegean"] },
  },
  {
    id: "manisa-aglayan-kaya-niobe",
    cityId: "manisa",
    wikiQuery: "Niobe Weeping Rock Manisa",
    name: { tr: "Ağlayan Kaya (Niobe Mitolojik Kayası)", en: "Weeping Rock of Niobe" },
    category: "nature",
    neighborhood: "Çaybaşı, Merkez",
    lat: 38.6064,
    lng: 27.4342,
    rating: 4.5,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 30,
    shortDesc: {
      tr: "Spil Dağı eteklerinde Yunan mitolojisindeki kederli anne Niobe'nin taşlaşmış yüzünü andıran ünlü doğal kaya.",
      en: "Mythological cliff formation on Mount Spil resembling the weeping face of Niobe from ancient Greek legend.",
    },
    description: {
      tr: "Homeros'un İlyada destanında bile adı geçen Ağlayan Kaya, gözyaşlarını andıran su sızıntıları ve şehir merkezine bakan terasıyla Manisa'nın en bilinen mitolojik durağıdır.",
      en: "Mentioned in Homer's Iliad, this natural limestone profile overlooks Manisa from the lower slopes of Mount Spil.",
    },
    insiderTip: {
      tr: "Hemen önündeki çay bahçesinde oturup Spil Dağı eteklerinde kısa bir mola ver.",
      en: "Stop for Turkish tea at the shaded terrace right beside the rock formation.",
    },
    tags: { tr: ["Mitoloji", "Doğa", "Ücretsiz"], en: ["Mythology", "Nature", "Free"] },
  },
  {
    id: "manisa-kula-evleri",
    cityId: "manisa",
    wikiQuery: "Historic Kula Houses Manisa",
    name: { tr: "Tarihi Kula Evleri ve Yunus Emre Türbesi", en: "Historic Kula Ottoman Houses & Yunus Emre" },
    category: "culture",
    neighborhood: "Kula",
    lat: 38.5453,
    lng: 28.6472,
    rating: 4.8,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "18. yüzyıldan kalma 3000'den fazla cumbalı Türk-Rum konağıyla açık hava müzesi gibi korunan tarihi Kula sokakları.",
      en: "Over 3,000 preserved 18th-century Ottoman and Greek bay-windowed wooden houses lining atmospheric cobbled lanes.",
    },
    description: {
      tr: "Kula Volkanik Jeoparkı'nın kalbindeki tarihi Kula çarşısı, Safranbolu'yu aratmayan cumbalı konakları, geleneksel leblebi dükkanları ve Tabduk Emre–Yunus Emre türbesiyle eşsiz bir kültür durağıdır.",
      en: "An unspoiled rival to Safranbolu, Kula's labyrinth of wooden bay-windowed mansions sits right beside the UNESCO volcanic geopark.",
    },
    insiderTip: {
      tr: "Kula'nın meşhur güveci ve taze kavrulmuş Kula leblebisini tarihi çarşıda mutlaka dene!",
      en: "Try slow-cooked Kula clay-pot stew (güveç) and warm roasted chickpeas in the old bazaar.",
    },
    tags: { tr: ["Tarihi Evler", "Osmanlı", "Kültür"], en: ["Historic Houses", "Ottoman", "Culture"] },
    mustSee: true,
  },
  {
    id: "manisa-kursunlu-kaplicalari",
    cityId: "manisa",
    wikiQuery: "Kursunlu Thermal Springs Salihli",
    name: { tr: "Kurşunlu Kaplıcaları ve Sart Şelalesi (Salihli)", en: "Kurşunlu Thermal Valley (Salihli)" },
    category: "nature",
    neighborhood: "Salihli",
    lat: 38.4314,
    lng: 28.1186,
    rating: 4.6,
    reviewCount: 3400,
    priceLevel: "budget",
    entryFee: { tr: "Tesis ücretli / Vadi ücretsiz", en: "Spa paid / Valley free" },
    hours: "08:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Sardes Antik Kenti'ne 10 dakika mesafede yemyeşil kanyon içinde antik dönemden beri kullanılan şifalı sıcak sular.",
      en: "Lush green thermal valley 10 minutes from ancient Sardis, celebrated for healing hot springs since Lydian times.",
    },
    description: {
      tr: "Bozdağ eteklerindeki Kurşunlu Vadisi, buharı tüten doğal şelalesi, yürüyüş parkuru ve şifalı termal hamamlarıyla Sardes gezisini tamamlamak için harika bir dinlenme noktasıdır.",
      en: "Set in a forested canyon beneath Mount Bozdağ, Kurşunlu pairs steaming thermal springs with shaded picnic trails.",
    },
    insiderTip: {
      tr: "Sardes dönüşünde Salihli merkezde meşhur odun köftesi yemeden geçme!",
      en: "Stop in downtown Salihli afterward for famous wood-fired Salihli odun köfte.",
    },
    tags: { tr: ["Termal", "Vadi", "Doğa"], en: ["Thermal", "Valley", "Nature"] },
  },
  {
    id: "manisa-bintepeler",
    cityId: "manisa",
    wikiQuery: "Bin Tepe Lydian Tumuli",
    name: { tr: "Bintepeler Lidya Kral Mezarları (Anadolu'nun Piramitleri)", en: "Bin Tepe Lydian Royal Tumuli" },
    category: "historical",
    neighborhood: "Salihli / Gölmarmara",
    lat: 38.5736,
    lng: 28.0467,
    rating: 4.7,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Parayı icat eden Lidya krallarının (Kral Alyattes dahil) 100'den fazla devasa anıt mezarıyla dünyanın en büyük tümülüs alanı.",
      en: "World's largest ancient tumulus cemetery, holding over 100 monumental Lydian royal burial mounds including King Alyattes.",
    },
    description: {
      tr: "UNESCO Geçici Listesi'ndeki Bintepeler, 69 metre yüksekliğindeki Kral Alyattes Tümülüsü ile Mısır piramitleriyle kıyaslanan Anadolu'nun en görkemli Demir Çağı kraliyet nekropolüdür.",
      en: "Nicknamed the 'Pyramids of Anatolia,' Bin Tepe's giant 69m mound of King Alyattes dominates the horizon near Marmara Lake.",
    },
    insiderTip: {
      tr: "Sardes Antik Kenti'ne sadece 15 dakika sürüş mesafesindedir; gün batımında tepelerin silueti muhteşemdir.",
      en: "Just 15 minutes from Sardis—visit near sunset when the giant earthen mounds cast dramatic silhouettes.",
    },
    tags: { tr: ["Lidya", "UNESCO", "Tümülüs"], en: ["Lydian", "UNESCO", "Tumuli"] },
  },

  // MALATYA (+6)
  {
    id: "malatya-darende-gunpinar",
    cityId: "malatya",
    wikiQuery: "Gunpinar Waterfall Darende Malatya",
    name: { tr: "Günpınar Şelalesi Tabiat Parkı (Darende)", en: "Günpınar Waterfall Nature Park (Darende)" },
    category: "nature",
    neighborhood: "Darende",
    lat: 38.5458,
    lng: 37.4281,
    rating: 4.8,
    reviewCount: 7200,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "40 metreden üç kademede dökülen serin dağ şelalesi, ahşap kanyon yürüyüş yolu ve gölgeli çay bahçeleri.",
      en: "Dramatic 40-meter three-tiered mountain waterfall with a cool canyon boardwalk and riverside tea gardens.",
    },
    description: {
      tr: "Darende'nin en sevilen doğa harikası Günpınar Şelalesi, kaynak suyunun kanyon içinden süzülüp 40 metreden döküldüğü serin atmosferiyle yaz sıcağında nefes kesen bir kaçış sunar.",
      en: "Cascading 40 meters down three limestone tiers, Günpınar is Darende's coolest summer sanctuary.",
    },
    insiderTip: {
      tr: "Şelalenin hemen üstündeki 1.5 km'lik kanyon yürüyüş patikasından suyun doğduğu kaynağa kadar yürü!",
      en: "Follow the 1.5km canyon path above the falls all the way to the natural mountain spring.",
    },
    tags: { tr: ["Şelale", "Doğa", "Kanyon"], en: ["Waterfall", "Nature", "Canyon"] },
    mustSee: true,
  },
  {
    id: "malatya-somuncu-baba",
    cityId: "malatya",
    wikiQuery: "Somuncu Baba Complex Darende",
    name: { tr: "Somuncu Baba Külliyesi ve Tohma Kanyonu", en: "Somuncu Baba Shrine & Tohma Canyon" },
    category: "historical",
    neighborhood: "Darende",
    lat: 38.5564,
    lng: 37.4981,
    rating: 4.9,
    reviewCount: 9500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:00 - 22:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Tohma Kanyonu'nun sarp kayaları arasında kutsal balık havuzları, taş köprüler ve 14. yüzyıl manevi külliyesi.",
      en: "14th-century spiritual complex nestled inside sheer Tohma Canyon cliffs with sacred fish pools and stone bridges.",
    },
    description: {
      tr: "Anadolu'nun büyük mutasavvıfı Somuncu Baba'nın (Şeyh Hamid-i Veli) türbesi, hemen yanından akan berrak Tohma Çayı, kanyon yürüyüş yolu ve asma köprüsüyle huzur dolu bir ortam sunar.",
      en: "Set where Tohma Canyon opens into lush gardens, this peaceful shrine combines sacred carp pools with dramatic cliffside walks.",
    },
    insiderTip: {
      tr: "Külliye içindeki tarihi fırından dağıtılan taze Somuncu Baba ekmeğinden alıp Tohma Kanyonu'nda yürü!",
      en: "Pick up warm traditional bread from the historic bakery and stroll along the dramatic Tohma Canyon boardwalk.",
    },
    tags: { tr: ["Kanyon", "Tarih", "Huzur"], en: ["Canyon", "History", "Peaceful"] },
    mustSee: true,
  },
  {
    id: "malatya-battalgazi-ulu-camii",
    cityId: "malatya",
    wikiQuery: "Great Mosque of Malatya Battalgazi",
    name: { tr: "Battalgazi (Eski Malatya) Ulu Camii ve Silahtar Kervansarayı", en: "Battalgazi Seljuk Great Mosque & Caravanserai" },
    category: "historical",
    neighborhood: "Battalgazi",
    lat: 38.4239,
    lng: 38.3669,
    rating: 4.8,
    reviewCount: 4400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "1224 yapımı Anadolu'nun tek Büyük Selçuklu planlı tuğla camisi ve hemen yanındaki 1637 tarihli görkemli kervansaray.",
      en: "1224 Seljuk brick-and-turquoise-tile mosque beside the monumental 1637 Silahtar Mustafa Paşa Caravanserai.",
    },
    description: {
      tr: "Eski Malatya'nın kalbindeki 1224 tarihli Ulu Camii, turkuaz çini mozaikli eyvanı ve hemen yürüyüş mesafesindeki Silahtar Mustafa Paşa Kervansarayı ile 800 yıllık Selçuklu-Osmanlı tarihini yaşatır.",
      en: "Anatolia's finest example of Great Seljuk brick-and-tile architecture, paired with an immense 17th-century Ottoman caravanserai.",
    },
    insiderTip: {
      tr: "UNESCO mirası Arslantepe Höyüğü'ne sadece 10 dakika mesafededir; ikisini aynı yarım günde gez.",
      en: "Only 10 minutes from UNESCO Arslantepe—combine both for an unforgettable ancient-to-Seljuk half-day.",
    },
    tags: { tr: ["Selçuklu", "Kervansaray", "Tarih"], en: ["Seljuk", "Caravanserai", "History"] },
  },
  {
    id: "malatya-sire-pazari",
    cityId: "malatya",
    wikiQuery: "Malatya Apricot Market",
    name: { tr: "Şire Pazarı (Dünya Kayısı Başkenti Çarşısı)", en: "Şire Pazarı (World Apricot Capital Market)" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 38.3522,
    lng: 38.3164,
    rating: 4.7,
    reviewCount: 5600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "Dünya kuru kayısı üretiminin %80'inin kalbi; gün kurusu, çikolatalı kayısı, kayısı çekirdeği ve pestil şöleni.",
      en: "Vibrant local market at the heart of the world's apricot capital—sample sun-dried apricots, pestil, and roasted kernels.",
    },
    description: {
      tr: "Malatya'nın dünyaca ünlü coğrafi işaretli kayısılarının en taze ve doğrudan üreticiden satıldığı Şire Pazarı, güler yüzlü esnafı ve tadım tezgahlarıyla alışverişin en keyifli adresidir.",
      en: "Producing 80% of the world's dried apricots, Malatya's bustling Şire Market lets you taste sun-dried 'gün kurusu' straight from farmers.",
    },
    insiderTip: {
      tr: "Sarı kükürtlü yerine koyu kahverengi doğal 'gün kurusu' kayısıyı ve cevizli kayısı dönerini mutlaka dene!",
      en: "Ask for dark-brown natural sun-dried 'gün kurusu' apricots—much sweeter and completely unsulfured.",
    },
    tags: { tr: ["Kayısı", "Çarşı", "Gastronomi"], en: ["Apricots", "Market", "Food"] },
  },
  {
    id: "malatya-kernek-selalesi",
    cityId: "malatya",
    wikiQuery: "Kernek Waterfall Malatya",
    name: { tr: "Kernek Şelalesi ve Sanat Sokağı", en: "Kernek Park Waterfall & Art Street" },
    category: "culture",
    neighborhood: "Kernek, Battalgazi",
    lat: 38.3422,
    lng: 38.3208,
    rating: 4.5,
    reviewCount: 4800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Şehir merkezinde serin şelale havuzu, çınar ağaçları altında kahve keyfi ve hemen yanındaki kültür-sanat sokağı.",
      en: "Shaded downtown waterfall square and lively pedestrian Art Street lined with cafes and local galleries.",
    },
    description: {
      tr: "Malatya'nın en eski mesire yerlerinden Kernek, merdivenli şelalesi, akşam ışıkları ve hemen bitişiğindeki tarihi Sanat Sokağı ile şehrin en canlı sosyal buluşma noktasıdır.",
      en: "A beloved local gathering spot combining tiered cascades, evening lighting, and Malatya's creative Art Street.",
    },
    insiderTip: {
      tr: "Akşam yemeğinde yakınlardaki geleneksel esnaf lokantalarında Malatya kağıt kebabı veya analı kızlı dene.",
      en: "Try local Malatya kağıt kebabı (parchment-baked lamb) at a traditional restaurant near the square.",
    },
    tags: { tr: ["Şehir Hayatı", "Şelale", "Kafe"], en: ["City Life", "Waterfall", "Cafes"] },
  },
  {
    id: "malatya-kudret-havuzu",
    cityId: "malatya",
    wikiQuery: "Kudret Pool Darende Malatya",
    name: { tr: "Kudret Havuzu (Tohma Kanyonu Doğal Kaynak Havuzu)", en: "Kudret Natural Canyon Spring Pool" },
    category: "nature",
    neighborhood: "Darende",
    lat: 38.5597,
    lng: 37.4936,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Tohma Kanyonu'nun kayaları arasından fışkıran 22°C sabit sıcaklıktaki berrak doğal yüzme havuzu.",
      en: "Crystal-clear natural spring pool tucked inside Tohma Canyon, staying a refreshing 22°C year-round.",
    },
    description: {
      tr: "Somuncu Baba Külliyesi'nin hemen yukarısındaki kanyon duvarları arasında yer alan Kudret Havuzu, dört mevsim 22 derece akan doğal kaynak suyuyla eşsiz bir kanyon deneyimi sunar.",
      en: "Steps up Tohma Canyon from Somuncu Baba, this rock-walled natural pool is fed by continuous 22°C mineral spring water.",
    },
    insiderTip: {
      tr: "Yazın Darende'ye gidiyorsan yanına mayo al; sarp kanyon kayalarının dibinde yüzmek harika bir deneyimdir.",
      en: "Pack swimwear in summer—swimming beneath soaring canyon cliffs in crystal spring water is unforgettable.",
    },
    tags: { tr: ["Doğal Havuz", "Kanyon", "Yüzme"], en: ["Natural Pool", "Canyon", "Swimming"] },
  },

  // KAHRAMANMARAŞ (+6)
  {
    id: "kahramanmaras-kapali-carsi",
    cityId: "kahramanmaras",
    wikiQuery: "Historic Bazaar Kahramanmaras",
    name: { tr: "Tarihi Kapalı Çarşı, Bakırcılar ve Taşhan", en: "Historic Covered Bazaar, Coppersmiths & Taşhan" },
    category: "culture",
    neighborhood: "Dulkadiroğlu, Merkez",
    lat: 37.5844,
    lng: 36.9275,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "500 yıllık Dulkadiroğulları çarşısı; çekiç sesleriyle çınlayan Bakırcılar Çarşısı, yemeni ustaları ve kırmızı biber tezgahları.",
      en: "500-year-old covered bazaar ringing with coppersmith hammers, leather yemeni shoemakers, and fragrant Maraş pepper stalls.",
    },
    description: {
      tr: "Anadolu'nun en otantik yaşayan çarşılarından biri olan Kahramanmaraş Kapalı Çarşısı, el dövmesi bakır cezveler, ahşap oymacılar, Maraş tarhanası ve dondurma ustalarıyla zamanı durdurur.",
      en: "One of Anatolia's most authentic living bazaars, packed with hand-hammered copperware, woodcarvers, and traditional spice merchants.",
    },
    insiderTip: {
      tr: "Çarşı çıkışında gerçek keçi sütlü dövme Maraş dondurmasını bıçakla keserek yiyip yanına Maraş tarhanası al!",
      en: "Eat authentic goat-milk Maraş ice cream with a knife and fork right outside the bazaar.",
    },
    tags: { tr: ["Tarihi Çarşı", "Bakırcılar", "Dondurma"], en: ["Bazaar", "Coppersmiths", "Ice Cream"] },
    mustSee: true,
  },
  {
    id: "kahramanmaras-ulu-camii",
    cityId: "kahramanmaras",
    wikiQuery: "Great Mosque of Kahramanmaras",
    name: { tr: "Kahramanmaraş Ulu Camii ve Taş Medrese", en: "Kahramanmaraş Great Mosque (1442)" },
    category: "historical",
    neighborhood: "Dulkadiroğlu",
    lat: 37.5853,
    lng: 36.9261,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1442 yapımı Dulkadiroğulları başyapıtı; ahşap tavanı, taş minaresi ve hemen yanındaki tarihi Taş Medrese.",
      en: "1442 Dulkadirid dynasty masterpiece featuring carved timber ceilings, a distinctive stone minaret, and historic Taş Medrese.",
    },
    description: {
      tr: "Dulkadiroğlu Süleyman Bey tarafından 1442'de yaptırılan Ulu Camii, Selçuklu ve Memlük etkilerini harmanlayan taş işçiliğiyle Kapalı Çarşı'nın hemen kalbinde yer alır.",
      en: "Blending Seljuk and Mamluk stonecraft, this 15th-century mosque stands right beside the Covered Bazaar.",
    },
    insiderTip: {
      tr: "Kapalı Çarşı ve Maraş Kalesi ile üçlü yürüyüş rotasının tam merkezindedir.",
      en: "Right in the middle of the Covered Bazaar and Citadel walking loop.",
    },
    tags: { tr: ["Dulkadiroğlu", "Cami", "Tarih"], en: ["Medieval", "Mosque", "History"] },
  },
  {
    id: "kahramanmaras-yesilgoz",
    cityId: "kahramanmaras",
    wikiQuery: "Yesilgoz Tekir Kahramanmaras",
    name: { tr: "Yeşilgöz Obruğu ve Tekir Vadisi", en: "Yeşilgöz Emerald Karst Spring (Tekir)" },
    category: "nature",
    neighborhood: "Tekir, Onikişubat",
    lat: 37.8936,
    lng: 36.6153,
    rating: 4.8,
    reviewCount: 5300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Dağların dibinden fışkıran zümrüt yeşili derin karstik kaynak gölü; yazın buz gibi serinliği ve alabalık restoranları.",
      en: "Deep emerald-green karst spring lagoon surging from the mountains—famous for icy summer breezes and fresh trout.",
    },
    description: {
      tr: "Kahramanmaraş–Göksun yolu üzerindeki Yeşilgöz, güneş vurduğunda cam gibi parlayan zümrüt rengi suyu ve çevresindeki çınar ağaçlarıyla bölgenin en fotojenik doğa harikasıdır.",
      en: "A crystal-clear emerald karst pool tucked beneath plane trees along the scenic Tekir mountain pass.",
    },
    insiderTip: {
      tr: "Suyun dibindeki mağaradan çıkan zümrüt rengi en iyi öğle güneşinde görünür; yanında taze kiremitte alabalık ye!",
      en: "Visit around midday when sunlight illuminates the deep underwater cave in glowing emerald green.",
    },
    tags: { tr: ["Zümrüt Göl", "Doğa", "Alabalık"], en: ["Emerald Spring", "Nature", "Trout"] },
    mustSee: true,
  },
  {
    id: "kahramanmaras-yedikuyular",
    cityId: "kahramanmaras",
    wikiQuery: "Yedikuyular Ski Center Kahramanmaras",
    name: { tr: "Yedikuyular Kayak Merkezi ve Yaylası", en: "Yedikuyular Mountain & Ski Resort" },
    category: "nature",
    neighborhood: "Dulkadiroğlu",
    lat: 37.6467,
    lng: 37.0419,
    rating: 4.6,
    reviewCount: 4800,
    priceLevel: "moderate",
    entryFee: { tr: "Teleferik / skipass ücretli", en: "Lift / ski pass paid" },
    hours: "09:00 - 17:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Şehir merkezine sadece 20 dakika mesafede 2300 metre rakımlı kar pistleri, telesiyej ve yazın serin yayla keyfi.",
      en: "2,300m mountain resort just 20 minutes from downtown—offering winter skiing and cool summer alpine views.",
    },
    description: {
      tr: "Akdeniz bölgesinin en ulaşılabilir kış sporları merkezlerinden Yedikuyular, modern telesiyeji, bungalovları ve panoramik dağ manzarasıyla dört mevsim ziyaretçi çeker.",
      en: "One of southern Turkey's easiest-to-reach ski and highland escapes, just a 20-minute drive above the city.",
    },
    insiderTip: {
      tr: "Kışın hafta sonu kalabalık olur; sabah 09:30'da çıkıp tertemiz pistlerin tadını çıkar.",
      en: "Arrive by 9:30 AM on winter weekends to beat the crowds on the slopes.",
    },
    tags: { tr: ["Kayak", "Yayla", "Dağ"], en: ["Skiing", "Highland", "Mountain"] },
  },
  {
    id: "kahramanmaras-eshab-i-kehf",
    cityId: "kahramanmaras",
    wikiQuery: "Eshab-i Kehf Afsin Kahramanmaras",
    name: { tr: "Afşin Eshab-ı Kehf Külliyesi (UNESCO Geçici)", en: "Afşin Seven Sleepers Complex (UNESCO Tentative)" },
    category: "historical",
    neighborhood: "Afşin",
    lat: 38.2486,
    lng: 36.8542,
    rating: 4.8,
    reviewCount: 4600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Yedi Uyurlar efsanesinin Anadolu'daki en görkemli durağı; Roma mağarası, Selçuklu ribatı, camisi ve kervansarayı.",
      en: "Monumental UNESCO-tentative pilgrimage site uniting the Cave of the Seven Sleepers with a 13th-century Seljuk ribat and caravanserai.",
    },
    description: {
      tr: "Hristiyan ve İslam dünyasının ortak kutsal mekanlarından Eshab-ı Kehf, kayalara oyulmuş mağarası ve 1215–1232 yıllarında Selçukluların inşa ettiği görkemli taş külliyesiyle büyüleyicidir.",
      en: "Revered in both Christian and Islamic traditions, this hillside complex pairs the ancient cave with an extraordinarily preserved Seljuk ribat.",
    },
    insiderTip: {
      tr: "Taş avludan ovaya bakan manzara eşsizdir; Selçuklu taş oymacılığını yakından incele.",
      en: "Admire the intricate Seljuk stone carvings around the courtyard and sweeping valley views.",
    },
    tags: { tr: ["UNESCO", "Selçuklu", "İnanç Turizmi"], en: ["UNESCO", "Seljuk", "Heritage"] },
  },
  {
    id: "kahramanmaras-dondurma-muzesi",
    cityId: "kahramanmaras",
    wikiQuery: "Kahramanmaras Ice Cream",
    name: { tr: "Dondurma Müzesi ve Tarihi Konaklar Sokağı", en: "Maraş Ice Cream Museum & Historic Mansions" },
    category: "museum",
    neighborhood: "Onikişubat",
    lat: 37.5872,
    lng: 36.9242,
    rating: 4.6,
    reviewCount: 2700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "Dünyaca ünlü dövme Maraş dondurmasının salep ve keçi sütünden doğuş hikayesini anlatan eğlenceli butik müze.",
      en: "Quirky boutique museum telling the story of world-famous stretchy Maraş ice cream, wild orchid salep, and mountain snow.",
    },
    description: {
      tr: "Ahır Dağı'nın yabani orkide (salep) kökleri ve keçi sütüyle yapılan Maraş dondurmasının 300 yıllık öyküsünü geleneksel ahşap fıçılarla sergileyen keyifli bir duraktır.",
      en: "Discover how wild mountain orchid salep and goat milk created Turkey's most famous ice cream tradition.",
    },
    insiderTip: {
      tr: "Müze gezisinden sonra hemen yakınlardaki tarihi dondurmacılarda sade keçi sütlü kesme dondurma tat!",
      en: "Reward yourself right afterward with plain goat-milk cut ice cream at a classic Maraş parlor.",
    },
    tags: { tr: ["Dondurma", "Müze", "Gastronomi"], en: ["Ice Cream", "Museum", "Food"] },
  },

  // KOCAELİ (+6)
  {
    id: "kocaeli-gayret-gemi-muzesi",
    cityId: "kocaeli",
    wikiQuery: "TCG Gayret Museum Ship Izmit",
    name: { tr: "TCG Gayret Savaş Gemisi ve Hızırreis Denizaltı Müzesi", en: "TCG Gayret Destroyer & Submarine Museum" },
    category: "museum",
    neighborhood: "İzmit Sahil",
    lat: 40.7611,
    lng: 29.9183,
    rating: 4.8,
    reviewCount: 6100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Gerçek bir muhrip savaş gemisinin ve denizaltının içine girip kaptan köşkü ile torpido odasını gezebileceğin eşsiz müze.",
      en: "Step aboard a real decommissioned naval destroyer and submarine—explore the bridge, engine room, and torpedo bay.",
    },
    description: {
      tr: "İzmit sahilinde demirli TCG Gayret muhribi ve TCG Hızırreis denizaltısı, Türkiye'nin en etkileyici denizcilik müzelerinden biri olup hem yetişkinler hem çocuklar için unutulmazdır.",
      en: "Moored along İzmit's waterfront promenade, this twin warship and submarine museum lets you walk through authentic naval quarters.",
    },
    insiderTip: {
      tr: "SEKA Park'ın hemen yanındadır; denizaltı turundan sonra sahil boyunca yürüyüp İzmit pişmaniyesi al!",
      en: "Right beside SEKA Park—stroll the waterfront afterward and pick up fresh İzmit pişmaniye (spun cotton candy).",
    },
    tags: { tr: ["Denizaltı", "Savaş Gemisi", "Müze"], en: ["Submarine", "Warship", "Museum"] },
    mustSee: true,
  },
  {
    id: "kocaeli-ballikayalar",
    cityId: "kocaeli",
    wikiQuery: "Ballikayalar Canyon Gebze Kocaeli",
    name: { tr: "Ballıkayalar Kanyonu Tabiat Parkı", en: "Ballıkayalar Canyon Nature Park" },
    category: "nature",
    neighborhood: "Tavşanlı, Gebze",
    lat: 40.8247,
    lng: 29.5142,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "İstanbul'a sadece 45 dakika mesafede kaya tırmanışı, şelale göletleri ve 1.5 km'lik kanyon yürüyüş parkuru.",
      en: "Dramatic limestone climbing canyon with waterfalls and hiking trails just 45 minutes from Istanbul.",
    },
    description: {
      tr: "Türkiye'de sportif kaya tırmanışının doğduğu yer sayılan Ballıkayalar, dik kireçtaşı duvarları, küçük şelaleleri ve kanyon içi dere geçişleriyle hafta sonu doğa kaçamağının favorisidir.",
      en: "The birthplace of Turkish rock climbing, Ballıkayalar offers sheer limestone walls, stream crossings, and lush forest trails.",
    },
    insiderTip: {
      tr: "Kanyonun içine ineceksen kaymaz tabanlı yürüyüş ayakkabısı giy; bahar aylarında şelaleler en gür halindedir.",
      en: "Wear grippy hiking shoes for the rocky canyon floor—springtime brings the strongest waterfalls.",
    },
    tags: { tr: ["Kanyon", "Tırmanış", "Doğa Yürüyüşü"], en: ["Canyon", "Climbing", "Hiking"] },
    mustSee: true,
  },
  {
    id: "kocaeli-izmit-saat-kulesi",
    cityId: "kocaeli",
    wikiQuery: "Izmit Clock Tower",
    name: { tr: "İzmit Saat Kulesi ve Kasr-ı Hümayun (Av Köşkü)", en: "İzmit Clock Tower & Imperial Pavilion" },
    category: "historical",
    neighborhood: "Kemalpaşa, İzmit",
    lat: 40.7636,
    lng: 29.9219,
    rating: 4.7,
    reviewCount: 5400,
    priceLevel: "budget",
    entryFee: { tr: "Kule ücretsiz / Köşk MüzeKart", en: "Tower free / Pavilion MuseumPass" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1902 yapımı neoklasik İzmit Saat Kulesi ve Sultan Abdülaziz'in İstanbul dışındaki tek saray köşkü Kasr-ı Hümayun.",
      en: "1902 neoclassical Clock Tower beside Sultan Abdülaziz's ornate 19th-century Imperial Hunting Pavilion.",
    },
    description: {
      tr: "İzmit Körfezi'ne bakan terasta yan yana duran Saat Kulesi ve Kasr-ı Hümayun (Av Köşkü), Avrupa barok-neoklasik süslemeli tavanları ve Atatürk'ün 1923 basın toplantısını yaptığı salonla tarihe tanıklık eder.",
      en: "Overlooking the Gulf of İzmit, this elegant 1860s imperial pavilion hosted Atatürk's landmark 1923 press conference.",
    },
    insiderTip: {
      tr: "Köşkün bahçesinden İzmit Körfezi manzarasını izleyip hemen aşağısındaki tarihi Fevziye Camii'ne in.",
      en: "Enjoy the Gulf of İzmit panorama from the pavilion gardens before heading down to the waterfront.",
    },
    tags: { tr: ["Osmanlı", "Saat Kulesi", "Saray"], en: ["Ottoman", "Clock Tower", "Palace"] },
  },
  {
    id: "kocaeli-eskihisar-kalesi",
    cityId: "kocaeli",
    wikiQuery: "Eskihisar Castle Gebze",
    name: { tr: "Eskihisar Kalesi ve Osman Hamdi Bey Müzesi", en: "Eskihisar Castle & Osman Hamdi Bey Museum" },
    category: "historical",
    neighborhood: "Eskihisar, Gebze",
    lat: 40.7717,
    lng: 29.4317,
    rating: 4.7,
    reviewCount: 5900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Osmangazi Köprüsü manzaralı Bizans kalesi ve 'Kaplumbağa Terbiyecisi' ressamı Osman Hamdi Bey'in sahil köşkü.",
      en: "Byzantine coastal fortress overlooking Osmangazi Bridge alongside the waterside studio-home of painter Osman Hamdi Bey.",
    },
    description: {
      tr: "Marmara Denizi'ne hakim Eskihisar Kalesi ve hemen sahilindeki Osman Hamdi Bey Evi Müzesi, ünlü Türk ressam ve arkeoloğun 26 yıl yazlarını geçirip başyapıtlarını çizdiği atmosferi korur.",
      en: "Explore the medieval coastal castle and the serene 1884 timber mansion where Ottoman master painter Osman Hamdi Bey created his iconic works.",
    },
    insiderTip: {
      tr: "Osman Hamdi Bey'in köşk bahçesinde denize karşı oturup Osmangazi Köprüsü'nü fotoğrafla.",
      en: "Relax in the waterside museum gardens with crisp views of the Osmangazi Suspension Bridge.",
    },
    tags: { tr: ["Kale", "Sanat Müzesi", "Deniz"], en: ["Castle", "Art Museum", "Sea"] },
  },
  {
    id: "kocaeli-pembe-kayalar",
    cityId: "kocaeli",
    wikiQuery: "Pembe Kayalar Kefken Kocaeli",
    name: { tr: "Kefken Pembe Kayalar (Karadeniz Antik Taş Ocağı)", en: "Kefken Pink Rocks (Black Sea Coast)" },
    category: "nature",
    neighborhood: "Kefken, Kandıra",
    lat: 41.1969,
    lng: 30.2647,
    rating: 4.7,
    reviewCount: 4700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Suyun içinde yumuşak olup çıkınca sertleşen pembe kayalıklar; Osmanlı'da Sultanahmet Camii'ne buradan taş taşınmış.",
      en: "Surreal pink coastal rock terraces along the Black Sea—quarried in Ottoman times to build Istanbul's Blue Mosque.",
    },
    description: {
      tr: "Kandıra kıyısındaki Pembe Kayalar, gün batımında gül pembesine dönen geometrik kaya basamakları ve berrak Karadeniz sularıyla İstanbul'a yakın en fotojenik sahil noktalarındandır.",
      en: "Famous for their rosy geological hue and stepped ancient quarry blocks, these Black Sea cliffs glow pink at sunset.",
    },
    insiderTip: {
      tr: "Gün batımına 1 saat kala git; Kerpe Kartal Kayaları ile sadece 15 dakika mesafede, ikisini birleştir!",
      en: "Arrive an hour before sunset and pair it with nearby Kerpe Kartal Rocks 15 minutes away.",
    },
    tags: { tr: ["Karadeniz", "Gün Batımı", "Fotoğraf"], en: ["Black Sea", "Sunset", "Photography"] },
  },
  {
    id: "kocaeli-yeni-cuma-fethiye",
    cityId: "kocaeli",
    wikiQuery: "Pertev Mehmet Pasa Mosque Izmit",
    name: { tr: "Pertev Mehmet Paşa Camii (Yeni Cuma - Mimar Sinan)", en: "Pertev Mehmet Paşa Mosque (Mimar Sinan)" },
    category: "historical",
    neighborhood: "İzmit Merkez",
    lat: 40.7644,
    lng: 29.9308,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 30,
    shortDesc: {
      tr: "Mimar Sinan'ın 1579'da tamamladığı zarif tek kubbeli külliye; İzmit'in kalbinde 450 yıllık huzurlu çınar avlusu.",
      en: "Graceful 1579 single-dome mosque complex designed by Mimar Sinan with a peaceful plane-tree courtyard in central İzmit.",
    },
    description: {
      tr: "Halk arasında Yeni Cuma Camii olarak bilinen Pertev Mehmet Paşa Külliyesi, Mimar Sinan'ın klasik oranlarını ve zarif taş işçiliğini İzmit merkezde yaşatır.",
      en: "Locally known as Yeni Cuma Mosque, this 16th-century Mimar Sinan work offers a serene architectural oasis in downtown İzmit.",
    },
    insiderTip: {
      tr: "Avludaki tarihi şadırvanın yanında kısa bir mola verip yürüyüş yolu (Yürüyüş Yolu) boyunca kafe turu yap.",
      en: "Pause by the historic courtyard fountain before strolling İzmit's tree-lined Yürüyüş Yolu promenade.",
    },
    tags: { tr: ["Mimar Sinan", "Osmanlı", "Cami"], en: ["Mimar Sinan", "Ottoman", "Mosque"] },
  },

  // SAKARYA (+6)
  {
    id: "sakarya-acarlar-longozu",
    cityId: "sakarya",
    wikiQuery: "Acarlar Floodplain Forest Sakarya",
    name: { tr: "Acarlar Longozu (Türkiye'nin En Büyük Subasar Ormanı)", en: "Acarlar Floodplain Forest (Water Lily Sanctuary)" },
    category: "nature",
    neighborhood: "Karasu / Kaynarca",
    lat: 41.1233,
    lng: 30.5256,
    rating: 4.7,
    reviewCount: 7800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:30 - 19:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Türkiye'nin tek parça en büyük su basar ormanı; nilüfer çiçekleri arasında 750 metrelik ahşap yürüyüş köprüsü ve deniz bisikleti.",
      en: "Turkey's largest single-piece flooded forest featuring a 750m wooden boardwalk over blooming water lilies and rare birds.",
    },
    description: {
      tr: "200'den fazla kuş türü ve su menekşelerine ev sahipliği yapan Acarlar Longozu, suyun içinden yükselen dişbudak ağaçları ve nilüfer kaplı kanallarıyla masalsı bir ekosistemdir.",
      en: "Home to over 200 bird species and floating water lilies, Acarlar's boardwalk winds right over the submerged ash forest.",
    },
    insiderTip: {
      tr: "Mayıs–Temmuz aylarında beyaz ve sarı nilüferler açtığında git; sabah saatleri kuş sesleri için en iyisidir.",
      en: "Visit May through July when white and yellow water lilies carpet the water.",
    },
    tags: { tr: ["Longoz", "Nilüfer", "Doğa"], en: ["Flooded Forest", "Water Lilies", "Nature"] },
    mustSee: true,
  },
  {
    id: "sakarya-poyrazlar-golu",
    cityId: "sakarya",
    wikiQuery: "Poyrazlar Lake Sakarya",
    name: { tr: "Poyrazlar Gölü Tabiat Parkı", en: "Poyrazlar Lake Nature Park" },
    category: "nature",
    neighborhood: "Adapazarı",
    lat: 40.8406,
    lng: 30.4647,
    rating: 4.6,
    reviewCount: 8100,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "07:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Adapazarı'na 10 dakika mesafede meşe ormanlarıyla çevrili sakin göl, bisiklet yolu ve göl kenarı piknik alanları.",
      en: "Tranquil oak-forested lake 10 minutes from Adapazarı with cycling paths, pedal boats, and lakeside picnic spots.",
    },
    description: {
      tr: "Sakarya Nehri'nin oluşturduğu alüvyal set gölü Poyrazlar, 1. derece doğal sit alanı olup hem sabah koşuları hem de ailece doğa kahvaltıları için Sakarya'nın en popüler parkıdır.",
      en: "A protected forested lake offering easy lakeside cycling, birdwatching, and relaxed weekend picnics.",
    },
    insiderTip: {
      tr: "Hafta içi sabahları göl tamamen ayna gibi durgun olur; girişte bisiklet kiralayıp gölü turlayabilirsin.",
      en: "Rent a bike at the gate on weekday mornings when the lake surface turns into a calm mirror.",
    },
    tags: { tr: ["Göl", "Bisiklet", "Piknik"], en: ["Lake", "Cycling", "Picnic"] },
  },
  {
    id: "sakarya-maden-deresi",
    cityId: "sakarya",
    wikiQuery: "Maden Deresi Kocaali Sakarya",
    name: { tr: "Maden Deresi Şelalesi ve Tarihi Maden Tünelleri", en: "Maden Deresi Waterfall & Historic Mine Tunnels" },
    category: "nature",
    neighborhood: "Kocaali / Karasu",
    lat: 41.0317,
    lng: 30.7856,
    rating: 4.7,
    reviewCount: 4900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Osmanlı döneminde Fransızların açtığı kayaya oyulmuş maden tünelleri, gür şelale ve yemyeşil kanyon yürüyüşü.",
      en: "Lush forest canyon combining cascading waterfalls with atmospheric 19th-century rock-cut mining tunnels.",
    },
    description: {
      tr: "Karasu–Kocaali arasındaki Maden Deresi, kayın ve kestane ormanları içindeki serin şelalesi, ahşap köprüleri ve tarih kokan eski maden galerileriyle doğa yürüyüşçülerinin gözdesidir.",
      en: "Once a 19th-century Ottoman-era mining valley, Maden Deresi now delights hikers with mossy tunnels, waterfalls, and cool canyon streams.",
    },
    insiderTip: {
      tr: "Acarlar Longozu ile aynı gün gezebilirsin; derenin kenarındaki tesislerde kiremitte alabalık harikadır.",
      en: "Easy to pair with Acarlar Floodplain Forest—stop for clay-baked trout right by the rushing stream.",
    },
    tags: { tr: ["Şelale", "Tünel", "Kanyon"], en: ["Waterfall", "Tunnels", "Canyon"] },
    mustSee: true,
  },
  {
    id: "sakarya-serdivan-parasut",
    cityId: "sakarya",
    wikiQuery: "Serdivan Paragliding Hill Sakarya",
    name: { tr: "Serdivan Kırantepe (Yamaç Paraşütü ve Sapanca Seyri)", en: "Serdivan Kırantepe Paragliding & Viewpoint" },
    category: "nature",
    neighborhood: "Serdivan",
    lat: 40.7519,
    lng: 30.3358,
    rating: 4.7,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Sapanca Gölü ve Sakarya Ovası'nı kuş bakışı gören yamaç paraşütü tepesi ve gün batımı seyir noktası.",
      en: "Breezy hilltop launch site for tandem paragliding with panoramic sunset views over Lake Sapanca and the valley.",
    },
    description: {
      tr: "Serdivan sırtlarındaki Kırantepe, rengarenk yamaç paraşütlerinin süzüldüğü gökyüzü ve Sapanca Gölü'ne bakan gün batımı manzarasıyla gençlerin ve fotoğrafçıların favori noktasıdır.",
      en: "Watch colorful paragliders launch over the Sakarya plain or enjoy a golden-hour panorama stretching to Lake Sapanca.",
    },
    insiderTip: {
      tr: "Gün batımında çık; hem şehrin ışıklarını hem de Sapanca Gölü'nün akşam kızıllığını aynı karede yakalarsın.",
      en: "Head up just before sunset for sweeping twilight views over both downtown and Lake Sapanca.",
    },
    tags: { tr: ["Yamaç Paraşütü", "Gün Batımı", "Manzara"], en: ["Paragliding", "Sunset", "Views"] },
  },
  {
    id: "sakarya-deprem-muzesi",
    cityId: "sakarya",
    wikiQuery: "Sakarya Museum Adapazari",
    name: { tr: "Sakarya Müzesi (Atatürk Evi) ve Deprem Kültür Müzesi", en: "Sakarya Atatürk House & Earthquake Museum" },
    category: "museum",
    neighborhood: "Adapazarı",
    lat: 40.7764,
    lng: 30.4028,
    rating: 4.6,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Atatürk'ün 1922'de annesi Zübeyde Hanım ile buluştuğu tarihi konak ve Türkiye'nin ilk Deprem Kültür Müzesi.",
      en: "Historic mansion where Atatürk reunited with his mother in 1922, plus Turkey's first interactive Earthquake Awareness Museum.",
    },
    description: {
      tr: "Adapazarı merkezdeki Sakarya Müzesi, Roma-Bizans buluntuları ile Atatürk'ün hatıralarını barındırırken, yakınındaki Deprem Kültür Müzesi 1999 hafızasını ve deprem bilincini yaşatır.",
      en: "Downtown Adapazarı pairs regional archaeology and Atatürk's 1922 visit with an educational earthquake simulation museum.",
    },
    insiderTip: {
      tr: "Müze çıkışı Adapazarı merkezde meşhur ıslama köfte ve kabak tatlısı yemeyi unutma!",
      en: "Walk downtown afterward for Adapazarı's signature ıslama köfte (spiced broth-dipped bread & meatballs) and pumpkin dessert.",
    },
    tags: { tr: ["Müze", "Tarih", "Gastronomi"], en: ["Museum", "History", "Food"] },
  },
  {
    id: "sakarya-dogancay-selalesi",
    cityId: "sakarya",
    wikiQuery: "Dogancay Waterfall Geyve Sakarya",
    name: { tr: "Doğançay Şelalesi (Geyve Kanyonu)", en: "Doğançay Waterfall (Geyve Forest)" },
    category: "nature",
    neighborhood: "Geyve",
    lat: 40.6131,
    lng: 30.3247,
    rating: 4.7,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "600 metre rakımda sık orman içinde iki katlı doğal şelale ve cam gibi soğuk yüzme göleti.",
      en: "Hidden two-tier forest waterfall at 600m altitude with a crystal-clear natural plunge pool.",
    },
    description: {
      tr: "Sapanca'ya yaklaşık 30 dakika mesafedeki Doğançay Şelalesi, kısa bir orman patikasının sonunda karşına çıkan gür şelalesi ve el değmemiş yeşil doğasıyla doğa tutkunlarının saklı cennetidir.",
      en: "Reached via a short mossy forest trail 30 minutes from Sapanca, Doğançay rewards hikers with a secluded two-tier cascade.",
    },
    insiderTip: {
      tr: "Patika yağış sonrası kaygan olabilir; su geçirmez yürüyüş ayakkabısı ile gel.",
      en: "The forest path can be slick after rain—wear proper trail shoes.",
    },
    tags: { tr: ["Şelale", "Orman", "Trekking"], en: ["Waterfall", "Forest", "Trekking"] },
  },

  // TEKİRDAĞ (+6)
  {
    id: "tekirdag-sarkoy-bag-rotasi",
    cityId: "tekirdag",
    wikiQuery: "Sarkoy Vineyards Tekirdag",
    name: { tr: "Şarköy ve Mürefte Bağ Rotası (Trakya Şarapları)", en: "Şarköy & Mürefte Thrace Wine Route" },
    category: "culture",
    neighborhood: "Şarköy / Mürefte",
    lat: 40.6656,
    lng: 27.2439,
    rating: 4.8,
    reviewCount: 4500,
    priceLevel: "moderate",
    entryFee: { tr: "Tadım ücretli / Gezi ücretsiz", en: "Tastings paid / Drive free" },
    hours: "10:00 - 19:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Marmara Denizi'ne bakan asırlık üzüm bağları, butik şaraphaneler, Şarap Müzesi ve zeytinlikler.",
      en: "Sun-drenched coastal vineyards overlooking the Marmara Sea, boutique wineries, and the historic Mürefte Wine Museum.",
    },
    description: {
      tr: "Antik çağdan beri şarapçılıkla ünlü Mürefte ve Şarköy kıyıları, Trakya Bağ Rotası'nın en keyifli etabını oluşturur; deniz manzaralı bağ evlerinde yerel üzümler tadılabilir.",
      en: "Stretching along the Marmara coast, Mürefte and Şarköy form the heart of the Thrace Wine Route with sea-view vineyards.",
    },
    insiderTip: {
      tr: "Eylül ayında bağ bozumu zamanı git; Uçmakdere'den sahil yolunu izleyerek Mürefte'ye inmek efsane bir sürüş rotasıdır!",
      en: "Drive the coastal road from Uçmakdere down to Mürefte—especially magical during the September grape harvest.",
    },
    tags: { tr: ["Bağ Rotası", "Deniz", "Gastronomi"], en: ["Wine Route", "Coast", "Food"] },
    mustSee: true,
  },
  {
    id: "tekirdag-namik-kemal-evi",
    cityId: "tekirdag",
    wikiQuery: "Namik Kemal House Tekirdag",
    name: { tr: "Namık Kemal Evi Müzesi", en: "Namık Kemal House Museum" },
    category: "museum",
    neighborhood: "Süleymanpaşa, Merkez",
    lat: 40.9781,
    lng: 27.5156,
    rating: 4.7,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "'Vatan Şairi' Namık Kemal'in doğduğu 19. yüzyıl ahşap Tekirdağ konağı; dönemin edebiyat ve kent kültürü müzesi.",
      en: "Restored 19th-century Ottoman timber house honoring 'Poet of the Homeland' Namık Kemal with historic Tekirdağ interiors.",
    },
    description: {
      tr: "Türk edebiyatının özgürlük şairi Namık Kemal'in anısına 1994'te müzeye dönüştürülen 3 katlı geleneksel Tekirdağ evi, nostaljik odaları ve şairin eserleriyle kültürel bir duraktır.",
      en: "This charming three-story wooden house celebrates 19th-century poet Namık Kemal and preserves traditional Thracian domestic life.",
    },
    insiderTip: {
      tr: "Rakoczi Müzesi ve Rüstem Paşa Camii'ne yürüyerek 5 dakikadır; çıkışta meşhur Tekirdağ köftesi ye!",
      en: "Five minutes on foot from Rakoczi Museum—finish your walk with famous Tekirdağ köfte and hayrabolu dessert.",
    },
    tags: { tr: ["Müze", "Edebiyat", "Ücretsiz"], en: ["Museum", "Literature", "Free"] },
  },
  {
    id: "tekirdag-arkeoloji-muzesi",
    cityId: "tekirdag",
    wikiQuery: "Tekirdag Archaeology Museum",
    name: { tr: "Tekirdağ Arkeoloji ve Etnografya Müzesi", en: "Tekirdağ Archaeology & Ethnography Museum" },
    category: "museum",
    neighborhood: "Süleymanpaşa",
    lat: 40.9772,
    lng: 27.5169,
    rating: 4.7,
    reviewCount: 2500,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "1927 yapımı tarihi Vali Konağı'nda Trak krallarının altın mezar hazineleri ve Roma mermer heykelleri.",
      en: "Housed in the 1927 Governor's Mansion, displaying Thracian royal gold treasures and marble sculptures from Perinthos.",
    },
    description: {
      tr: "Marmara Denizi'ne bakan zarif Cumhuriyet dönemi konağındaki müze, antik Trakya uygarlığına ait altın takılar, amforalar ve taş eserler bahçesiyle bölgenin 6500 yıllık tarihini sunar.",
      en: "Overlooking the Sea of Marmara, this elegant museum showcases ancient Thracian gold, amphorae, and a lush sculpture garden.",
    },
    insiderTip: {
      tr: "Müzenin deniz manzaralı açık hava taş eserler bahçesinde mutlaka yürü.",
      en: "Stroll through the open-air marble sculpture garden overlooking the Marmara coast.",
    },
    tags: { tr: ["Arkeoloji", "Trakya", "Müze"], en: ["Archaeology", "Thrace", "Museum"] },
  },
  {
    id: "tekirdag-hora-feneri",
    cityId: "tekirdag",
    wikiQuery: "Hora Lighthouse Hoskoy Tekirdag",
    name: { tr: "Hora Feneri (1861 Fransız Yapımı Tarihi Deniz Feneri)", en: "Hora Lighthouse (1861 Historic Iron Lighthouse)" },
    category: "historical",
    neighborhood: "Hoşköy, Şarköy",
    lat: 40.7089,
    lng: 27.3053,
    rating: 4.8,
    reviewCount: 3200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Sultan Abdülmecid döneminde 1861'de Fransızlara yaptırılan, 160 yıldır Marmara'ya ışık tutan demir deniz feneri.",
      en: "1861 French-built cast-iron lighthouse guiding ships across the Sea of Marmara for over 160 years.",
    },
    description: {
      tr: "Hoşköy sırtlarında yer alan Hora Feneri, kristal prizmalı dönen merceği ve Marmara Adaları'na bakan muhteşem gün batımı manzarasıyla Trakya sahilinin en romantik simgesidir.",
      en: "Perched above Hoşköy village, this 19th-century iron lighthouse offers sweeping views across the Marmara islands.",
    },
    insiderTip: {
      tr: "Uçmakdere – Hoşköy – Mürefte sahil rotasında gün batımını burada yakala!",
      en: "Time your coastal drive so you arrive at Hora Lighthouse right at golden hour.",
    },
    tags: { tr: ["Deniz Feneri", "Tarih", "Gün Batımı"], en: ["Lighthouse", "History", "Sunset"] },
    mustSee: true,
  },
  {
    id: "tekirdag-kumbag-sahili",
    cityId: "tekirdag",
    wikiQuery: "Kumbag Beach Tekirdag",
    name: { tr: "Kumbağ ve Barbaros Sahili", en: "Kumbağ Beach & Barbaros Waterfront" },
    category: "nature",
    neighborhood: "Kumbağ, Süleymanpaşa",
    lat: 40.8694,
    lng: 27.4586,
    rating: 4.5,
    reviewCount: 6400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Ganos Dağları'nın denize indiği geniş kumsal, akşam yürüyüş kordonu ve deniz kenarı balık restoranları.",
      en: "Wide sandy Marmara beach where the Ganos Mountains meet the sea, lined with lively evening promenades and fish taverns.",
    },
    description: {
      tr: "Tekirdağ'ın en sevilen yazlık sahili Kumbağ, temiz kumsalı, Uçmakdere'ye çıkan manzaralı dağ yolunun başlangıcı ve sahil kafeleriyle keyifli bir yaz akşamı sunar.",
      en: "Tekirdağ's favorite seaside resort town, serving as the gateway to the dramatic Uçmakdere mountain road.",
    },
    insiderTip: {
      tr: "Kumbağ'dan güneye doğru Uçmakdere'ye kıvrılan sahil yolu Türkiye'nin en keyifli deniz-dağ sürüşlerinden biridir.",
      en: "Take the winding coastal road south from Kumbağ toward Uçmakdere for unforgettable sea-cliff views.",
    },
    tags: { tr: ["Plaj", "Deniz", "Sahil"], en: ["Beach", "Sea", "Waterfront"] },
  },
  {
    id: "tekirdag-perinthos-marmaraereglisi",
    cityId: "tekirdag",
    wikiQuery: "Perinthos Marmaraereglisi",
    name: { tr: "Perinthos Antik Kenti ve Marmaraereğlisi Bazilikası", en: "Perinthos Ancient City & Roman Basilica" },
    category: "historical",
    neighborhood: "Marmaraereğlisi",
    lat: 40.9689,
    lng: 27.9558,
    rating: 4.6,
    reviewCount: 1800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Roma İmparatorluğu'nun Trakya eyalet başkenti; 5. yüzyıl mozaikli dev bazilika ve yarımada surları.",
      en: "Ancient Roman provincial capital of Thrace preserving a monumental 5th-century mosaic basilica and coastal acropolis.",
    },
    description: {
      tr: "MÖ 600'de kurulan ve Roma döneminde Trakya'nın başkenti olan Perinthos, denize uzanan yarımadası, antik tiyatro kalıntıları ve yeni kazılan bazilikasıyla İstanbul'a sadece 1 saat mesafededir.",
      en: "Founded in 600 BC on a breezy Marmara peninsula, Perinthos was once the grand Roman capital of Thrace.",
    },
    insiderTip: {
      tr: "İstanbul'dan Tekirdağ'a giderken sahil kenarında kısa bir tarih ve deniz havası molası için harikadır.",
      en: "Makes an easy coastal history stop right along the drive from Istanbul to Tekirdağ.",
    },
    tags: { tr: ["Antik Kent", "Roma", "Bazilika"], en: ["Ancient City", "Roman", "Basilica"] },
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
