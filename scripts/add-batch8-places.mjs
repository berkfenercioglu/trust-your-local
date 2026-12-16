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
  // ADIYAMAN (+6)
  {
    id: "adiyaman-arsameia",
    cityId: "adiyaman",
    wikiQuery: "Arsameia on the Nymphaios",
    name: { tr: "Arsameia Antik Kenti (Kommagene Yazlık Başkenti)", en: "Arsameia Ancient City (Commagene Capital)" },
    category: "historical",
    neighborhood: "Kahta",
    lat: 37.9472,
    lng: 38.6561,
    rating: 4.8,
    reviewCount: 3800,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Kral I. Antiochos'un Herakles ile tokalaştığı dev kabartma ve Anadolu'nun en uzun Grekçe kitabesi.",
      en: "Summer capital of Commagene famed for the King Antiochus–Heracles relief and Anatolia's longest Greek inscription.",
    },
    description: {
      tr: "Nemrut Dağı yolundaki Arsameia, Kommagene Krallığı'nın tören ve yazlık başkentiydi. 158 metrelik kayaya oyulmuş kutsal tüneli ve kusursuz korunmuş tokalaşma steliyle büyüleyicidir.",
      en: "Perched along the road to Mount Nemrut, Arsameia preserves a monumental handshake relief of King Antiochus and Heracles plus a 158m rock-cut tunnel.",
    },
    insiderTip: {
      tr: "Nemrut gün batımına çıkarken mutlaka 45 dakika önce burada dur; biletin Nemrut ile aynı rota üstünde.",
      en: "Stop here 45 minutes before heading up to Mount Nemrut for sunset—it's right on the scenic approach road.",
    },
    tags: { tr: ["Kommagene", "Antik Kent", "Kabartma"], en: ["Commagene", "Ancient", "Relief"] },
    mustSee: true,
  },
  {
    id: "adiyaman-karakus-tumulusu",
    cityId: "adiyaman",
    wikiQuery: "Karakus Tumulus Adiyaman",
    name: { tr: "Karakuş Tümülüsü (Kadınlar Anıt Mezarı)", en: "Karakuş Tumulus (Royal Mausoleum)" },
    category: "historical",
    neighborhood: "Kahta",
    lat: 37.8686,
    lng: 38.5875,
    rating: 4.7,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 35,
    shortDesc: {
      tr: "Kommagene kraliyet kadınları için yapılan, tepesinde kartal heykeli bulunan 2000 yıllık anıt mezar.",
      en: "2,000-year-old royal burial mound crowned by a Doric eagle column honoring Commagene queens.",
    },
    description: {
      tr: "Kral II. Mithridates'in annesi İsas adına yaptırdığı 30 metrelik tümülüs, çevresindeki dor sütunları ve tepesindeki kartal heykeliyle Nemrut Milli Parkı'nın giriş kapısıdır.",
      en: "Built for the women of the Commagene dynasty, this 30m hilltop tumulus is framed by soaring stone columns topped with an eagle sculpture.",
    },
    insiderTip: {
      tr: "Nemrut rotasının ilk durağıdır; gün batımına 2 saat kala Cendere Köprüsü ile birleştirerek gez.",
      en: "Make it your first stop on the Nemrut circuit, pairing it with Cendere Bridge 15 minutes away.",
    },
    tags: { tr: ["Tümülüs", "Kommagene", "Ücretsiz"], en: ["Tumulus", "Commagene", "Free"] },
  },
  {
    id: "adiyaman-perre-antik-kenti",
    cityId: "adiyaman",
    wikiQuery: "Perre Ancient City Adiyaman",
    name: { tr: "Perre Antik Kenti ve Kaya Mezarları", en: "Perre Ancient City & Rock Necropolis" },
    category: "historical",
    neighborhood: "Örenli, Merkez",
    lat: 37.7819,
    lng: 38.3086,
    rating: 4.6,
    reviewCount: 3100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:00 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Şehir merkezine 5 km mesafede yüzlerce kayaya oyulmuş Roma mezar odası ve antik Roma çeşmesi.",
      en: "Vast Roman rock-cut necropolis with over 200 carved tomb chambers and a still-flowing Roman fountain.",
    },
    description: {
      tr: "Kommagene'nin beş büyük kentinden biri olan Perre, kireçtaşı kayalara oyulmuş 200'den fazla mezar odası ve 2000 yıldır suyu akan antik Roma Çeşmesi ile merkezdeki en kolay ulaşılır ören yeridir.",
      en: "One of Commagene's five major cities, Perre features hundreds of terraced rock-cut tombs and an ancient Roman spring fountain still flowing today.",
    },
    insiderTip: {
      tr: "Sabah serinliğinde gez; güneş kayalara vurduğunda mezar odalarının fotoğrafı harika çıkar.",
      en: "Visit in the morning light when the warm limestone rock tombs glow for photography.",
    },
    tags: { tr: ["Kaya Mezarları", "Roma", "Antik Kent"], en: ["Rock Tombs", "Roman", "Ancient"] },
  },
  {
    id: "adiyaman-yeni-kale",
    cityId: "adiyaman",
    wikiQuery: "Yeni Kale Kahta Adiyaman",
    name: { tr: "Yeni Kale (Kahta Kalesi)", en: "Yeni Kale (Kahta Citadel)" },
    category: "historical",
    neighborhood: "Kocahisar, Kahta",
    lat: 37.9497,
    lng: 38.6514,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Kahta Çayı kanyonuna bakan sarp kayalık üzerinde Kommagene ve Memlük döneminden kalma görkemli kale.",
      en: "Dramatic cliffside citadel overlooking the Kahta River gorge, rebuilt by the Mamluks atop Commagene foundations.",
    },
    description: {
      tr: "Arsameia'nın hemen karşısındaki dik kayalıkta yükselen Yeni Kale; çarşısı, camisi, zindanı, güvercinliği ve nehre inen gizli su yoluyla Ortaçağ savunma mimarisinin etkileyici bir örneğidir.",
      en: "Directly across the canyon from Arsameia, this soaring fortress preserves Mamluk towers, a pigeon post, and a secret water tunnel down to the river.",
    },
    insiderTip: {
      tr: "Kanyonun karşı yamacından Yeni Kale'nin siluetini mutlaka fotoğrafla!",
      en: "Snap a wide shot from the opposite canyon rim for the most dramatic view of the fortress perched on sheer rock.",
    },
    tags: { tr: ["Kale", "Kanyon", "Memlük"], en: ["Castle", "Canyon", "Medieval"] },
  },
  {
    id: "adiyaman-muzesi",
    cityId: "adiyaman",
    wikiQuery: "Adiyaman Museum",
    name: { tr: "Adıyaman Arkeoloji Müzesi", en: "Adıyaman Archaeology Museum" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 37.7647,
    lng: 38.2764,
    rating: 4.5,
    reviewCount: 2100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Atatürk Barajı kurtarma kazılarından ve Kommagene döneminden çıkarılan paha biçilmez heykeller ve mozaikler.",
      en: "Rich collection of Commagene sculptures, Roman mosaics, and artifacts rescued from the Euphrates valley.",
    },
    description: {
      tr: "Paleolitik çağdan Kommagene ve Roma dönemine kadar Fırat havzasının 40.000 yıllık tarihini sergileyen müze, Nemrut öncesi bölgeyi anlamak için en iyi başlangıç noktasıdır.",
      en: "Spanning Paleolithic tools to Commagene royal relics, this compact museum provides essential context before visiting Mount Nemrut.",
    },
    insiderTip: {
      tr: "Müze bahçesindeki antik lahitler ve kabartmaları gezip ardından hemen yakındaki Oturakçı Pazarı'na geç.",
      en: "Explore the open-air sarcophagus garden, then walk over to the nearby Oturakçı Bazaar for local carpets.",
    },
    tags: { tr: ["Müze", "Arkeoloji", "Kommagene"], en: ["Museum", "Archaeology", "Commagene"] },
  },
  {
    id: "adiyaman-oturakci-pazari",
    cityId: "adiyaman",
    wikiQuery: "Adiyaman Bazaar",
    name: { tr: "Tarihi Oturakçı Pazarı ve Kervansaray Kahvesi", en: "Historic Oturakçı Bazaar & Kervansaray Coffee" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 37.7625,
    lng: 38.2788,
    rating: 4.6,
    reviewCount: 3500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 20:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "El dokuması kilimler, Nemrut heykelleri, Besni üzümü ve meşhur 7 karışımlı Adıyaman Kervansaray kahvesi.",
      en: "Atmospheric traditional bazaar for handwoven kilims, Besni grapes, and famous 7-spice Adıyaman Kervansaray coffee.",
    },
    description: {
      tr: "Adıyaman'ın kalbindeki tarihi Oturakçı Pazarı, el emeği halı-kilim tezgahları, baharatçılar ve yöresel çiğ köfte ustalarıyla şehrin en samimi yerel atmosferini yaşatır.",
      en: "The beating heart of old Adıyaman, packed with kilim weavers, spice stalls, and cafes serving aromatic Kervansaray coffee.",
    },
    insiderTip: {
      tr: "Akşamüstü otantik etsiz Adıyaman çiğ köftesi yiyip üstüne menengiçli Kervansaray kahvesi içmeden dönme!",
      en: "Try authentic hand-kneaded Adıyaman çiğ köfte followed by a cup of creamy pistachio-spiced Kervansaray coffee.",
    },
    tags: { tr: ["Çarşı", "Kahve", "Yerel Kültür"], en: ["Bazaar", "Coffee", "Local Culture"] },
  },

  // ISPARTA (+6)
  {
    id: "isparta-kovada-golu",
    cityId: "isparta",
    wikiQuery: "Kovada Lake National Park",
    name: { tr: "Kovada Gölü Milli Parkı", en: "Kovada Lake National Park" },
    category: "nature",
    neighborhood: "Eğirdir",
    lat: 37.6383,
    lng: 30.8686,
    rating: 4.8,
    reviewCount: 5400,
    priceLevel: "budget",
    entryFee: { tr: "Milli Park giriş ücreti", en: "National Park entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Sonbaharda altın ve kızıl yaprakların göle yansıdığı, ahşap yürüyüş parkurlu masalsı milli park.",
      en: "Serene forested lake national park celebrated for mirror-like autumn foliage reflections and wooden lakeside trails.",
    },
    description: {
      tr: "Eğirdir Gölü'nün devamı olan Kovada Gölü, yüzlerce ağaç türü, kuş gözlem noktaları ve gölü saran sakin yürüyüş yollarıyla Göller Yöresi'nin en huzurlu doğa kaçamağıdır.",
      en: "Connected to Lake Eğirdir, Kovada Lake is a tranquil haven of oak forests, birdwatching hides, and easy lakeside walking paths.",
    },
    insiderTip: {
      tr: "Özellikle Ekim-Kasım aylarında sonbahar renkleri inanılmazdır; göl kenarındaki ahşap iskelede fotoğraf çek.",
      en: "Autumn (October–November) turns the forest gold and crimson—head to the wooden pier for postcard reflections.",
    },
    tags: { tr: ["Milli Park", "Göl", "Doğa Yürüyüşü"], en: ["National Park", "Lake", "Hiking"] },
    mustSee: true,
  },
  {
    id: "isparta-yazili-kanyon",
    cityId: "isparta",
    wikiQuery: "Yazili Canyon Isparta",
    name: { tr: "Yazılı Kanyon Tabiat Parkı (Aziz Pavlus Yolu)", en: "Yazılı Canyon Nature Park (St. Paul Trail)" },
    category: "nature",
    neighborhood: "Sütçüler",
    lat: 37.4658,
    lng: 30.9353,
    rating: 4.8,
    reviewCount: 4900,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 19:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Buz gibi turkuaz kaynak suları, kaya üstüne kazınmış filozof Epiktetos'un 'Özgür İnsan' şiiri ve antik kral yolu.",
      en: "Turquoise spring-fed canyon featuring philosopher Epictetus's 'Free Man' rock inscription along the ancient St. Paul Trail.",
    },
    description: {
      tr: "Tarihi Kral Yolu ve Aziz Pavlus yürüyüş rotası üstündeki Yazılı Kanyon, adını kaya duvarına oyulmuş antik Grekçe özgürlük şiirinden alır. Yazın serinlemek için doğal havuzlarıyla ünlüdür.",
      en: "Carved by crystal-clear mountain springs, Yazılı Canyon takes its name from an ancient Greek poem on freedom inscribed right into the cliff wall.",
    },
    insiderTip: {
      tr: "Kanyon içindeki şelale havuzlarına girmek için deniz ayakkabısı al; su yazın bile buz gibidir!",
      en: "Bring water shoes if you want to wade into the crystal-clear canyon pools—the spring water stays icy even in July.",
    },
    tags: { tr: ["Kanyon", "Tarihi Rota", "Doğa"], en: ["Canyon", "Historic Trail", "Nature"] },
    mustSee: true,
  },
  {
    id: "isparta-pisidia-antiocheia",
    cityId: "isparta",
    wikiQuery: "Antioch of Pisidia Yalvac",
    name: { tr: "Pisidia Antiocheia Antik Kenti (Yalvaç)", en: "Pisidian Antioch Ancient City (Yalvaç)" },
    category: "historical",
    neighborhood: "Yalvaç",
    lat: 38.3056,
    lng: 31.1889,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "Aziz Pavlus'un ilk resmi vaazını verdiği antik Roma kolonisi; Augustus Tapınağı, tiyatro ve su kemerleri.",
      en: "Major Roman colony where St. Paul preached his first recorded sermon, featuring the Temple of Augustus and aqueducts.",
    },
    description: {
      tr: "Sultan Dağları eteklerinde kurulu Pisidia Antiocheia, sütunlu caddeleri, görkemli Augustus Tapınağı ve Aziz Pavlus Kilisesi kalıntılarıyla Anadolu'nun en önemli Roma kentlerindendir.",
      en: "Set beneath the Sultan Mountains, this expansive Roman city preserves colonnaded streets, an ancient theater, and the Basilica of St. Paul.",
    },
    insiderTip: {
      tr: "Ören yerinden sonra Yalvaç merkezdeki tarihi Çınaraltı'nda dinlenip Yalvaç Müzesini de gör.",
      en: "Pair the ruins with the charming Yalvaç Museum and a tea break under the centuries-old plane tree in town.",
    },
    tags: { tr: ["Antik Kent", "Roma", "Aziz Pavlus"], en: ["Ancient City", "Roman", "St. Paul"] },
  },
  {
    id: "isparta-davraz-kayak",
    cityId: "isparta",
    wikiQuery: "Davraz Ski Center Isparta",
    name: { tr: "Davraz Dağı ve Kayak Merkezi", en: "Mount Davraz & Ski Resort" },
    category: "nature",
    neighborhood: "Çobanisa",
    lat: 37.7564,
    lng: 30.7525,
    rating: 4.6,
    reviewCount: 5100,
    priceLevel: "moderate",
    entryFee: { tr: "Teleferik / skipass ücretli", en: "Lift / ski pass paid" },
    hours: "09:00 - 17:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Eğirdir Gölü manzaralı 2635 metrelik karlı pistler; kışın kayak, yazın serin yayla ve teleferik keyfi.",
      en: "2,635m alpine peak overlooking Lake Eğirdir—popular for winter skiing and cool summer chairlift panoramas.",
    },
    description: {
      tr: "Antalya'ya sadece 2 saat mesafedeki Davraz, toz karı ve Eğirdir Gölü'ne bakan eşsiz pistleriyle Akdeniz'in en sevilen kayak ve doğa sporları merkezidir.",
      en: "Just two hours from Antalya, Davraz combines powdery winter slopes with sweeping views over Lake Eğirdir.",
    },
    insiderTip: {
      tr: "Kayak yapmasan bile telesiyejle zirveye çıkıp Eğirdir Gölü'ne karşı sıcak salep iç!",
      en: "Even if you don't ski, ride the chairlift to the ridge for panoramic views of Lake Eğirdir.",
    },
    tags: { tr: ["Kayak", "Dağ", "Manzara"], en: ["Skiing", "Mountain", "Views"] },
  },
  {
    id: "isparta-egirdir-kalesi",
    cityId: "isparta",
    wikiQuery: "Egirdir Castle Isparta",
    name: { tr: "Eğirdir Kalesi ve Dündar Bey Medresesi", en: "Eğirdir Castle & Dündar Bey Madrasa" },
    category: "historical",
    neighborhood: "Eğirdir",
    lat: 37.8744,
    lng: 30.8519,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 21:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Gölün içine uzanan yarımadada Lidya döneminden kalma surlar ve 1301 tarihli Selçuklu kervansaray-medresesi.",
      en: "Lakeside peninsula fortress dating to Lydian times alongside the 1301 Seljuk Dündar Bey Madrasa bazaar.",
    },
    description: {
      tr: "Eğirdir Gölü'nün mavi sularına uzanan yarımadayı koruyan kale surları ve hemen karşısındaki Dündar Bey Medresesi (Taş Medrese), bugün yerel el sanatları dükkanlarına ev sahipliği yapar.",
      en: "Guarding Eğirdir's scenic lakeside peninsula, the ancient citadel stands beside the 14th-century stone madrasa now housing local artisan shops.",
    },
    insiderTip: {
      tr: "Gün batımında Yeşilada'ya doğru yürüyüp göl kenarında taze Eğirdir levreği (sazan/sudak) dene.",
      en: "Stroll out onto Yeşilada peninsula at sunset and try fresh grilled lake perch at a waterside restaurant.",
    },
    tags: { tr: ["Kale", "Selçuklu", "Göl Kenarı"], en: ["Castle", "Seljuk", "Lakeside"] },
  },
  {
    id: "isparta-golcuk-tabiat-parki",
    cityId: "isparta",
    wikiQuery: "Golcuk Crater Lake Isparta",
    name: { tr: "Gölcük Krater Gölü Tabiat Parkı", en: "Gölcük Crater Lake Nature Park" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 37.7267,
    lng: 30.4956,
    rating: 4.6,
    reviewCount: 6200,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "07:00 - 22:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Isparta merkeze 15 dakika uzaklıkta çam ormanlarıyla çevrili 1380 metre rakımlı volkanik krater gölü.",
      en: "Pine-ringed volcanic crater lake at 1,380m elevation, just 15 minutes from downtown Isparta.",
    },
    description: {
      tr: "Türkiye'nin tek doğal maar krater göllerinden biri olan Gölcük, tertemiz çam havası, göl çevresi yürüyüş yolu ve piknik alanlarıyla Ispartalıların hafta sonu nefes alma noktasıdır.",
      en: "A serene volcanic maar crater lake encircled by fragrant pine forests and a 5km scenic walking loop.",
    },
    insiderTip: {
      tr: "Sabah erken saatlerde göl üstünde süzülen sis manzarası fotoğrafçılar için altın değerindedir.",
      en: "Early morning mist hovering over the crater lake makes for atmospheric landscape photography.",
    },
    tags: { tr: ["Krater Gölü", "Çam Ormanı", "Yürüyüş"], en: ["Crater Lake", "Pine Forest", "Walk"] },
  },

  // BURDUR (+6)
  {
    id: "burdur-insuyu-magarasi",
    cityId: "burdur",
    wikiQuery: "Insuyu Cave Burdur",
    name: { tr: "İnsuyu Mağarası (Türkiye'nin İlk Turistik Mağarası)", en: "İnsuyu Cave (Turkey's First Show Cave)" },
    category: "nature",
    neighborhood: "Çatağıl, Merkez",
    lat: 37.6578,
    lng: 30.3711,
    rating: 4.5,
    reviewCount: 7100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1965'te turizme açılan Türkiye'nin ilk mağarası; binlerce yıllık dev sarkıt-dikitler ve yeraltı galerileri.",
      en: "Opened in 1965 as Turkey's first show cave, featuring dramatic illuminated stalactites and limestone chambers.",
    },
    description: {
      tr: "Burdur-Antalya yolu üzerindeki 600 metrelik İnsuyu Mağarası, karbonatlı suların milyonlarca yılda şekillendirdiği görkemli sarkıt ve dikitleriyle yaz sıcağında serin bir mola noktasıdır.",
      en: "Easily reached off the Burdur–Antalya highway, this 600m limestone cavern stays cool year-round with dramatic travertine formations.",
    },
    insiderTip: {
      tr: "İçerisi yazın bile 14°C civarında serindir; yanına ince bir hırka al.",
      en: "The cave stays a cool 14°C even in midsummer—bring a light jacket.",
    },
    tags: { tr: ["Mağara", "Doğa", "Sarkıt"], en: ["Cave", "Nature", "Stalactites"] },
  },
  {
    id: "burdur-kibyra-antik-kenti",
    cityId: "burdur",
    wikiQuery: "Kibyra Ancient City",
    name: { tr: "Kibyra Antik Kenti (Gladyatörler Şehri)", en: "Kibyra Ancient City (City of Gladiators)" },
    category: "historical",
    neighborhood: "Gölhisar",
    lat: 37.1603,
    lng: 29.4886,
    rating: 4.9,
    reviewCount: 3400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "UNESCO Geçici Listesi'nde 10.000 kişilik stadyum, Odeion'daki dünyaca ünlü Medusa mozaiği ve antik çeşme.",
      en: "UNESCO-tentative Roman city boasting a 10,000-seat gladiator stadium, a rare Medusa mosaic, and a restored monumental fountain.",
    },
    description: {
      tr: "Gladyatör dövüşleriyle ünlenen Kibyra, renkli mermer parçalarından (opus sectile) yapılan eşsiz Medusa mozaiği ve 2000 yıl sonra yeniden suyu akan anıtsal çeşmesiyle Türkiye'nin gizli hazinesidir.",
      en: "Famed for its ancient gladiator games, Kibyra features a breathtaking opus sectile Medusa floor mosaic and an enormous hillside stadium.",
    },
    insiderTip: {
      tr: "Medusa mozaiği kış aylarında koruma için örtülür; açık olduğu Mayıs–Ekim döneminde görmeye çalış!",
      en: "The Medusa mosaic is uncovered during warmer months (May–October) to protect it from frost.",
    },
    tags: { tr: ["UNESCO", "Medusa Mozaiği", "Gladyatör"], en: ["UNESCO", "Medusa Mosaic", "Gladiator"] },
    mustSee: true,
  },
  {
    id: "burdur-arkeoloji-muzesi",
    cityId: "burdur",
    wikiQuery: "Burdur Archaeology Museum",
    name: { tr: "Burdur Arkeoloji Müzesi (Sagalassos Heykelleri)", en: "Burdur Archaeology Museum (Sagalassos Statues)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 37.7178,
    lng: 30.2869,
    rating: 4.8,
    reviewCount: 2900,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Sagalassos'tan çıkarılan 5 metrelik İmparator Hadrian ve Marcus Aurelius heykelleri ile 9000 yıllık Hacılar eserleri.",
      en: "Home to colossal Roman emperors Hadrian & Marcus Aurelius from Sagalassos and 9,000-year-old Hacılar pottery.",
    },
    description: {
      tr: "Avrupa'nın en seçkin yerel arkeoloji müzelerinden biri sayılan Burdur Müzesi, Sagalassos ve Kibyra kazılarından çıkan devasa mermer heykelleri ve gladyatör frizlerini sergiler.",
      en: "One of Turkey's finest regional museums, displaying towering marble emperors from Sagalassos alongside Neolithic Hacılar figurines.",
    },
    insiderTip: {
      tr: "Sagalassos'a çıkmadan önce veya indikten sonra mutlaka uğra — heykellerin orijinalleri burada!",
      en: "Don't skip this before or after Sagalassos—the original colossal statues from the Antonine Nymphaeum are housed here.",
    },
    tags: { tr: ["Müze", "Sagalassos", "Heykel"], en: ["Museum", "Sagalassos", "Sculpture"] },
    mustSee: true,
  },
  {
    id: "burdur-lisinia-doga",
    cityId: "burdur",
    wikiQuery: "Lisinia Wildlife Burdur",
    name: { tr: "Lisinia Doğa ve Lavanta Bahçeleri", en: "Lisinia Wildlife & Lavender Sanctuary" },
    category: "nature",
    neighborhood: "Karakent, Burdur Gölü",
    lat: 37.6744,
    lng: 30.1292,
    rating: 4.7,
    reviewCount: 2600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Burdur Gölü kıyısında yaban hayatı rehabilitasyon merkezi ve susuz tarımla yetiştirilen mor lavanta tarlaları.",
      en: "Eco-friendly wildlife rehabilitation center and drought-resistant lavender fields overlooking Lake Burdur.",
    },
    description: {
      tr: "Burdur Gölü'nü kurtarmak için kurulan Lisinia Doğa projesi, yaralı yaban hayvanlarının tedavi edildiği alanlar ve Haziran–Temmuz'da morlara bürünen lavanta bahçeleriyle ilham verici bir duraktır.",
      en: "Created to protect Lake Burdur's ecosystem, Lisinia blends wildlife rescue with fragrant organic lavender fields.",
    },
    insiderTip: {
      tr: "Haziran sonu – Temmuz ortası lavantalar tam çiçekteyken uğra; doğal lavanta yağı ve gül suyu alabilirsin.",
      en: "Visit late June to mid-July for peak lavender blooms and pick up small-batch organic lavender oil.",
    },
    tags: { tr: ["Lavanta", "Eko-Turizm", "Burdur Gölü"], en: ["Lavender", "Eco-Tourism", "Lake Burdur"] },
  },
  {
    id: "burdur-tas-oda-konagi",
    cityId: "burdur",
    wikiQuery: "Tas Oda Mansion Burdur",
    name: { tr: "Taş Oda Konağı (Etnografya Müzesi)", en: "Taş Oda Ottoman Mansion (Ethnography Museum)" },
    category: "culture",
    neighborhood: "Pazar, Merkez",
    lat: 37.7219,
    lng: 30.2897,
    rating: 4.6,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "17. yüzyıldan kalma ahşap tavan süslemeleri ve kalem işleriyle Burdur'un en zarif Osmanlı sivil mimari örneği.",
      en: "17th-century Ottoman mansion celebrated for its intricately painted wooden ceilings and traditional Burdur rooms.",
    },
    description: {
      tr: "Burdur şehir merkezindeki tarihi Taş Oda Konağı, orijinal sedirli başodası, ahşap oymaları ve geleneksel yöresel kıyafet koleksiyonuyla 350 yıllık kent yaşamını canlandırır.",
      en: "Preserving 350 years of Anatolian domestic life, this historic mansion showcases hand-carved woodwork and floral ceiling frescoes.",
    },
    insiderTip: {
      tr: "Konağın ardından merkezde meşhur Burdur şiş köftesi ve ceviz ezmesi tatmayı unutma!",
      en: "After visiting, head downtown for famous Burdur şiş (skewer meatballs) and walnut paste (ceviz ezmesi).",
    },
    tags: { tr: ["Osmanlı Konağı", "Etnografya", "Ücretsiz"], en: ["Ottoman Mansion", "Ethnography", "Free"] },
  },
  {
    id: "burdur-serenler-tepesi",
    cityId: "burdur",
    wikiQuery: "Burdur Lake View",
    name: { tr: "Serenler Tepesi Tabiat Parkı ve Göl Seyri", en: "Serenler Hill & Lake Burdur Panorama" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 37.7031,
    lng: 30.2683,
    rating: 4.6,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 23:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Burdur Gölü'nü ve şehri kuş bakışı izleyen, çam ağaçları içindeki seyir terası ve gün batımı noktası.",
      en: "Pine-shaded hilltop viewpoint offering sweeping bird's-eye sunsets over Lake Burdur and the city.",
    },
    description: {
      tr: "Şehir merkezine sadece 10 dakika mesafedeki Serenler Tepesi, ahşap seyir kulesi ve göle bakan çay bahçesiyle Burdur'da gün batımını izlemek için en sevilen noktadır.",
      en: "Ten minutes above downtown, Serenler Hill features a timber lookout tower and lakeside sunset views.",
    },
    insiderTip: {
      tr: "Akşam gün batımından 30 dakika önce çık; gölün üstünde kızıl-mor renk cümbüşü oluşur.",
      en: "Arrive 30 minutes before sunset to watch the sky turn crimson over Lake Burdur.",
    },
    tags: { tr: ["Seyir Tepesi", "Gün Batımı", "Manzara"], en: ["Viewpoint", "Sunset", "Panorama"] },
  },

  // AFYONKARAHİSAR (+6)
  {
    id: "afyon-ulu-camii",
    cityId: "afyonkarahisar",
    wikiQuery: "Great Mosque of Afyonkarahisar",
    name: { tr: "Afyonkarahisar Ulu Camii (UNESCO Dünya Mirası)", en: "Afyonkarahisar Great Mosque (UNESCO)" },
    category: "historical",
    neighborhood: "Cami Kebir, Merkez",
    lat: 38.7556,
    lng: 30.5319,
    rating: 4.9,
    reviewCount: 6800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "2023 UNESCO Dünya Mirası; 40 adet oyma ahşap direk (Kırk Direkli) üzerine oturan 1272 yapımı Selçuklu başyapıtı.",
      en: "UNESCO World Heritage 1272 Seljuk wooden hypostyle mosque supported by 40 hand-carved wooden columns.",
    },
    description: {
      tr: "Anadolu'nun ahşap direkli camilerinin en görkemlilerinden biri olan 1272 tarihli Ulu Camii, hiç çivi kullanılmadan birbirine geçirilen 40 ahşap sütunu ve kalem işi mukarnas başlıklarıyla büyüleyicidir.",
      en: "Inscribed on the UNESCO World Heritage List in 2023, this 13th-century mosque stands on 40 intricately carved timber pillars with painted muqarnas capitals.",
    },
    insiderTip: {
      tr: "Kalenin hemen eteğindedir; cami çıkışında tarihi taş sokaklarda yürüyüp kaymaklı lokum ve sucuk tadımı yap.",
      en: "Right at the foot of the castle—stroll the historic quarter afterward for famous Afyon buffalo-cream lokum.",
    },
    tags: { tr: ["UNESCO", "Selçuklu", "Ahşap Mimari"], en: ["UNESCO", "Seljuk", "Wooden Mosque"] },
    mustSee: true,
  },
  {
    id: "afyon-emre-golu",
    cityId: "afyonkarahisar",
    wikiQuery: "Emre Lake Phrygian Valley Afyon",
    name: { tr: "Emre Gölü ve Frig Kral Yolu", en: "Emre Lake & Phrygian Royal Road" },
    category: "nature",
    neighborhood: "Döğer, İhsaniye",
    lat: 39.1069,
    lng: 30.4408,
    rating: 4.8,
    reviewCount: 4700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Frig Vadisi'nin kalbinde kral kayıkları, sıcak hava balonları ve kıyısındaki antik kaya anıtlarıyla eşsiz göl.",
      en: "Heart of the Phrygian Valley with reed-lined waters, sunrise hot-air balloons, and ancient rock-cut monuments.",
    },
    description: {
      tr: "3000 yıllık Frig Medeniyeti'nin kalbinde yer alan Emre Gölü, göl üzerinde yapılan tekne turları, gün doğumunda kalkan balonları ve kıyısındaki Kaya Kilisesi ile Kapadokya'ya sakin bir alternatiftir.",
      en: "Nestled inside the 3,000-year-old Phrygian Valley, Emre Lake offers peaceful boat rides, sunrise balloon views, and nearby rock-cut shrines.",
    },
    insiderTip: {
      tr: "Ayazini Ören Yeri ile aynı gün gez; göl kenarındaki Frig Medeniyet Bahçesi'nde kahve molası ver.",
      en: "Combine with Ayazini Rock Village on the same day and grab a lakeside coffee at the Phrygian Civilization Garden.",
    },
    tags: { tr: ["Frig Vadisi", "Göl", "Balon"], en: ["Phrygian Valley", "Lake", "Balloons"] },
    mustSee: true,
  },
  {
    id: "afyon-mevlevihane",
    cityId: "afyonkarahisar",
    wikiQuery: "Afyonkarahisar Mevlevi Lodge",
    name: { tr: "Sultan Divani Mevlevihanesi Müzesi", en: "Sultan Divani Mevlevi Lodge Museum" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 38.7586,
    lng: 30.5333,
    rating: 4.7,
    reviewCount: 3200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "Konya'dan sonra Anadolu'nun en önemli ikinci Mevlevihanesi; semahane, derviş hücreleri ve 40 hatimli aşure geleneği.",
      en: "Anatolia's second most important Mevlevi whirling dervish lodge after Konya, with a restored semahane and museum.",
    },
    description: {
      tr: "Mevlana'nın torunu Sultan Divani'nin türbesinin bulunduğu tarihi külliye, balmumu derviş canlandırmaları, ney-kudüm koleksiyonu ve huzurlu avlusuyla Afyon'un manevi kalbidir.",
      en: "Resting place of Rumi's descendant Sultan Divani, this tranquil lodge preserves a wooden whirling hall and dervish artifacts.",
    },
    insiderTip: {
      tr: "Ulu Camii'ye sadece 5 dakika yürüme mesafesindedir; iki noktayı tek yürüyüşte birleştir.",
      en: "Only a 5-minute walk from the UNESCO Great Mosque—easy to visit back-to-back.",
    },
    tags: { tr: ["Mevlevihane", "Müze", "Ücretsiz"], en: ["Mevlevi", "Museum", "Free"] },
  },
  {
    id: "afyon-gazligol-termal",
    cityId: "afyonkarahisar",
    wikiQuery: "Afyonkarahisar Thermal Springs",
    name: { tr: "Gazlıgöl ve Ömer-Gecek Termal Kaplıcaları", en: "Gazlıgöl & Afyon Thermal Hot Springs" },
    category: "nature",
    neighborhood: "Gazlıgöl / İhsaniye",
    lat: 38.9261,
    lng: 30.5019,
    rating: 4.7,
    reviewCount: 8400,
    priceLevel: "moderate",
    entryFee: { tr: "Tesis/hamam ücretli", en: "Spa / thermal bath paid" },
    hours: "08:00 - 22:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Türkiye'nin termal başkenti Afyon'da Frigler ve Romalılardan beri şifa dağıtan mineral zengini sıcak sular.",
      en: "Turkey's thermal spa capital, famed for mineral-rich natural hot springs enjoyed since Phrygian and Roman times.",
    },
    description: {
      tr: "50–65°C sıcaklığındaki doğal mineralli termal sularıyla ünlü Afyonkarahisar, hem tarihi hamamları hem de 5 yıldızlı termal spa tesisleriyle dört mevsim dinlenme merkezidir.",
      en: "Renowned for naturally heated 50–65°C mineral waters, Afyon's thermal resorts and historic bathhouses offer year-round relaxation.",
    },
    insiderTip: {
      tr: "Frig Vadisi yürüyüşünün yorgunluğunu akşam sıcak termal havuzda atmak efsane hissettirir!",
      en: "Soak in the mineral hot springs in the evening after hiking the Phrygian Valley.",
    },
    tags: { tr: ["Termal", "Kaplıca", "Spa"], en: ["Thermal", "Hot Springs", "Spa"] },
  },
  {
    id: "afyon-zafer-muzesi",
    cityId: "afyonkarahisar",
    wikiQuery: "Victory Museum Afyonkarahisar",
    name: { tr: "Zafer Müzesi (Başkomutanlık Karargahı)", en: "Victory Museum (1922 Headquarters)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 38.7564,
    lng: 30.5386,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Büyük Taarruz'un yönetildiği tarihi iki katlı konak; Atatürk ve komutanların çalışma odaları ve harp haritaları.",
      en: "Historic 1922 military headquarters where Atatürk planned the Great Offensive, preserving original war maps and rooms.",
    },
    description: {
      tr: "1922 Büyük Taarruz'un planlandığı ve zafer emrinin verildiği tarihi belediye binası, bugün orijinal eşyaları ve dönemin fotoğraflarıyla Kurtuluş Savaşı'nın en anlamlı müzelerinden biridir.",
      en: "This stately historic building served as the command center during the 1922 Great Offensive and now displays original period artifacts.",
    },
    insiderTip: {
      tr: "Şehir meydanının tam göbeğindedir; çıkışta Uzun Çarşı'da manda kaymaklı ekmek kadayıfı ye!",
      en: "Right on the main square—walk into nearby Uzun Çarşı afterward for Afyon's famous buffalo-cream ekmek kadayıfı.",
    },
    tags: { tr: ["Tarih", "Müze", "Cumhuriyet"], en: ["History", "Museum", "Republic"] },
  },
  {
    id: "afyon-seydiler-peribacalari",
    cityId: "afyonkarahisar",
    wikiQuery: "Seydiler Fairy Chimneys Afyon",
    name: { tr: "Seydiler Peri Bacaları ve Kırkinler Kayalıkları", en: "Seydiler Fairy Chimneys & Rock Dwellings" },
    category: "nature",
    neighborhood: "İscehisar",
    lat: 38.8875,
    lng: 30.7853,
    rating: 4.6,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Afyon–Ankara yolu üzerinde şapkalı volkanik peri bacaları ve Roma-Bizans dönemi kayaya oyulmuş Kırkinler yerleşimi.",
      en: "Volcanic fairy chimneys and multi-story rock-cut Byzantine cliff dwellings along the scenic İscehisar valley.",
    },
    description: {
      tr: "Volkanik tüf kayaların rüzgarla aşınmasıyla oluşan Seydiler Peri Bacaları, kalabalıktan uzak fotoğraf çekmek ve antik kaya odalarını keşfetmek isteyenler için gizli bir hazinedir.",
      en: "Sculpted by wind from volcanic tuff, Seydiler's fairy chimneys and rock-hewn chambers offer a crowd-free Cappadocia-like landscape.",
    },
    insiderTip: {
      tr: "Gün batımına yakın saatlerde tüf kayalar altın rengine bürünür; İscehisar mermer atölyeleri de hemen yakındadır.",
      en: "Golden hour turns the volcanic cones warm amber—zero crowds compared to Cappadocia.",
    },
    tags: { tr: ["Peri Bacaları", "Doğa", "Ücretsiz"], en: ["Fairy Chimneys", "Nature", "Free"] },
  },

  // AKSARAY (+6)
  {
    id: "aksaray-hasan-dagi",
    cityId: "aksaray",
    wikiQuery: "Mount Hasan Aksaray",
    name: { tr: "Hasan Dağı (3268m Volkanik Zirve ve Yamaç Paraşütü)", en: "Mount Hasan (3,268m Volcanic Peak)" },
    category: "nature",
    neighborhood: "Helvadere",
    lat: 38.1264,
    lng: 34.1653,
    rating: 4.8,
    reviewCount: 4500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Kapadokya'nın oluşumunu sağlayan 3268 metrelik ikiz zirveli sönmüş yanardağ; doğa yürüyüşü ve yamaç paraşütü merkezi.",
      en: "Iconic 3,268m twin-peaked volcano that helped form Cappadocia, famed for alpine trekking and paragliding.",
    },
    description: {
      tr: "Orta Anadolu'nun ikinci yüksek dağı olan Hasan Dağı, eteklerindeki Helvadere yaylası, antik Nora kalıntıları ve dünya şampiyonalarına ev sahipliği yapan yamaç paraşütü pistiyle doğa tutkunlarının gözdesidir.",
      en: "Central Anatolia's second-highest peak towers over Aksaray with alpine meadows, crisp spring water, and world-class paragliding.",
    },
    insiderTip: {
      tr: "Helvadere'deki buz gibi kaynak sularında yetişen alabalıklardan tadıp Hasan Dağı'na karşı çay iç!",
      en: "Stop in Helvadere village at the foot of the volcano for fresh mountain trout with dramatic peak views.",
    },
    tags: { tr: ["Yanardağ", "Doğa", "Yamaç Paraşütü"], en: ["Volcano", "Nature", "Paragliding"] },
    mustSee: true,
  },
  {
    id: "aksaray-narligol",
    cityId: "aksaray",
    wikiQuery: "Narligol Crater Lake",
    name: { tr: "Narlıgöl Krater Gölü (Kalp Şeklinde Göl)", en: "Narlıgöl Heart-Shaped Crater Lake" },
    category: "nature",
    neighborhood: "Güzelyurt",
    lat: 38.3403,
    lng: 34.4561,
    rating: 4.7,
    reviewCount: 5800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Tepeden bakıldığında kalp şeklini alan zümrüt yeşili termal krater gölü; Ihlara Vadisi'ne sadece 20 dakika.",
      en: "Emerald-green geothermal crater lake shaped like a heart from above, just 20 minutes from Ihlara Valley.",
    },
    description: {
      tr: "Volkanik bir maar krateri içinde oluşan Narlıgöl, kükürtlü sıcak yeraltı sularıyla beslenir ve çevresindeki sarp kayalıklarla Kapadokya–Ihlara rotasının en fotojenik duraklarından biridir.",
      en: "Formed inside a volcanic maar crater and fed by mineral thermal springs, Narlıgöl is a dramatic photo stop between Ihlara and Cappadocia.",
    },
    insiderTip: {
      tr: "Gölün kalp şeklini net görmek için güney yamacındaki seyir noktasına çık!",
      en: "Climb the southern rim viewpoint to capture the lake's distinct heart-shaped silhouette.",
    },
    tags: { tr: ["Krater Gölü", "Fotoğraf", "Termal"], en: ["Crater Lake", "Photography", "Thermal"] },
    mustSee: true,
  },
  {
    id: "aksaray-egri-minare",
    cityId: "aksaray",
    wikiQuery: "Egri Minare Aksaray",
    name: { tr: "Eğri Minare (Aksaray'ın Pisa Kulesi)", en: "Eğri Minare (Leaning Red Minaret)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 38.3742,
    lng: 34.0278,
    rating: 4.6,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 25,
    shortDesc: {
      tr: "1221–1236 yılları arasında kırmızı tuğladan yapılan, 27 derece eğikliğiyle ünlü Selçuklu simgesi.",
      en: "13th-century red-brick Seljuk minaret famous for its striking 27-degree lean—nicknamed Aksaray's Leaning Tower.",
    },
    description: {
      tr: "Anadolu Selçuklu Sultanı I. Alaeddin Keykubat döneminde yapılan Kızıl Minare, zemin oturması nedeniyle yana yatmış olup 800 yıldır Aksaray'ın en tanınmış simgesidir.",
      en: "Built under Seljuk Sultan Kayqubad I in the 1220s, this red-brick minaret has leaned dramatically for centuries without falling.",
    },
    insiderTip: {
      tr: "Gün batımında kırmızı tuğlalar turuncuya dönerken karşısındaki parktan en iyi açıyı yakalarsın.",
      en: "Photograph it from the small park across the street at sunset when the red brickwork glows.",
    },
    tags: { tr: ["Selçuklu", "Simge Yapı", "Ücretsiz"], en: ["Seljuk", "Landmark", "Free"] },
  },
  {
    id: "aksaray-guzelyurt-manastir",
    cityId: "aksaray",
    wikiQuery: "Guzelyurt Monastery Valley Aksaray",
    name: { tr: "Güzelyurt (Gelveri) ve Manastır Vadisi", en: "Güzelyurt Old Town & Monastery Valley" },
    category: "historical",
    neighborhood: "Güzelyurt",
    lat: 38.2781,
    lng: 34.3719,
    rating: 4.8,
    reviewCount: 3300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Küçük Kapadokya olarak bilinen tarihi taş konaklar, yeraltı şehirleri ve 50'den fazla kaya kiliseli vadi.",
      en: "Quiet 'Mini Cappadocia' boasting historic Greek-Ottoman stone mansions, underground cities, and a valley of 50+ rock churches.",
    },
    description: {
      tr: "Aziz Gregorius'un memleketi Güzelyurt, 19. yüzyıl kesme taş konakları, Kilise Camii ve hemen altındaki Manastır Vadisi ile Kapadokya'nın en otantik, turist kalabalığından uzak kasabasıdır.",
      en: "Birthplace of St. Gregory of Nazianzus, Güzelyurt charms visitors with stone mansions, the historic Church-Mosque, and tranquil Monastery Valley.",
    },
    insiderTip: {
      tr: "Ihlara Vadisi'nden sadece 10 dakika uzaklıkta; taş konaklardan birinde kahve içip yeraltı şehrini gez!",
      en: "Just 10 minutes from Ihlara Valley—wander the silent stone lanes and explore the local underground city.",
    },
    tags: { tr: ["Kapadokya", "Kaya Kiliseleri", "Taş Konaklar"], en: ["Cappadocia", "Rock Churches", "Stone Town"] },
  },
  {
    id: "aksaray-nora-antik-kenti",
    cityId: "aksaray",
    wikiQuery: "Nora Ancient City Aksaray",
    name: { tr: "Nora (Viranşehir) Antik Kenti", en: "Nora (Viranşehir) Ancient City" },
    category: "historical",
    neighborhood: "Helvadere",
    lat: 38.1986,
    lng: 34.1972,
    rating: 4.5,
    reviewCount: 1400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Hasan Dağı eteklerinde Roma-Bizans dönemi siyah bazalt taşından yapılmış gizemli kilise ve kale kalıntıları.",
      en: "Atmospheric black-basalt Roman and Byzantine ruins scattered dramatically across the foothills of Mount Hasan.",
    },
    description: {
      tr: "Tarihi İpek Yolu'nu koruyan askeri bir garnizon kenti olan Nora, siyah volkanik bazalt taşından yapılmış kemerli kiliseleri ve arkadaki karlı Hasan Dağı fonuyla eşsiz bir atmosfere sahiptir.",
      en: "Once a strategic mountain fortress on the Silk Road, Nora's dark volcanic stone churches stand silhouetted against snow-capped Mount Hasan.",
    },
    insiderTip: {
      tr: "Helvadere göleti ve Hasan Dağı rotasıyla birleştir; tamamen sakin ve fotoğrafik bir ören yeridir.",
      en: "Combine with Helvadere and Mount Hasan—you'll likely have the entire ancient basalt city to yourself.",
    },
    tags: { tr: ["Antik Kent", "Bizans", "Hasan Dağı"], en: ["Ancient City", "Byzantine", "Mount Hasan"] },
  },
  {
    id: "aksaray-muzesi",
    cityId: "aksaray",
    wikiQuery: "Aksaray Museum",
    name: { tr: "Aksaray Müzesi (Aşıklı Höyük ve Mumyalar)", en: "Aksaray Museum (10,000-Year-Old Aşıklı & Mummies)" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 38.3703,
    lng: 34.0186,
    rating: 4.6,
    reviewCount: 1900,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Dünyanın ilk beyin ameliyatı izinin bulunduğu 10.000 yıllık Aşıklı Höyük eserleri ve Ihlara'dan çıkarılan mumyalar.",
      en: "Houses 10,000-year-old Neolithic finds from Aşıklı Höyük (including early trepanation) and preserved Byzantine mummies from Ihlara.",
    },
    description: {
      tr: "Selçuklu kümbeti mimarisinden esinlenen binasıyla Aksaray Müzesi, Orta Anadolu'nun en eski yerleşimi Aşıklı Höyük'ten Acemhöyük fildişi eserlerine ve Ihlara mumyalarına kadar şaşırtıcı bir koleksiyon sunar.",
      en: "Inspired by Seljuk tomb architecture, the museum displays Neolithic Aşıklı Höyük relics, Assyrian ivory carvings, and rare Anatolian mummies.",
    },
    insiderTip: {
      tr: "Müzenin alt katındaki Ihlara mumyaları bölümü Türkiye'de çok az yerde görebileceğin ilginç bir koleksiyondur.",
      en: "Don't miss the downstairs mummy gallery showcasing naturally preserved medieval mummies from Ihlara Valley.",
    },
    tags: { tr: ["Müze", "Neolitik", "Mumya"], en: ["Museum", "Neolithic", "Mummies"] },
  },

  // KÜTAHYA (+6)
  {
    id: "kutahya-kalesi",
    cityId: "kutahya",
    wikiQuery: "Kutahya Castle",
    name: { tr: "Kütahya Kalesi (72 Burçlu Hisar ve Döner Gazino)", en: "Kütahya Castle & Panoramic Viewpoint" },
    category: "historical",
    neighborhood: "Maruf, Merkez",
    lat: 39.4203,
    lng: 29.9703,
    rating: 4.6,
    reviewCount: 6400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 23:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Bizans'tan Osmanlı'ya 72 burcuyla Türkiye'nin en büyük 3. kalesi; 360 derece şehir manzaralı döner seyir terası.",
      en: "Turkey's third-largest historic fortress with 72 bastions and a 360-degree revolving panoramic hilltop cafe.",
    },
    description: {
      tr: "5. yüzyıldan kalma temelleri ve Germiyanoğulları–Osmanlı eklemeleriyle Hisar Tepesi'ni taçlandıran Kütahya Kalesi, Evliya Çelebi'nin de övdüğü görkemli surlarıyla şehre tepeden bakar.",
      en: "Crowning Hisar Hill since the 5th century, Kütahya's massive 72-tower citadel offers sweeping views over the historic tile-making city.",
    },
    insiderTip: {
      tr: "Akşam gün batımında çıkıp 45 dakikada tam tur atan Döner Gazino'da Kütahya manzarasına karşı çay iç!",
      en: "Head up at sunset for tea in the slowly revolving hilltop cafe overlooking all of Kütahya.",
    },
    tags: { tr: ["Kale", "Manzara", "Ücretsiz"], en: ["Castle", "Panorama", "Free"] },
    mustSee: true,
  },
  {
    id: "kutahya-kossuth-evi",
    cityId: "kutahya",
    wikiQuery: "Kossuth House Museum Kutahya",
    name: { tr: "Macar Evi (Lajos Kossuth Müzesi)", en: "Kossuth House Museum (Hungarian Heritage)" },
    category: "museum",
    neighborhood: "Börekçiler, Merkez",
    lat: 39.4214,
    lng: 29.9789,
    rating: 4.7,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Macar özgürlük kahramanı Lajos Kossuth'un 1850–1851'de yaşayıp Macar anayasasını yazdığı tarihi Osmanlı konağı.",
      en: "18th-century Ottoman mansion where Hungarian freedom fighter Lajos Kossuth lived in exile (1850–51) and drafted Hungary's constitution.",
    },
    description: {
      tr: "Osmanlı'ya sığınan Macar lider Lajos Kossuth'un misafir edildiği iki katlı zarif konak, Türk-Macar dostluğunun en özel simgesi olup orijinal çalışma odasını ve dönemin eşyalarını sergiler.",
      en: "Preserving the study where exiled Hungarian statesman Lajos Kossuth wrote democratic reforms, this charming mansion celebrates Turkish–Hungarian friendship.",
    },
    insiderTip: {
      tr: "Germiyan Sokağı'na yürüyerek 3 dakikadır; giriş ücretsiz ve bahçesi çok huzurludur.",
      en: "Just a 3-minute walk from historic Germiyan Street—free entry with a peaceful courtyard garden.",
    },
    tags: { tr: ["Müze", "Osmanlı Konağı", "Tarih"], en: ["Museum", "Ottoman Mansion", "History"] },
  },
  {
    id: "kutahya-ulu-camii",
    cityId: "kutahya",
    wikiQuery: "Great Mosque of Kutahya",
    name: { tr: "Kütahya Ulu Camii (Yıldırım Bayezid)", en: "Kütahya Great Mosque (1410)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.4192,
    lng: 29.9767,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 30,
    shortDesc: {
      tr: "1410 yapımı erken Osmanlı şaheseri; Aizanoi'den getirilen antik mermer sütunlar ve eşsiz Kütahya çinili mihrap.",
      en: "1410 early Ottoman masterpiece blending ancient marble columns from Aizanoi with hand-painted Kütahya tilework.",
    },
    description: {
      tr: "Yıldırım Bayezid tarafından başlatılıp Çelebi Mehmed döneminde tamamlanan Ulu Camii, Mimar Sinan'ın da onardığı görkemli iç mekanı ve hemen yanındaki Çini Müzesi ile Kütahya'nın tarihi merkezidir.",
      en: "Begun by Sultan Bayezid I and later restored by master architect Sinan, this grand mosque anchors Kütahya's historic quarter.",
    },
    insiderTip: {
      tr: "Cami avlusunun hemen karşısındaki Çini Müzesi ve Arkeoloji Müzesi ile üçlü kültür turu yap!",
      en: "Steps from both the Tile Museum and Archaeology Museum—combine all three in one effortless walk.",
    },
    tags: { tr: ["Osmanlı", "Cami", "Çini"], en: ["Ottoman", "Mosque", "Tiles"] },
  },
  {
    id: "kutahya-dumlupinar-sehitligi",
    cityId: "kutahya",
    wikiQuery: "Dumlupinar Martyrs Memorial Kutahya",
    name: { tr: "Dumlupınar Şehitliği ve Zafertepe Anıtı", en: "Dumlupınar Martyrs' Memorial (1922)" },
    category: "historical",
    neighborhood: "Dumlupınar",
    lat: 38.8542,
    lng: 29.9781,
    rating: 4.9,
    reviewCount: 5200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "30 Ağustos 1922 Başkomutanlık Meydan Muharebesi'nin kazanıldığı kutsal topraklar ve anıtsal şehitlik.",
      en: "Monumental memorial honoring the decisive August 30, 1922 Battle of Dumlupınar that secured Turkish independence.",
    },
    description: {
      tr: "Kurtuluş Savaşı'nın kaderini belirleyen Büyük Taarruz'un zaferle sonuçlandığı Dumlupınar'da yer alan şehitlik; Üç Komutan Anıtı, Milis Anıtı ve baba-oğul heykeliyle derin bir tarih yolculuğu sunar.",
      en: "Marking the decisive 1922 victory of the Turkish War of Independence, this moving hilltop memorial features sculptures and a battlefield panorama.",
    },
    insiderTip: {
      tr: "Afyon–Uşak–Kütahya güzergahında seyahat ediyorsan mutlaka 45 dakikalık anlamlı bir mola ver.",
      en: "A deeply moving 45-minute stop if you are road-tripping between Afyonkarahisar, Kütahya, and Uşak.",
    },
    tags: { tr: ["30 Ağustos", "Anıt", "Tarih"], en: ["Monument", "History", "Memorial"] },
  },
  {
    id: "kutahya-frig-vadisi",
    cityId: "kutahya",
    wikiQuery: "Phrygian Valley Kutahya",
    name: { tr: "Kütahya Frig Vadisi (İnli ve Yenice Çiftliği)", en: "Kütahya Phrygian Valley & Rock Caves" },
    category: "nature",
    neighborhood: "Sabuncupınar / Ovacık",
    lat: 39.5056,
    lng: 30.2208,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "3000 yıllık Frig kaya anıtları, peri bacaları, Deliktaş Kalesi ve 506 km'lik Frig Yolu'nun en sakin etabı.",
      en: "3,000-year-old Phrygian rock fortresses, carved cliff chambers, and tranquil hiking trails along the Phrygian Way.",
    },
    description: {
      tr: "Kütahya–Eskişehir arasındaki geniş tüf vadisinde uzanan Kütahya Frig Vadisi; İnli Köyü'nün çok katlı kaya evleri, Deliktaş Kalesi ve çam ormanlarıyla yürüyüşçülerin gizli cennetidir.",
      en: "Stretching between Kütahya and Eskişehir, this quiet section of the Phrygian Valley hides multi-story rock dwellings and ancient cliff citadels.",
    },
    insiderTip: {
      tr: "Yürüyüş ayakkabısı giy; İnli Köyü'ndeki kayaya oyulmuş şapel ve mağara odalarını mutlaka keşfet.",
      en: "Wear sturdy shoes and explore the rock-carved chapels and cliff chambers around İnli village.",
    },
    tags: { tr: ["Frig Vadisi", "Yürüyüş", "Kaya Evleri"], en: ["Phrygian Valley", "Hiking", "Rock Dwellings"] },
  },
  {
    id: "kutahya-domanic-ormanlari",
    cityId: "kutahya",
    wikiQuery: "Domanic Forests Kutahya",
    name: { tr: "Domaniç Ormanları ve Hayme Ana Türbesi", en: "Domaniç Beech Forests & Hayme Ana Tomb" },
    category: "nature",
    neighborhood: "Domaniç",
    lat: 39.8017,
    lng: 29.6094,
    rating: 4.8,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Osmanlı'nın kurulduğu yaylalar, sonbaharda renk şölenine dönen kayın ormanları ve Ertuğrul Gazi'nin annesi Hayme Ana Türbesi.",
      en: "Lush Ottoman-birthplace highlands, glowing autumn beech forests, and the historic tomb of Hayme Ana (mother of Ertuğrul Gazi).",
    },
    description: {
      tr: "Kayı Boyu'nun yazlık yaylası olan Domaniç, Topuk Yaylası Tabiat Parkı, dev kayın ağaçları ve Çarşamba Köyü'ndeki Hayme Ana Türbesi ile tarih ve doğayı bir araya getirir.",
      en: "Summer highlands of the early Ottoman Kayı tribe, combining towering beech forests with the historic shrine of Hayme Ana.",
    },
    insiderTip: {
      tr: "Ekim–Kasım aylarında İnegöl–Domaniç arasındaki kayın ormanı yolu Türkiye'nin en güzel sonbahar sürüş rotalarından biridir!",
      en: "In October–November, the Domaniç–İnegöl beech forest road is one of Turkey's most breathtaking autumn drives.",
    },
    tags: { tr: ["Orman", "Osmanlı Tarihi", "Sonbahar"], en: ["Forest", "Ottoman History", "Autumn"] },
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
