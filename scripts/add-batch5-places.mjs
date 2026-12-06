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
  // SAMSUN (+6)
  {
    id: "samsun-amisos-tepesi",
    cityId: "samsun",
    wikiQuery: "Amisos Hill Samsun",
    name: { tr: "Amisos Tepesi ve Teleferik", en: "Amisos Hill & Cable Car" },
    category: "historical",
    neighborhood: "İlkadım",
    lat: 41.3189,
    lng: 36.3198,
    rating: 4.6,
    reviewCount: 7400,
    priceLevel: "budget",
    entryFee: { tr: "Tepe ücretsiz, teleferik ekonomik", en: "Hill free, cable car budget" },
    hours: "09:00 - 22:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "MÖ 3. yüzyıl Pontus Krallığı tümülüs mezarları, Karadeniz panoraması ve Batıpark'tan çıkan teleferik.",
      en: "3rd-century BC Pontic royal burial mounds reached by cable car with sweeping Black Sea views.",
    },
    description: {
      tr: "Antik Amisos kentinin kurulduğu tepe üzerinde yer alan iki büyük tümülüs mezar ve seyir terasları, sahilden kalkan teleferikle kolayca ulaşılan Samsun'un en güzel manzara noktasıdır.",
      en: "Crowning the site of ancient Amisos, this hilltop park pairs ancient royal tumuli with panoramic terraces overlooking the Black Sea.",
    },
    insiderTip: {
      tr: "Batıpark'tan teleferikle çıkıp gün batımında çay iç; hemen aşağıda Amazon Köyü de görülebilir.",
      en: "Ride the cable car up from Batıpark before sunset for golden views over the coast.",
    },
    tags: { tr: ["Teleferik", "Tümülüs", "Manzara"], en: ["Cable Car", "Ancient", "Views"] },
    mustSee: true,
  },
  {
    id: "samsun-sahinkaya-kanyonu",
    cityId: "samsun",
    wikiQuery: "Sahinkaya Canyon Vezirkopru Samsun",
    name: { tr: "Şahinkaya Kanyonu Tabiat Parkı", en: "Şahinkaya Canyon Nature Park" },
    category: "nature",
    neighborhood: "Vezirköprü",
    lat: 41.2581,
    lng: 35.4258,
    rating: 4.8,
    reviewCount: 4800,
    priceLevel: "budget",
    entryFee: { tr: "Tekne turu ekonomik", en: "Boat tour budget" },
    hours: "09:00 - 18:30",
    durationMinutes: 120,
    shortDesc: {
      tr: "Kızılırmak'ın en dar ve derin geçidi; 450 metrelik dik kanyon duvarları arasında turkuaz tekne turu.",
      en: "Turkey's second-largest water canyon with 450m sheer limestone cliffs and emerald boat tours.",
    },
    description: {
      tr: "Altınkaya Baraj Gölü üzerinde 2,5 km boyunca uzanan Şahinkaya Kanyonu, suyun iki yanında yükselen devasa kayalıkları ve tekne turlarıyla Karadeniz'in gizli doğa harikasıdır.",
      en: "Stretching 2.5 km along Altınkaya Reservoir, Şahinkaya Canyon impresses visitors with towering cliff walls and serene emerald boat cruises.",
    },
    insiderTip: {
      tr: "Kanyon içindeki tekne turuna mutlaka katıl; bahar ve yaz aylarında su rengi muhteşem turkuaz olur.",
      en: "Take the 45-minute canyon boat cruise—the turquoise water against sheer cliffs is breathtaking.",
    },
    tags: { tr: ["Kanyon", "Tekne Turu", "Doğa"], en: ["Canyon", "Boat Tour", "Nature"] },
    mustSee: true,
  },
  {
    id: "samsun-gazi-muzesi",
    cityId: "samsun",
    wikiQuery: "Gazi Museum Samsun",
    name: { tr: "Gazi Müzesi (Mantıka Palas)", en: "Gazi Museum (Mantıka Palas)" },
    category: "museum",
    neighborhood: "İlkadım",
    lat: 41.2923,
    lng: 36.3324,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Atatürk'ün 19 Mayıs 1919'da Samsun'a çıktığında kaldığı tarihi otel; kişisel eşyaları ve balmumu heykeller.",
      en: "Historic 1902 hotel where Atatürk stayed upon landing in Samsun on May 19, 1919.",
    },
    description: {
      tr: "1902 yapımı tarihi Mantıka Palas binasında yer alan Gazi Müzesi, Atatürk'ün çalışma odasını, yatak odasını ve Milli Mücadele'nin ilk günlerine ait orijinal belgeleri korur.",
      en: "Preserves Atatürk's study, bedroom, personal belongings, and original documents from the launch of Turkey's War of Independence.",
    },
    insiderTip: {
      tr: "Onur Anıtı'na 5 dakika yürüme mesafesinde; ücretsiz girişli ve çok özenli bir müze.",
      en: "A 5-minute walk from the Honor Monument—free entry and thoughtfully curated.",
    },
    tags: { tr: ["Müze", "Atatürk", "Tarih"], en: ["Museum", "Atatürk", "History"] },
  },
  {
    id: "samsun-arkeoloji-muzesi",
    cityId: "samsun",
    wikiQuery: "Samsun Archaeology Museum",
    name: { tr: "Samsun Müzesi (Amisos Hazinesi & Mozaikler)", en: "Samsun Museum (Amisos Treasure & Mosaics)" },
    category: "museum",
    neighborhood: "İlkadım",
    lat: 41.2902,
    lng: 36.3396,
    rating: 4.8,
    reviewCount: 2900,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Altın Amisos Hazinesi, görkemli Roma dönemi Akhilleus mozaiği ve Karadeniz arkeoloji koleksiyonu.",
      en: "Modern coastal museum housing the golden Amisos Treasure and exquisite Roman Achilles mosaics.",
    },
    description: {
      tr: "Yeni modern binasında hizmet veren Samsun Müzesi, Amisos Tümülüsü'nden çıkan altın taç ve takıları, devasa Roma mozaiklerini ve Tunç Çağı eserlerini sergiler.",
      en: "Displays the intricate gold crown and jewelry of the Amisos Treasure alongside massive Roman floor mosaics and Bronze Age artifacts.",
    },
    insiderTip: {
      tr: "Amisos Hazinesi salonundaki altın bilezik ve taç işçiliği gerçekten göz kamaştırıcı; sakın atlama.",
      en: "Don't miss the golden Amisos Treasure gallery and the detailed Roman mosaic hall.",
    },
    tags: { tr: ["Müze", "Arkeoloji", "Mozaik"], en: ["Museum", "Archaeology", "Mosaics"] },
  },
  {
    id: "samsun-kabaceviz-selalesi",
    cityId: "samsun",
    wikiQuery: "Kabaceviz Waterfall Samsun",
    name: { tr: "Kabaceviz Şelaleleri", en: "Kabaceviz Waterfalls" },
    category: "nature",
    neighborhood: "Tekkeköy",
    lat: 41.1586,
    lng: 36.5317,
    rating: 4.6,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 90,
    shortDesc: {
      tr: "Tekkeköy ormanları içinde 60 metre yükseklikten 3 kademede dökülen serin doğa kaçamağı.",
      en: "Three-tiered 60-meter forest waterfalls tucked inside Tekkeköy's lush green valley.",
    },
    description: {
      tr: "Samsun merkezine 32 km uzaklıktaki Kabaceviz Şelaleleri, kayın ve kestane ormanları içinde yürüyüş, fotoğraf ve piknik için en sevilen doğal kaçış noktasıdır.",
      en: "Just 32 km from downtown Samsun, Kabaceviz offers peaceful forest trails leading to three cascading waterfalls.",
    },
    insiderTip: {
      tr: "İlkbaharda su debisi çok gür olur; kaygan taşlar için yürüyüş ayakkabısı giy.",
      en: "Water flow peaks in spring—wear grippy hiking shoes for the mossy forest path.",
    },
    tags: { tr: ["Şelale", "Orman", "Doğa"], en: ["Waterfall", "Forest", "Nature"] },
  },
  {
    id: "samsun-tekkekoy-magaralari",
    cityId: "samsun",
    wikiQuery: "Tekkekoy Caves Samsun",
    name: { tr: "Tekkeköy Mağaraları Arkeoloji Vadisi", en: "Tekkeköy Caves Archaeological Valley" },
    category: "historical",
    neighborhood: "Tekkeköy",
    lat: 41.2016,
    lng: 36.4581,
    rating: 4.5,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Karadeniz'de insan yaşamının ilk izlerini (MÖ 60.000) barındıran kaya sığınakları ve imitasyon müze.",
      en: "Prehistoric rock shelters marking the earliest human settlements on the Black Sea coast (60,000 BC).",
    },
    description: {
      tr: "Paleolitik, Mezolitik ve Tunç Çağı kalıntılarına ev sahipliği yapan vadi, Türkiye'nin ilk imitasyon müzesi ve restore edilmiş tarihi Rum evleriyle açık hava arkeoloji parkıdır.",
      en: "Open-air archaeological park featuring Paleolithic cliff caves, prehistoric life dioramas, and restored historic wooden houses.",
    },
    insiderTip: {
      tr: "Kabaceviz Şelaleleri yolunun üzerinde; ikisini aynı yarım günde birleştirmek çok kolay.",
      en: "Right on the road to Kabaceviz Waterfalls—easy to visit both in one morning.",
    },
    tags: { tr: ["Mağara", "Tarih Öncesi", "Arkeoloji"], en: ["Caves", "Prehistoric", "Archaeology"] },
  },

  // RİZE (+6)
  {
    id: "rize-palovit-selalesi",
    cityId: "rize",
    wikiQuery: "Palovit Waterfall Rize",
    name: { tr: "Palovit Şelalesi", en: "Palovit Waterfall" },
    category: "nature",
    neighborhood: "Çamlıhemşin",
    lat: 40.9461,
    lng: 41.0114,
    rating: 4.8,
    reviewCount: 7200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Kaçkar Dağları Milli Parkı'nın en yüksek debili şelalesi; 15 metreden gürül gürül dökülen zümrüt orman harikası.",
      en: "Kaçkar National Park's most powerful waterfall, thundering 15 meters down into a mossy emerald ravine.",
    },
    description: {
      tr: "Zilkale'den yalnızca 15 dakika ileride yer alan Palovit Şelalesi, gür sesi, yoğun serpintisi ve çevresindeki bakir Karadeniz yağmur ormanıyla büyüleyicidir.",
      en: "Just 15 minutes past Zilkale, Palovit Waterfall roars through dense temperate rainforest with refreshing mist and dramatic moss-draped cliffs.",
    },
    insiderTip: {
      tr: "Zilkale → Şenyuva Köprüsü → Palovit Şelalesi üçlüsünü Fırtına Vadisi'nde aynı gün yap!",
      en: "Combine Zilkale, Şenyuva Bridge, and Palovit Waterfall into one epic Fırtına Valley loop.",
    },
    tags: { tr: ["Şelale", "Kaçkar", "Orman"], en: ["Waterfall", "Kaçkar", "Rainforest"] },
    mustSee: true,
  },
  {
    id: "rize-gito-yaylasi",
    cityId: "rize",
    wikiQuery: "Gito Plateau Rize",
    name: { tr: "Gito Yaylası ve Bulut Denizi", en: "Gito Plateau & Sea of Clouds" },
    category: "nature",
    neighborhood: "Çamlıhemşin",
    lat: 40.9169,
    lng: 40.9636,
    rating: 4.9,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "2.070 metre rakımda ahşap yayla evleri, bulutların üstünde salıncaklar ve Kaçkar zirveleri manzarası.",
      en: "2,070m alpine plateau famous for traditional timber chalets, cloud-sea swings, and dramatic Kaçkar peaks.",
    },
    description: {
      tr: "Çat Vadisi'ne tepeden bakan Gito Yaylası, sislerin vadiyi doldurduğu anlarda ayaklarının altında uzanan eşsiz bulut deniziyle Rize'nin en fotojenik yaylalarından biridir.",
      en: "Perched high above Çat Valley, Gito Plateau rewards travelers with sweeping seas of clouds, wooden highland homes, and fresh mountain air.",
    },
    insiderTip: {
      tr: "Yol yüksek araç gerektirir; Çamlıhemşin'den yerel yayla transferine binip gün batımına yakın çık.",
      en: "The mountain road is steep—book a local transfer from Çamlıhemşin and stay for sunset above the clouds.",
    },
    tags: { tr: ["Yayla", "Bulut Denizi", "Kaçkar"], en: ["Plateau", "Sea of Clouds", "Alps"] },
    mustSee: true,
  },
  {
    id: "rize-senyuva-koprusu",
    cityId: "rize",
    wikiQuery: "Senyuva Bridge Cinciva Rize",
    name: { tr: "Şenyuva (Çinçiva) Tarihi Taş Köprüsü", en: "Şenyuva (Çinçiva) Historic Stone Bridge" },
    category: "historical",
    neighborhood: "Çamlıhemşin",
    lat: 40.9949,
    lng: 40.9859,
    rating: 4.8,
    reviewCount: 6500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "1696 yapımı Fırtına Deresi'nin en eski ve en zarif tek kemerli Osmanlı taş köprüsü.",
      en: "Fırtına Valley's oldest (1696) single-arch Ottoman stone bridge, framed by riverside timber cafes.",
    },
    description: {
      tr: "40 metre uzunluğundaki tek gözlü kemeriyle Fırtına Deresi'nin üstünde zarifçe yükselen Şenyuva Köprüsü, çevresindeki tarihi konaklar ve meşhur Çinçiva kahvesiyle vadinin simgesidir.",
      en: "Arching gracefully over the rushing Fırtına River since 1696, Şenyuva Bridge is surrounded by historic Hemşin mansions and cozy riverside cafes.",
    },
    insiderTip: {
      tr: "Köprünün hemen başındaki tarihi kahvede muhlama (kuymak) ve taze demlenmiş Rize çayı molası ver.",
      en: "Stop at the historic riverside cafe right beside the bridge for hot muhlama cheese fondue and Rize tea.",
    },
    tags: { tr: ["Taş Köprü", "Fırtına Vadisi", "Fotoğraf"], en: ["Stone Bridge", "Valley", "Photography"] },
  },
  {
    id: "rize-botanik-bahcesi",
    cityId: "rize",
    wikiQuery: "Ziraat Tea Garden Rize",
    name: { tr: "Ziraat Çay Bahçesi (Botanik Park)", en: "Rize Ziraat Botanical Tea Garden" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 41.0209,
    lng: 40.5067,
    rating: 4.7,
    reviewCount: 8300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 22:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Yemyeşil çay terasları arasında Rize'yi ve Karadeniz'i kuş bakışı izlerken en taze çayı içebileceğin tepe.",
      en: "Hilltop botanical tea garden overlooking Rize and the Black Sea, serving the freshest local tea straight from the source.",
    },
    description: {
      tr: "1924'te Türkiye'de çay tarımının öncüsü Zihni Derin'in fidanlık olarak kurduğu bu botanik bahçe, basamak basamak uzanan çay tarlaları ve eşsiz deniz manzarasıyla Rize merkezinin kalbidir.",
      en: "Founded in 1924 as Turkey's pioneering tea nursery, this terraced hillside garden offers panoramic sea views and freshly brewed Rize tea.",
    },
    insiderTip: {
      tr: "ÇAYKUR satış noktasından piyasada zor bulunan organik beyaz çay ve özel harman Rize çayı alabilirsin.",
      en: "Pick up rare Turkish white tea and single-origin Rize blends from the official ÇAYKUR shop on site.",
    },
    tags: { tr: ["Çay Bahçesi", "Manzara", "Kültür"], en: ["Tea Garden", "Views", "Culture"] },
  },
  {
    id: "rize-kalesi",
    cityId: "rize",
    wikiQuery: "Rize Castle",
    name: { tr: "Rize Kalesi", en: "Rize Castle" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 41.0221,
    lng: 40.5112,
    rating: 4.5,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 22:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "6. yüzyıl Bizans döneminden kalma surlar ve Rize şehir merkezini kucaklayan çay bahçesi.",
      en: "6th-century Byzantine hilltop fortress overlooking Rize's harbor and tea-covered mountains.",
    },
    description: {
      tr: "Şehir merkezinin hemen güneybatısında 150 metre yükseklikte konumlanan Rize Kalesi, restore edilmiş burçları ve akşam ışıkları altında huzurlu çay bahçesiyle keyifli bir duraktır.",
      en: "Standing 150 meters above central Rize, this Byzantine-era citadel offers restored ramparts and sunset views over the Black Sea.",
    },
    insiderTip: {
      tr: "Ziraat Çay Bahçesi ile çok yakın; ikisini akşamüstü kısa bir şehir turunda birleştir.",
      en: "Just minutes from Ziraat Tea Garden—easy to visit both on a late-afternoon loop.",
    },
    tags: { tr: ["Kale", "Manzara", "Tarih"], en: ["Castle", "Views", "History"] },
  },
  {
    id: "rize-elevit-yaylasi",
    cityId: "rize",
    wikiQuery: "Elevit Plateau Rize",
    name: { tr: "Elevit Yaylası", en: "Elevit Plateau" },
    category: "nature",
    neighborhood: "Çamlıhemşin",
    lat: 40.8614,
    lng: 41.0036,
    rating: 4.8,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "1.884 metre rakımda geleneksel taş-ahşap Hemşin evleri, berrak yayla deresi ve sakin Kaçkar vadisi.",
      en: "Authentic 1,884m Hemşin alpine village straddling a crystal-clear glacial stream in the Kaçkar Mountains.",
    },
    description: {
      tr: "Çat Vadisi'nin derinliklerinde yer alan Elevit, turistik kalabalıktan uzak otantik yayla mimarisi, yemyeşil meraları ve yaz aylarında yapılan horon şenlikleriyle gerçek Karadeniz ruhunu yaşatır.",
      en: "Deep in Çat Valley, Elevit preserves traditional stone-and-timber highland architecture, grazing meadows, and tranquil mountain trails far from crowds.",
    },
    insiderTip: {
      tr: "Ağustos ortasındaki geleneksel Elevit Yayla Şenlikleri'ne denk gelirsen tulum eşliğinde horon izleyebilirsin.",
      en: "In mid-August, the traditional highland festival brings bagpipe (tulum) music and horon folk dances to the valley.",
    },
    tags: { tr: ["Yayla", "Kaçkar", "Otantik"], en: ["Plateau", "Kaçkar", "Authentic"] },
  },

  // ARTVİN (+6)
  {
    id: "artvin-mençuna-selalesi",
    cityId: "artvin",
    wikiQuery: "Mencuna Waterfall Artvin",
    name: { tr: "Mençuna Şelalesi ve Çifte Köprü", en: "Mençuna Waterfall & Twin Bridges" },
    category: "nature",
    neighborhood: "Arhavi",
    lat: 41.2469,
    lng: 41.3917,
    rating: 4.8,
    reviewCount: 5200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Kamilet Vadisi'nde 90 metre yükseklikten dökülen görkemli şelale ve girişindeki 18. yüzyıl ikiz taş köprü.",
      en: "Dramatic 90-meter waterfall in Kamilet Valley paired with iconic 18th-century Ottoman twin stone bridges.",
    },
    description: {
      tr: "Arhavi'nin yemyeşil Kamilet Vadisi'nde yer alan Mençuna Şelalesi'ne 25 dakikalık orman patikası yürüyüşüyle ulaşılır; yol üzerindeki Çifte Köprü Karadeniz'in en ünlü fotoğraf noktalarındandır.",
      en: "Reached via a scenic 25-minute forest trail past the historic Ottoman Twin Bridges, Mençuna plunges 90 meters down sheer jungle-like cliffs.",
    },
    insiderTip: {
      tr: "Şelale dibindeki serpintiye yaklaşmak için hafif su geçirmez bir üstlük ve kaymaz ayakkabı giy.",
      en: "Wear grippy shoes for the forest steps and pause at the Twin Bridges on your way into the valley.",
    },
    tags: { tr: ["Şelale", "Taş Köprü", "Trekking"], en: ["Waterfall", "Stone Bridge", "Hiking"] },
    mustSee: true,
  },
  {
    id: "artvin-macahel",
    cityId: "artvin",
    wikiQuery: "Macahel Camili Artvin",
    name: { tr: "Macahel (Camili Biyosfer Rezervi)", en: "Macahel (UNESCO Biosphere Reserve)" },
    category: "nature",
    neighborhood: "Borçka",
    lat: 41.4824,
    lng: 41.9288,
    rating: 4.9,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 180,
    shortDesc: {
      tr: "Türkiye'nin UNESCO tarafından tescillenen ilk ve tek Biyosfer Rezervi; bakir yaşlı ormanlar, ahşap camiler ve Kafkas arısı balı.",
      en: "Turkey's only UNESCO Biosphere Reserve—ancient temperate rainforests, carved wooden mosques, and pure Caucasian honey.",
    },
    description: {
      tr: "Gürcistan sınırındaki 6 köyden oluşan Macahel vadisi, el değmemiş yağmur ormanları, Maral Şelalesi ve 1855 yapımı ahşap Camili Camii ile doğanın en saf halini sunar.",
      en: "Tucked on the Georgian border, Macahel's six mountain villages safeguard old-growth forests, Maral Waterfall, and ornate 19th-century wooden mosques.",
    },
    insiderTip: {
      tr: "Vadideki köylerden saf Kafkas arısı kestane balı tat ve Maral Şelalesi yürüyüşünü programa ekle.",
      en: "Taste pure Caucasian-bee chestnut honey from village producers and hike to nearby Maral Waterfall.",
    },
    tags: { tr: ["UNESCO", "Biyosfer", "Orman"], en: ["UNESCO", "Biosphere", "Rainforest"] },
    mustSee: true,
  },
  {
    id: "artvin-atatepe",
    cityId: "artvin",
    wikiQuery: "Atatepe Artvin",
    name: { tr: "Atatepe (Dünyanın En Büyük Atatürk Heykeli)", en: "Atatepe Panoramic Hill" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 41.1844,
    lng: 41.8321,
    rating: 4.8,
    reviewCount: 4600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 23:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "22 metrelik anıtsal Atatürk heykeli ve Çoruh Vadisi ile Artvin şehrine tepeden bakan seyir terası.",
      en: "Hilltop park with a 22-meter Atatürk monument and sweeping views over Artvin and the Çoruh Valley.",
    },
    description: {
      tr: "Artvin şehir merkezine hakim zirvede yer alan Atatepe, 22 metre yüksekliğinde ve 60 ton ağırlığındaki Atatürk heykeli ile tüm şehri ve Çoruh baraj gölünü ayaklar altına serer.",
      en: "Crowning the ridge above central Artvin, Atatepe offers dramatic mountain-and-river views alongside a monumental 22-meter bronze statue.",
    },
    insiderTip: {
      tr: "Gün batımında Çoruh Vadisi'ndeki ışık oyunları ve şehir ışıkları buradan muhteşem görünür.",
      en: "Visit at sunset to watch the steep mountainside city of Artvin light up below.",
    },
    tags: { tr: ["Manzara", "Anıt", "Seyir Terası"], en: ["Views", "Monument", "Overlook"] },
  },
  {
    id: "artvin-cehennem-deresi",
    cityId: "artvin",
    wikiQuery: "Cehennem Deresi Canyon Artvin",
    name: { tr: "Cehennem Deresi Kanyonu", en: "Cehennem Deresi (Hell's Creek) Canyon" },
    category: "nature",
    neighborhood: "Ardanuç",
    lat: 41.1326,
    lng: 42.0256,
    rating: 4.6,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Dünyanın en dar ve derin kanyonlarından biri; 200 metrelik dik duvarlar arasında tek kişinin geçebildiği kaya koridoru.",
      en: "One of the world's narrowest canyons, squeezing between 200-meter vertical rock walls in Ardanuç.",
    },
    description: {
      tr: "Ardanuç yolunda yer alan 500 metre uzunluğundaki kanyon, yer yer yalnızca 2 metreye kadar daralan devasa kaya duvarları ve ahşap yürüyüş platformlarıyla adrenalin dolu bir duraktır.",
      en: "Stretching 500 meters along the Ardanuç road, this dramatic slot canyon narrows to just a couple of meters between towering limestone cliffs.",
    },
    insiderTip: {
      tr: "Ardanuç'taki tarihi Gevhernik Kalesi ile aynı güzergahta; kaymaz tabanlı ayakkabı giy.",
      en: "Right on the road to Ardanuç—wear sturdy shoes and pair it with nearby Gevhernik Castle.",
    },
    tags: { tr: ["Kanyon", "Macera", "Doğa"], en: ["Canyon", "Adventure", "Nature"] },
  },
  {
    id: "artvin-hatila-vadisi",
    cityId: "artvin",
    wikiQuery: "Hatila Valley Glass Terrace Artvin",
    name: { tr: "Hatila Vadisi Milli Parkı ve Cam Seyir Terası", en: "Hatila Valley & Glass Skywalk" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 41.1825,
    lng: 41.7458,
    rating: 4.7,
    reviewCount: 5100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Vadi tabanından 220 metre yüksekte boşluğa uzanan Türkiye'nin en yüksek cam seyir teraslarından biri.",
      en: "Thrilling glass skywalk jutting out 220 meters above the lush Hatila Valley National Park.",
    },
    description: {
      tr: "Artvin merkezine yalnızca 12 km uzaklıktaki Hatila Vadisi Milli Parkı, 500'den fazla bitki türüne ev sahipliği yapar ve 15 metre boşluğa uzanan cam terasıyla nefes kesen bir deneyim sunar.",
      en: "Just 12 km from Artvin, Hatila Valley shelters over 500 plant species and features a 15-meter cantilevered glass skywalk high above the canyon floor.",
    },
    insiderTip: {
      tr: "Yükseklik korkun yoksa cam terasın ucunda bulutların vadi içinden süzülüşünü izlemek harika bir his!",
      en: "Step out to the glass tip on a misty morning to feel like you're floating above the clouds.",
    },
    tags: { tr: ["Cam Teras", "Milli Park", "Adrenalin"], en: ["Glass Skywalk", "National Park", "Views"] },
  },
  {
    id: "artvin-ishani-manastiri",
    cityId: "artvin",
    wikiQuery: "Ishkhan Monastery Artvin",
    name: { tr: "İşhan Kilisesi (Orta Çağ Gürcü Manastırı)", en: "İşhan Monastery Church" },
    category: "historical",
    neighborhood: "Yusufeli",
    lat: 40.7812,
    lng: 41.7714,
    rating: 4.8,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "9-11. yüzyıldan kalma renkli taş kabartmaları, 11. yüzyıl kubbe freskleri ve görkemli dağ manzarasıyla başyapıt.",
      en: "11th-century medieval cathedral famed for vivid dome frescoes, carved stone reliefs, and dramatic alpine views.",
    },
    description: {
      tr: "Yusufeli'nin yüksek yamaçlarında yer alan İşhan Kilisesi, restore edilmiş görkemli kubbesi, canlı renklerini koruyan freskleri ve sütunlu apsis mimarisiyle Doğu Karadeniz'in en önemli Orta Çağ eserlerindendir.",
      en: "Perched high in the Yusufeli mountains, İşhan preserves colorful medieval frescoes, intricate stone carvings, and a soaring domed basilica.",
    },
    insiderTip: {
      tr: "Tortum Şelalesi - Artvin güzergahında kısa bir sapmayla ulaşılabilir; kubbe içi freskleri mutlaka incele.",
      en: "An easy detour along the Tortum–Artvin scenic drive—look up to admire the vibrant dome frescoes.",
    },
    tags: { tr: ["Orta Çağ", "Manastır", "Fresk"], en: ["Medieval", "Monastery", "Frescoes"] },
  },

  // KARS (+6)
  {
    id: "kars-cildir-golu",
    cityId: "kars",
    wikiQuery: "Lake Cildir Kars winter",
    name: { tr: "Çıldır Gölü (Buz Üstü Kızak & Sarı Balık)", en: "Lake Çıldır (Frozen Lake & Horse Sleighs)" },
    category: "nature",
    neighborhood: "Arpaçay / Çıldır",
    lat: 41.0456,
    lng: 43.2558,
    rating: 4.8,
    reviewCount: 8400,
    priceLevel: "free",
    entryFee: { tr: "Göl ücretsiz, kızak ücretli", en: "Lake free, sleighs extra" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Kışın tamamen donan 123 km²'lik göl üzerinde atlı kızak turu, Eskimo usulü balık avı ve sarı balık ziyafeti.",
      en: "High-altitude lake that freezes solid in winter for horse-drawn sleigh rides and ice-fished yellow carp.",
    },
    description: {
      tr: "1.959 metre rakımdaki Çıldır Gölü, Doğu Ekspresi yolcularının en büyük hayalidir; kışın 80 cm kalınlığa ulaşan buz tabakası üzerinde yürümek ve göl kenarında taze sarı balık yemek eşsizdir.",
      en: "A highlight of Turkey's Eastern Express winter route, Lake Çıldır freezes up to 80 cm thick from January to March, hosting sleigh rides and lakeside fish restaurants.",
    },
    insiderTip: {
      tr: "Buz üstü kızak için Ocak ortası – Mart başı en garanti dönemdir; yazın da serin göl manzarası harikadır.",
      en: "Mid-January to early March is prime frozen-lake season; dress in thermal layers against the crisp wind.",
    },
    tags: { tr: ["Doğu Ekspresi", "Göl", "Kış"], en: ["Eastern Express", "Lake", "Winter"] },
    mustSee: true,
  },
  {
    id: "kars-sarikamis",
    cityId: "kars",
    wikiQuery: "Sarikamis Ski Resort Kars",
    name: { tr: "Sarıkamış Kayak Merkezi (Kristal Kar)", en: "Sarıkamış Ski Resort (Crystal Snow)" },
    category: "nature",
    neighborhood: "Sarıkamış",
    lat: 40.3125,
    lng: 42.5964,
    rating: 4.8,
    reviewCount: 6200,
    priceLevel: "moderate",
    entryFee: { tr: "Skipass ücretli", en: "Lift pass required" },
    hours: "09:00 - 16:30",
    durationMinutes: 240,
    shortDesc: {
      tr: "Alpler'den sonra yalnızca burada bulunan kristal toz kar ve sarıçam ormanları içinde rüzgarsız kayak pistleri.",
      en: "World-rare crystal powder snow and wind-sheltered ski runs winding through fragrant Scots pine forests.",
    },
    description: {
      tr: "2.634 metre rakımlı Cıbıltepe'de sarıçam ormanları arasında uzanan Sarıkamış pistleri, nem oranı düşük kristal karı sayesinde Türkiye'nin en kaliteli kayak deneyimini sunar.",
      en: "Set at 2,634m amid dense Scots pine forests, Sarıkamış is prized for its dry, sparkling crystal snow found elsewhere only in the Alps.",
    },
    insiderTip: {
      tr: "Kayak yapmasan bile telesiyejle zirveye çıkıp sarıçam ormanları arasında sıcak sahlep içmek harika!",
      en: "Even non-skiers can ride the chairlift to the summit cafe for hot salep among snow-laden pines.",
    },
    tags: { tr: ["Kayak", "Kristal Kar", "Sarıçam"], en: ["Skiing", "Crystal Snow", "Pine Forest"] },
    mustSee: true,
  },
  {
    id: "kars-katerina-kosku",
    cityId: "kars",
    wikiQuery: "Katerina Pavilion Sarikamis",
    name: { tr: "Katerina Av Köşkü", en: "Katerina Hunting Lodge" },
    category: "historical",
    neighborhood: "Sarıkamış",
    lat: 40.3267,
    lng: 42.5872,
    rating: 4.6,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 40,
    shortDesc: {
      tr: "1896'da Rus Çarı II. Nikolay tarafından sarıçam ormanı içine çivi kullanılmadan yaptırılan masalsı ahşap köşk.",
      en: "1896 nail-free Baltic timber hunting lodge built for Russian Tsar Nicholas II amid pine forests.",
    },
    description: {
      tr: "Baltık mimarisiyle tek bir çivi kullanılmadan birbirine geçme çam kütüklerinden inşa edilen köşk, karlar altındaki masalsı görüntüsüyle Sarıkamış'ın en çok fotoğraflanan tarihi yapısıdır.",
      en: "Constructed in 1896 from interlocking pine logs without a single nail, this atmospheric Baltic-style lodge looks straight out of a winter fairytale.",
    },
    insiderTip: {
      tr: "Sarıkamış Kayak Merkezi'ne 5 dakika mesafede; özellikle karlı sabahlarda fotoğraf için harika ışık verir.",
      en: "Just 5 minutes from Sarıkamış Ski Resort—magical to photograph on crisp snowy mornings.",
    },
    tags: { tr: ["Baltık Mimarisi", "Tarihi", "Fotoğraf"], en: ["Baltic Architecture", "Historical", "Photography"] },
  },
  {
    id: "kars-fethiye-camii",
    cityId: "kars",
    wikiQuery: "Fethiye Mosque Kars Alexander Nevsky",
    name: { tr: "Fethiye Camii (Eski Aleksandr Nevski Katedrali)", en: "Fethiye Mosque (Former Cathedral)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.6012,
    lng: 43.0953,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 35,
    shortDesc: {
      tr: "19. yüzyıl sonu Rus Baltık mimarisinin siyah bazalt taşlı anıtsal katedrali, bugün cami olarak kullanılıyor.",
      en: "Monumental late-19th-century black-basalt Russian Baltic cathedral now serving as a serene mosque.",
    },
    description: {
      tr: "1898'de Rus yönetimi döneminde siyah bazalt taşından inşa edilen yapı, 1985'te minareler eklenerek camiye dönüştürülmüş olup Kars'ın çok katmanlı mimari tarihinin en çarpıcı örneğidir.",
      en: "Built in 1898 in dark volcanic basalt, this striking former cathedral reflects Kars's unique 19th-century Baltic architectural heritage.",
    },
    insiderTip: {
      tr: "Kars şehir merkezindeki Baltık taş evleri yürüyüş rotasına mutlaka ekle; akşam ışıklandırması çok güzeldir.",
      en: "Include it on your walking tour of Kars's 19th-century Baltic stone avenues.",
    },
    tags: { tr: ["Baltık Mimarisi", "Tarih", "Mimari"], en: ["Baltic", "History", "Architecture"] },
  },
  {
    id: "kars-peynir-muzesi",
    cityId: "kars",
    wikiQuery: "Kars Cheese Museum Bogatepe",
    name: { tr: "Kars Peynir Müzesi (Süvari Tabyası)", en: "Kars Cheese Museum" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 40.6149,
    lng: 43.0942,
    rating: 4.8,
    reviewCount: 3400,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:30",
    durationMinutes: 50,
    shortDesc: {
      tr: "1734 yapımı tarihi Süvari Tabyası içinde dünyanın en büyük tematik peynir müzesi; gravyer ve kaşarın hikayesi.",
      en: "World's largest thematic cheese museum inside a 1734 stone bastion, celebrating Kars Gruyère and aged kaşar.",
    },
    description: {
      tr: "Tarihi taş tabya içinde kurulan müzede Kars'ın 1.600 endemik çiçekli yaylalarından sofralara uzanan gravyer ve eski kaşar yapım süreci, mandıra canlandırmaları ve tadım alanlarıyla anlatılır.",
      en: "Set inside an 18th-century stone fortress bastion, interactive galleries trace how Kars's wildflower meadows produce Turkey's finest Gruyère and aged kaşar cheeses.",
    },
    insiderTip: {
      tr: "Müze gezisi sonrası şehir merkezindeki mandıralardan taze Kars gravyeri ve eski kaşar almayı unutma!",
      en: "After the museum, pick up vacuum-packed Kars Gruyère and aged kaşar from downtown dairies.",
    },
    tags: { tr: ["Peynir Müzesi", "Gastronomi", "Müze"], en: ["Cheese Museum", "Gastronomy", "Museum"] },
  },
  {
    id: "kars-kafkas-cephesi-muzesi",
    cityId: "kars",
    wikiQuery: "Kanli Tabya Kars",
    name: { tr: "Kafkas Cephesi Harp Tarihi Müzesi (Kanlı Tabya)", en: "Caucasus Front War History Museum" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 40.5944,
    lng: 43.0847,
    rating: 4.8,
    reviewCount: 4300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "1803 yapımı Kanlı Tabya'da ses, ışık ve interaktif canlandırmalarla Kafkas Cephesi ve Sarıkamış destanı.",
      en: "Immersive multimedia war history museum inside the 1803 Kanlı Tabya bastion, plus Kazım Karabekir's train car.",
    },
    description: {
      tr: "1828, 1855 ve 1877-78 savaşlarına tanıklık eden tarihi Kanlı Tabya binası, bugün Türkiye'nin en etkileyici interaktif harp müzelerinden biri olup bahçesinde Kazım Karabekir Paşa'nın tarihi vagonunu sergiler.",
      en: "Housed in a historic 1803 stone bastion, this acclaimed museum uses soundscapes and dioramas to tell the story of the Caucasus Front.",
    },
    insiderTip: {
      tr: "Bahçedeki Beyaz Vagon'u (Kazım Karabekir'in 1921'de kullandığı tarihi vagon) mutlaka gör.",
      en: "Don't miss the historic 'White Train Car' displayed in the museum courtyard.",
    },
    tags: { tr: ["Müze", "Tarih", "Tabya"], en: ["Museum", "History", "Fortress"] },
  },

  // AYDIN (+6)
  {
    id: "aydin-dilek-yarimadasi",
    cityId: "aydin",
    wikiQuery: "Dilek Peninsula National Park Kusadasi",
    name: { tr: "Dilek Yarımadası Milli Parkı ve Zeus Mağarası", en: "Dilek Peninsula National Park & Zeus Cave" },
    category: "nature",
    neighborhood: "Güzelçamlı, Kuşadası",
    lat: 37.6948,
    lng: 27.1476,
    rating: 4.8,
    reviewCount: 15200,
    priceLevel: "budget",
    entryFee: { tr: "Milli park girişi", en: "National park entry" },
    hours: "08:00 - 19:30",
    durationMinutes: 180,
    shortDesc: {
      tr: "İçmeler, Aydınlık, Kavaklıburun ve Karasu koylarının cam gibi turkuaz suları ve buz gibi Zeus Mağarası.",
      en: "Four crystal-clear Aegean coves backed by wild pine canyons, plus the icy turquoise Zeus Cave right outside the gate.",
    },
    description: {
      tr: "Akdeniz'den Karadeniz'e Anadolu'nun neredeyse tüm bitki örtüsünü barındıran Dilek Yarımadası, berrak koyları, kanyon yürüyüş parkurları ve hemen girişindeki mitolojik Zeus Mağarası ile Ege'nin cennetidir.",
      en: "One of the Aegean's richest biodiversity reserves, pairing four pristine pebble-and-sand beaches with mountain trekking trails and the legendary Zeus Cave.",
    },
    insiderTip: {
      tr: "Yazın araç kontenjanı erken dolabiliyor; sabah 09:00 öncesi girip en sakin koy olan Kavaklıburun veya Karasu'ya geç.",
      en: "Enter before 09:00 AM in summer to beat the vehicle cap and head straight to Kavaklıburun or Karasu cove.",
    },
    tags: { tr: ["Milli Park", "Plaj", "Mağara"], en: ["National Park", "Beaches", "Cave"] },
    mustSee: true,
  },
  {
    id: "aydin-priene",
    cityId: "aydin",
    wikiQuery: "Priene ancient city Aydin",
    name: { tr: "Priene Antik Kenti", en: "Priene Ancient City" },
    category: "historical",
    neighborhood: "Güllübahçe, Söke",
    lat: 37.6596,
    lng: 27.2977,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "moderate",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Izgara şehir planının dünyadaki ilk örneklerinden biri; 370 m sarp kayalığın eteğinde Athena Tapınağı ve antik tiyatro.",
      en: "Masterpiece of ancient Hippodamian grid city planning, featuring the iconic Temple of Athena and intact theater.",
    },
    description: {
      tr: "MÖ 4. yüzyılda Büyük İskender'in de desteklediği Athena Tapınağı, mükemmel korunmuş 5.000 kişilik tiyatrosu ve çam ağaçları arasındaki mermer sokaklarıyla Priene, Ege'nin en huzurlu antik kentidir.",
      en: "Set beneath a dramatic sheer cliff overlooking the Meander plain, Priene boasts a remarkably preserved Hellenistic theater, bouleuterion, and Athena Temple columns.",
    },
    insiderTip: {
      tr: "Priene → Milet → Didyma üçlüsünü tek bir tam günlük antik İyonya rotasında birleştir!",
      en: "Combine Priene, Miletus, and Didyma into one unforgettable Ionian antiquity day trip.",
    },
    tags: { tr: ["İyonya", "Antik Kent", "UNESCO"], en: ["Ionia", "Ancient City", "UNESCO"] },
    mustSee: true,
  },
  {
    id: "aydin-milet",
    cityId: "aydin",
    wikiQuery: "Miletus Theater Aydin",
    name: { tr: "Milet Antik Kenti ve İlyas Bey Külliyesi", en: "Miletus Ancient City & Theater" },
    category: "historical",
    neighborhood: "Balat, Didim",
    lat: 37.5309,
    lng: 27.2782,
    rating: 4.7,
    reviewCount: 4600,
    priceLevel: "moderate",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Filozoflar Thales, Anaksimandros ve Anaksimenes'in doğduğu antik liman kenti ve 15.000 kişilik dev Roma tiyatrosu.",
      en: "Birthplace of Western philosophy (Thales of Miletus) with a monumental 15,000-seat Roman theater.",
    },
    description: {
      tr: "Antik çağın en büyük bilim ve denizcilik merkezlerinden Milet, ayakta duran dev tiyatrosu, Faustina Hamamı ve hemen yanındaki 1404 yapımı zarif İlyas Bey Camii ile eşsizdir.",
      en: "Once a powerhouse of ancient science and maritime trade, Miletus showcases a towering stone theater, Faustina Baths, and the nearby 1404 İlyas Bey Mosque.",
    },
    insiderTip: {
      tr: "Tiyatronun en üst sırasına çıkıp bir zamanlar Ege Denizi olan Büyük Menderes Ovası'nı izle.",
      en: "Climb to the top gallery of the theater to gaze across the fertile plain that was once Miletus's bustling harbor.",
    },
    tags: { tr: ["Felsefe", "Antik Tiyatro", "İyonya"], en: ["Philosophy", "Ancient Theater", "Ionia"] },
  },
  {
    id: "aydin-guvercinada",
    cityId: "aydin",
    wikiQuery: "Pigeon Island Kusadasi",
    name: { tr: "Güvercinada Kalesi (Kuşadası)", en: "Pigeon Island (Güvercinada) Castle" },
    category: "historical",
    neighborhood: "Kuşadası",
    lat: 37.8635,
    lng: 27.2478,
    rating: 4.7,
    reviewCount: 16400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 22:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Kuşadası'nın simgesi, ince bir dalgakıranla karaya bağlı Bizans-Osmanlı ada kalesi ve gün batımı yürüyüşü.",
      en: "Kuşadası's iconic causeway-linked island fortress offering breezy sunset strolls and Aegean harbor views.",
    },
    description: {
      tr: "Barbaros Hayreddin Paşa tarafından güçlendirilen iç kale ve 19. yüzyılda eklenen surlarıyla Güvercinada, UNESCO Geçici Listesi'nde yer alan Kuşadası'nın en sevilen akşam yürüyüş rotasıdır.",
      en: "Linked to downtown Kuşadası by a scenic stone causeway, this UNESCO-tentative island castle features lush gardens, maritime exhibits, and golden-hour views.",
    },
    insiderTip: {
      tr: "Gün batımından 30 dakika önce dalgakırandan yürüyerek adaya geç; kruvaziyer limanı ve gün batımı nefis görünür.",
      en: "Walk out along the causeway 30 minutes before sunset for the best harbor views in Kuşadası.",
    },
    tags: { tr: ["Kale", "Ada", "Gün Batımı"], en: ["Castle", "Island", "Sunset"] },
  },
  {
    id: "aydin-bafa-golu",
    cityId: "aydin",
    wikiQuery: "Lake Bafa Herakleia",
    name: { tr: "Bafa Gölü ve Herakleia Antik Kenti", en: "Lake Bafa & Ancient Herakleia" },
    category: "nature",
    neighborhood: "Kapıkırı / Söke - Milas",
    lat: 37.5015,
    lng: 27.5262,
    rating: 4.7,
    reviewCount: 4900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Beşparmak (Latmos) Dağları'nın dev granit kayaları, göl içindeki Bizans manastır adaları ve zeytinlikler.",
      en: "Tranquil lake framed by dramatic Latmos granite peaks, ancient Herakleia ruins, and Byzantine island monasteries.",
    },
    description: {
      tr: "Eskiden Ege Denizi'nin bir körfezi olan Bafa Gölü, kıyısındaki Kapıkırı Köyü'nün içine dağılmış Athena Tapınağı kalıntıları, göl ortasındaki manastır adaları ve kuş cennetiyle masalsıdır.",
      en: "Once a gulf of the Aegean Sea, Lake Bafa blends olive-shaded lakeside villages with ancient marble ruins and dramatic granite mountains.",
    },
    insiderTip: {
      tr: "Göl kıyısındaki aile işletmelerinde taze yılan balığı veya göl manzaralı köy kahvaltısı yapabilirsin.",
      en: "Enjoy a peaceful lakeside village breakfast in Kapıkırı surrounded by 2,400-year-old marble ruins.",
    },
    tags: { tr: ["Göl", "Antik Kent", "Doğa"], en: ["Lake", "Ancient", "Nature"] },
  },
  {
    id: "aydin-tralleis",
    cityId: "aydin",
    wikiQuery: "Tralleis ancient city Aydin",
    name: { tr: "Tralleis Antik Kenti (Üç Gözler)", en: "Tralleis Ancient City (Three Eyes)" },
    category: "historical",
    neighborhood: "Efeler",
    lat: 37.8617,
    lng: 27.8358,
    rating: 4.6,
    reviewCount: 2300,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Ayasofya'nın mimarı Anthemius'un doğduğu antik kent ve Aydın'ın simgesi anıtsal 'Üç Gözler' gymnasium kemerleri.",
      en: "Hometown of Hagia Sophia's architect Anthemius, famed for its towering triple-arched 'Three Eyes' gymnasium.",
    },
    description: {
      tr: "Aydın şehir merkezinin hemen kuzeyindeki platoda yer alan Tralleis, 2. yüzyıldan kalma devasa kemerli gymnasium yapısı (Üç Gözler) ve antik stadyumuyla dikkat çeker.",
      en: "Perched on a plateau just above downtown Aydın, Tralleis preserves the monumental 2nd-century 'Üç Gözler' Roman gymnasium arches.",
    },
    insiderTip: {
      tr: "Dünyanın bilinen en eski notalı şarkısı 'Seikilos Ağıtı' bu kentten çıkmıştır; kazı sonrası Aydın Arkeoloji Müzesi'ni de gez.",
      en: "Fun fact: the world's oldest surviving complete musical composition (Seikilos Epitaph) was discovered right here!",
    },
    tags: { tr: ["Antik Kent", "Roma", "Tarih"], en: ["Ancient City", "Roman", "History"] },
  },

  // BALIKESİR (+6)
  {
    id: "balikesir-seytan-sofrasi",
    cityId: "balikesir",
    wikiQuery: "Seytan Sofrasi Ayvalik",
    name: { tr: "Şeytan Sofrası (Ayvalık)", en: "Devil's Feast (Şeytan Sofrası)" },
    category: "nature",
    neighborhood: "Ayvalık",
    lat: 39.2775,
    lng: 26.6478,
    rating: 4.6,
    reviewCount: 14800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik araç/giriş ücreti", en: "Budget entry fee" },
    hours: "08:00 - 22:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Ayvalık'ın 22 adasını ve Midilli'yi panoramik gören, Ege'nin en ünlü gün batımı seyir tepesi.",
      en: "Ayvalık's legendary lava-rock hilltop overlooking 22 Aegean islands and Lesbos—Turkey's most famous sunset spot.",
    },
    description: {
      tr: "Eski bir lav birikintisi üzerinde sofra şeklini andıran zirvede yer alan Şeytan Sofrası, Sarımsaklı Plajı'ndan Cunda Adası'na kadar tüm Kuzey Ege kıyılarını tek kareye sığdırır.",
      en: "Atop a dramatic volcanic ridge, Şeytan Sofrası delivers unobstructed 360-degree views across Ayvalık's archipelago and Sarımsaklı Beach.",
    },
    insiderTip: {
      tr: "Gün batımından en az 45 dakika önce git ki ön sırada yer kapabilesin; akşamüstü rüzgarı serin olur.",
      en: "Arrive 45 minutes before sunset to claim a front-row spot, and bring a light jacket for the evening breeze.",
    },
    tags: { tr: ["Gün Batımı", "Manzara", "Ayvalık"], en: ["Sunset", "Views", "Ayvalık"] },
    mustSee: true,
  },
  {
    id: "balikesir-sarimsakli-plaji",
    cityId: "balikesir",
    wikiQuery: "Sarimsakli Beach Ayvalik",
    name: { tr: "Sarımsaklı Plajı ve Badavut", en: "Sarımsaklı & Badavut Beaches" },
    category: "nature",
    neighborhood: "Küçükköy, Ayvalık",
    lat: 39.2662,
    lng: 26.6661,
    rating: 4.6,
    reviewCount: 11200,
    priceLevel: "free",
    entryFee: { tr: "Halk plajı ücretsiz", en: "Public beach free" },
    hours: "24 saat / 24/7",
    durationMinutes: 180,
    shortDesc: {
      tr: "7 kilometre boyunca uzanan ince altın kumlu sahil ve Kuzey Ege'nin tertemiz serin suları.",
      en: "7 km ribbon of fine golden sand and crystal-clear, refreshingly cool Northern Aegean water.",
    },
    description: {
      tr: "Dünya Sağlık Örgütü standartlarında ince kumu ve berrak deniziyle ünlü Sarımsaklı, hemen yanındaki daha sakin Badavut Koyu ile birlikte Kuzey Ege'nin en popüler deniz durağıdır.",
      en: "Famed for its ultra-fine golden sand and clear turquoise sea, Sarımsaklı stretches 7 km right beside the quieter Badavut Cove.",
    },
    insiderTip: {
      tr: "Daha sakin ve dalgasız bir deniz arıyorsan Sarımsaklı'nın hemen ucundaki Badavut Plajı'nı tercih et.",
      en: "For calmer, less crowded waters, head just past the main strip to Badavut Beach.",
    },
    tags: { tr: ["Plaj", "Deniz", "Ege"], en: ["Beach", "Sea", "Aegean"] },
  },
  {
    id: "balikesir-kus-cenneti",
    cityId: "balikesir",
    wikiQuery: "Manyas Bird Paradise National Park",
    name: { tr: "Kuşcenneti (Manyas) Milli Parkı", en: "Manyas Bird Paradise National Park" },
    category: "nature",
    neighborhood: "Bandırma",
    lat: 40.2364,
    lng: 28.0442,
    rating: 4.6,
    reviewCount: 3100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:30 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Avrupa Konseyi A Sınıfı Diplomalı, 266 kuş türüne ve pelikan kolonilerine ev sahipliği yapan sulak alan.",
      en: "Council of Europe-awarded wetland sanctuary hosting 266 bird species, Dalmatian pelicans, and observation towers.",
    },
    description: {
      tr: "Manyas Gölü'nün kuzeydoğu kıyısındaki söğüt ormanlarında her yıl milyonlarca göçmen kuş konaklar; 18 metrelik gözlem kulesi ve canlı kamera sistemiyle kuşları rahatsız etmeden izleyebilirsin.",
      en: "Each year millions of migratory birds nest in the flooded willow groves of Lake Manyas—view them up close from the 18-meter wooden watchtower.",
    },
    insiderTip: {
      tr: "Kuş gözlemi için en zengin dönem Nisan – Haziran arasıdır; yanına dürbün almayı unutma.",
      en: "April to June is peak nesting season—bring binoculars for the wooden observation tower.",
    },
    tags: { tr: ["Milli Park", "Kuş Gözlemi", "Doğa"], en: ["National Park", "Birdwatching", "Nature"] },
  },
  {
    id: "balikesir-antandros",
    cityId: "balikesir",
    wikiQuery: "Antandros ancient city Altinoluk",
    name: { tr: "Antandros Antik Kenti (Roma Villası)", en: "Antandros Ancient City (Roman Villa)" },
    category: "historical",
    neighborhood: "Altınoluk, Edremit",
    lat: 39.5703,
    lng: 26.7834,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Kazdağları eteklerinde Roma'nın kurucusu Aeneas'ın gemilerini inşa ettiği antik kent ve muhteşem mozaikli Roma villası.",
      en: "Legendary port where Aeneas built the ships that founded Rome, featuring a stunning terraced Roman mosaic villa.",
    },
    description: {
      tr: "Edremit Körfezi'ne bakan yamaçta kazıları süren Antandros, renkli taban mozaikleri, duvar freskleri ve antik yerden ısıtma sistemli yamaç villasıyla 'Kuzey Ege'nin Efes'i' olarak anılır.",
      en: "Overlooking Edremit Gulf on Mount Ida's foothills, Antandros showcases vivid Roman floor mosaics, wall frescoes, and an ancient hypocaust heating system.",
    },
    insiderTip: {
      tr: "Kazı ekibinin koruma çatısı altındaki Yamaç Ev mozaiklerini mutlaka gör; Altınoluk sahiline 5 dk mesafede.",
      en: "Don't miss the sheltered Roman Terrace Villa mosaics—just 5 minutes from Altınoluk beach.",
    },
    tags: { tr: ["Roma", "Mozaik", "Mitoloji"], en: ["Roman", "Mosaics", "Mythology"] },
  },
  {
    id: "balikesir-ayvalik-sokaklari",
    cityId: "balikesir",
    wikiQuery: "Ayvalik historic stone houses Macaron",
    name: { tr: "Ayvalık Macaron Mahallesi ve Saatli Camii", en: "Ayvalık Macaron Quarter & Historic Alleys" },
    category: "culture",
    neighborhood: "Ayvalık",
    lat: 39.3189,
    lng: 26.6956,
    rating: 4.8,
    reviewCount: 6700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 90,
    shortDesc: {
      tr: "Sarımsak taşından neo-klasik Rum konakları, antika dükkanları, üçüncü nesil kahveciler ve Saatli Camii.",
      en: "Neoclassical pink-stone mansions, antique shops, specialty coffee roasters, and historic Saatli Mosque.",
    },
    description: {
      tr: "UNESCO Geçici Listesi'ndeki Ayvalık Endüstriyel Peyzajı'nın kalbi Macaron Mahallesi, sarımsak taşı söveli tarihi evleri, dar sokakları ve özgün sanat atölyeleriyle yürüyerek keşfedilesi bir açık hava müzesidir.",
      en: "The artistic heart of UNESCO-tentative Ayvalık, lined with 19th-century neoclassical stone houses, vintage boutiques, and sunny courtyard cafes.",
    },
    insiderTip: {
      tr: "Barbaros Caddesi ve Macaron'da yürürken lor tatlısı + sakızlı dondurma ve meşhur Ayvalık tostu dene.",
      en: "Treat yourself to warm lor curd pastry with mastic ice cream while wandering Macaron's stone alleys.",
    },
    tags: { tr: ["Eski Şehir", "Mimari", "Kafe"], en: ["Old Town", "Architecture", "Cafes"] },
  },
  {
    id: "balikesir-avsa-marmara-adasi",
    cityId: "balikesir",
    wikiQuery: "Marmara Island Balikesir",
    name: { tr: "Marmara Adası ve Antik Mermer Ocakları", en: "Marmara Island & Ancient Marble Quarries" },
    category: "nature",
    neighborhood: "Marmara",
    lat: 40.6256,
    lng: 27.6194,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz (feribot ücretli)", en: "Free (ferry ticket)" },
    hours: "24 saat / 24/7",
    durationMinutes: 180,
    shortDesc: {
      tr: "Marmara Denizi'ne adını veren beyaz mermer adası, Saraylar Açık Hava Müzesi ve çam kokulu bakir koylar.",
      en: "The marble island that gave the Sea of Marmara its name, with open-air Roman quarries and pine-fringed coves.",
    },
    description: {
      tr: "Ayasofya'dan Roma saraylarına kadar antik dünyanın beyaz mermerini sağlayan Marmara Adası, bugün sakin Çınarlı ve Aba koyları ile Saraylar Açık Hava Mermer Müzesi'yle huzurlu bir ada kaçamağıdır.",
      en: "Supplier of white marble to Hagia Sophia and Roman temples, Marmara Island pairs tranquil pine-ringed coves with an open-air ancient sculpture museum in Saraylar.",
    },
    insiderTip: {
      tr: "Erdek'ten arabalı feribotla kolayca geçebilirsin; Çınarlı Köyü'nün asırlık çınarları altında kahve iç.",
      en: "Take the car ferry from Erdek and unwind beneath the giant plane trees of Çınarlı village.",
    },
    tags: { tr: ["Ada", "Mermer", "Koylar"], en: ["Island", "Marble", "Coves"] },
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
        if (thumb) return { imageUrl: thumb, imageCredit: "Wikimedia Commons" };
      }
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
