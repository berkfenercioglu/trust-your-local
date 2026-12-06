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
  // ADANA (+6)
  {
    id: "adana-varda-koprusu",
    cityId: "adana",
    wikiQuery: "Varda Viaduct Adana",
    name: { tr: "Varda (Alman) Köprüsü", en: "Varda Viaduct (German Bridge)" },
    category: "historical",
    neighborhood: "Hacıkırı, Karaisalı",
    lat: 37.2633,
    lng: 34.9768,
    rating: 4.8,
    reviewCount: 11800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "1912'de inşa edilen 99 metre yüksekliğindeki taş kemerli demiryolu viyadüğü; James Bond Skyfall'un çekildiği yer.",
      en: "99-meter-high 1912 stone railway viaduct famed from James Bond's Skyfall opening chase.",
    },
    description: {
      tr: "İstanbul-Bağdat-Hicaz demiryolu hattı için Alman mühendislerce 1912'de yapılan Varda Köprüsü, 172 metre uzunluğu ve derin kanyon üzerindeki 11 taş kemeriyle büyüleyici bir mühendislik harikasıdır.",
      en: "Built in 1912 along the Berlin-Baghdad railway, this 172-meter stone viaduct spans a dramatic gorge with eleven soaring arches.",
    },
    insiderTip: {
      tr: "Seyir terasından tren geçiş saatine denk gelirsen efsane fotoğraf yakalarsın; hemen yakınındaki Kapıkaya Kanyonu ile birleştir.",
      en: "Time your visit for a passing train across the arches, and pair it with nearby Kapıkaya Canyon.",
    },
    tags: { tr: ["Viyadük", "Tarihi", "Fotoğraf"], en: ["Viaduct", "Historical", "Photography"] },
    mustSee: true,
  },
  {
    id: "adana-buyuk-saat",
    cityId: "adana",
    wikiQuery: "Buyuk Saat Adana",
    name: { tr: "Büyük Saat Kulesi ve Tarihi Kazancılar Çarşısı", en: "Büyük Saat Clock Tower & Kazancılar Bazaar" },
    category: "culture",
    neighborhood: "Seyhan",
    lat: 36.9844,
    lng: 35.3292,
    rating: 4.7,
    reviewCount: 9200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "32 metrelik Türkiye'nin en uzun saat kulesi ve çevresindeki tarihi bakırcılar, baharatçılar ve kebapçılar.",
      en: "Turkey's tallest clock tower (32m) anchoring Adana's bustling historic bazaar and kebab alleys.",
    },
    description: {
      tr: "1882'de tamamlanan Büyük Saat Kulesi, eski Adana'nın kalbinde yer alır; etrafındaki Kazancılar Çarşısı ve Yağ Camii sokakları kentin en otantik esnaf ve lezzet merkezidir.",
      en: "Completed in 1882, Büyük Saat anchors Old Adana's lively bazaar streets packed with spice stalls, coppersmiths, and legendary kebab houses.",
    },
    insiderTip: {
      tr: "Sabah erken saatlerde Kazancılar Çarşısı'nda ciğer veya öğlen gerçek Adana kebabı + şalgam molası ver.",
      en: "Stop by Kazancılar Bazaar for an authentic Adana kebab and chilled şalgam turnip juice.",
    },
    tags: { tr: ["Çarşı", "Saat Kulesi", "Lezzet"], en: ["Bazaar", "Clock Tower", "Food"] },
    mustSee: true,
  },
  {
    id: "adana-sinema-muzesi",
    cityId: "adana",
    wikiQuery: "Adana Cinema Museum",
    name: { tr: "Adana Sinema Müzesi", en: "Adana Cinema Museum" },
    category: "museum",
    neighborhood: "Tepebağ, Seyhan",
    lat: 36.9859,
    lng: 35.3324,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 45,
    shortDesc: {
      tr: "Seyhan Nehri kıyısında tarihi Adana konağında Türk sineması, Yılmaz Güney ve Altın Koza arşivi.",
      en: "Historic riverside mansion celebrating Turkish cinema, vintage posters, and Adana's Golden Boll Film Festival.",
    },
    description: {
      tr: "19. yüzyıl Adana evinde kurulan müze, Yılmaz Güney, Şener Şen, Orhan Kemal ve Muzaffer İzgü gibi Adanalı sanatçıların kişisel eşyalarını, film afişlerini ve eski kameraları sergiler.",
      en: "Housed in a restored 19th-century mansion by the Seyhan River, displaying classic film posters, vintage cameras, and tributes to Adana's cinema legends.",
    },
    insiderTip: {
      tr: "Hemen yanındaki Atatürk Evi Müzesi ile birlikte Seyhan Nehri boyunca yürüyerek gezebilirsin.",
      en: "Combine with the adjacent Atatürk House Museum on a scenic stroll along the Seyhan River.",
    },
    tags: { tr: ["Sinema", "Müze", "Kültür"], en: ["Cinema", "Museum", "Culture"] },
  },
  {
    id: "adana-kapikaya-kanyonu",
    cityId: "adana",
    wikiQuery: "Kapikaya Canyon Adana",
    name: { tr: "Kapıkaya Kanyonu", en: "Kapıkaya Canyon" },
    category: "nature",
    neighborhood: "Karaisalı",
    lat: 37.2485,
    lng: 35.0267,
    rating: 4.7,
    reviewCount: 5900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Çakıt Suyu'nun oyduğu 200 metrelik dik kayalıklar arasında 7 km'lik güvenli doğa yürüyüşü parkuru.",
      en: "Dramatic 200-meter-deep limestone canyon with a scenic 7 km riverside trekking trail.",
    },
    description: {
      tr: "Varda Köprüsü'ne çok yakın konumdaki Kapıkaya Kanyonu, zakkum ve çınar ağaçları arasında uzanan yürüyüş yolu, asma köprüsü ve berrak deresiyle Adana'nın en sevilen doğa rotasıdır.",
      en: "Just minutes from Varda Viaduct, Kapıkaya Canyon offers an accessible cliffside walking path shaded by plane trees and oleander above turquoise waters.",
    },
    insiderTip: {
      tr: "İlkbahar ve sonbahar yürüyüş için en ideal dönem; kaymaz yürüyüş ayakkabısı ve bol su al.",
      en: "Best hiked in spring or autumn—bring sturdy walking shoes and plenty of water.",
    },
    tags: { tr: ["Kanyon", "Trekking", "Doğa"], en: ["Canyon", "Trekking", "Nature"] },
  },
  {
    id: "adana-anavarza",
    cityId: "adana",
    wikiQuery: "Anazarbus Adana",
    name: { tr: "Anavarza Antik Kenti ve Kalesi", en: "Anazarbus (Anavarza) Ancient City" },
    category: "historical",
    neighborhood: "Kozan",
    lat: 37.2464,
    lng: 35.8994,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "UNESCO Geçici Listesi'ndeki dev Roma zafer takı, 34 metre genişliğinde antik cadde ve sarp kaya kalesi.",
      en: "UNESCO-tentative Roman metropolis featuring a monumental triumphal arch, grand colonnaded avenue, and cliff-top castle.",
    },
    description: {
      tr: "Çukurova'nın ortasında yükselen dev bir kaya kütlesinin eteğine kurulu Anavarza, Anadolu'nun ilk duble antik caddesi, su kemerleri ve görkemli 3 kapılı Zafer Takı ile etkileyicidir.",
      en: "Rising from the fertile Çukurova plain, ancient Anazarbus boasts a massive triple-arched Roman gate, aqueducts, and a dramatic hilltop citadel.",
    },
    insiderTip: {
      tr: "Zafer Takı gün batımında altın renge bürünür; fotoğraf için öğleden sonra geç saatleri tercih et.",
      en: "Visit in late afternoon when golden sunlight illuminates the triple-arched Roman Triumphal Gate.",
    },
    tags: { tr: ["Roma", "Antik Kent", "UNESCO"], en: ["Roman", "Ancient City", "UNESCO"] },
  },
  {
    id: "adana-yilankale",
    cityId: "adana",
    wikiQuery: "Yilankale Adana",
    name: { tr: "Yılankale (Şahmeran Kalesi)", en: "Yılankale (Snake Castle)" },
    category: "historical",
    neighborhood: "Ceyhan",
    lat: 37.0145,
    lng: 35.7478,
    rating: 4.6,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Çukurova'ya hakim sarp tepe üzerindeki 12. yüzyıl Orta Çağ kalesi; Şahmeran efsanesinin mekanı.",
      en: "Dramatic 12th-century hilltop crusader fortress linked to the Anatolian legend of Şahmeran.",
    },
    description: {
      tr: "İpek Yolu'nu kontrol etmek için dik bir kayalık üzerine 8 yuvarlak burçla inşa edilen Yılankale, Çukurova ovasına ve Ceyhan Nehri'ne 360 derece hakim manzarasıyla büyüleyicidir.",
      en: "Built atop a sheer rocky crag with eight round towers to guard the Silk Road, Yılankale offers 360-degree views across the Çukurova plain.",
    },
    insiderTip: {
      tr: "Tepeye çıkan taş patika biraz diktir; spor ayakkabı giy ve rüzgarlı havalarda şapkanı sıkı tut.",
      en: "Wear sneakers for the steep stone climb—the panoramic view from the upper ramparts is well worth it.",
    },
    tags: { tr: ["Kale", "Efsane", "Manzara"], en: ["Castle", "Legend", "Views"] },
  },

  // MERSİN (+6)
  {
    id: "mersin-mamure-kalesi",
    cityId: "mersin",
    wikiQuery: "Mamure Castle Anamur",
    name: { tr: "Mamure Kalesi (Anamur)", en: "Mamure Castle (Anamur)" },
    category: "historical",
    neighborhood: "Anamur",
    lat: 36.0808,
    lng: 32.8942,
    rating: 4.8,
    reviewCount: 6100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Akdeniz kıyılarına sıfır, 39 burçlu, hendekli ve Türkiye'nin en iyi korunmuş Orta Çağ kalelerinden biri.",
      en: "Spectacular seaside medieval fortress with 39 towers and a moat right on the Mediterranean shore.",
    },
    description: {
      tr: "3. yüzyılda Romalılarca temeli atılan, Karamanoğulları ve Osmanlılarca büyütülen Mamure Kalesi, 23.500 m² alanı, camisi ve denize inen surlarıyla Akdeniz'in en görkemli kalesidir.",
      en: "Originally founded by Romans and expanded by the Karamanids and Ottomans, Mamure Castle is one of Turkey's largest and best-preserved coastal fortresses.",
    },
    insiderTip: {
      tr: "Kalenin batı burcuna çıkıp Akdeniz'e bakan surları ve muz bahçelerini aynı karede fotoğrafla.",
      en: "Climb the western battlements for stunning shots of the castle walls meeting the turquoise Mediterranean.",
    },
    tags: { tr: ["Kale", "Akdeniz", "Tarihi"], en: ["Castle", "Mediterranean", "Historical"] },
    mustSee: true,
  },
  {
    id: "mersin-kanlidivane",
    cityId: "mersin",
    wikiQuery: "Kanlidivane Mersin",
    name: { tr: "Kanlıdivane Antik Kenti", en: "Kanlıdivane Ancient City" },
    category: "historical",
    neighborhood: "Erdemli",
    lat: 36.5245,
    lng: 34.1794,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 18:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "60 metre derinliğinde dev bir obruğun çevresine kurulmuş antik Kilikya kenti, bazilikalar ve kaya kabartmaları.",
      en: "Ancient Cilician city built around a dramatic 60-meter-deep limestone sinkhole with basilicas and rock reliefs.",
    },
    description: {
      tr: "MÖ 3. yüzyıldan Bizans dönemine kadar yerleşim gören Kanlıdivane, dev doğal çöküntünün etrafında yükselen kulesi, 4 kilisesi ve duvarlardaki insan kabartmalarıyla eşsizdir.",
      en: "Inhabited from the 3rd century BC through Byzantine times, Kanlıdivane encircles a massive natural sinkhole lined with ancient towers, basilicas, and carved reliefs.",
    },
    insiderTip: {
      tr: "Obruğun iç duvarlarındaki Roma dönemi aile kabartmalarını görmek için merdivenlerden aşağıya göz at.",
      en: "Peer down into the sinkhole walls to spot the remarkably preserved Roman family rock reliefs.",
    },
    tags: { tr: ["Antik Kent", "Obruk", "Kilikya"], en: ["Ancient City", "Sinkhole", "Cilicia"] },
  },
  {
    id: "mersin-astim-magarasi",
    cityId: "mersin",
    wikiQuery: "Astim Cave Mersin",
    name: { tr: "Astım Mağarası", en: "Astım (Dilek) Cave" },
    category: "nature",
    neighborhood: "Narlıkuyu, Silifke",
    lat: 36.4538,
    lng: 34.1045,
    rating: 4.6,
    reviewCount: 4400,
    priceLevel: "budget",
    entryFee: { tr: "Cennet-Cehennem biletiyle ortak", en: "Combined with Heaven & Hell ticket" },
    hours: "08:30 - 18:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "Cennet-Cehennem Obrukları'na 300 m mesafede, nemli havası ve dev sarkıt-dikit galerileriyle ünlü mağara.",
      en: "Lushly decorated limestone cavern 300m from Heaven & Hell Sinkholes, famous for its humid microclimate.",
    },
    description: {
      tr: "Spiral demir merdivenle 15 metre derine inilen Astım Mağarası, 200 metre uzunluğundaki galerileri ve milyonlarca yılda oluşmuş görkemli sarkıt-dikitleriyle büyüler.",
      en: "Reached via a spiral staircase descending 15 meters, Astım Cave winds 200 meters through illuminated chambers of dramatic stalactites and stalagmites.",
    },
    insiderTip: {
      tr: "Cennet-Cehennem gezisinin hemen ardından uğra; yazın dışarısı 38°C iken içerisi serin 15°C'dir.",
      en: "Pair directly with Heaven & Hell Sinkholes—the cave stays a refreshing 15°C even on scorching summer days.",
    },
    tags: { tr: ["Mağara", "Doğa", "Silifke"], en: ["Cave", "Nature", "Silifke"] },
  },
  {
    id: "mersin-tarsus-selalesi",
    cityId: "mersin",
    wikiQuery: "Tarsus Waterfall",
    name: { tr: "Tarsus Şelalesi", en: "Tarsus Waterfall" },
    category: "nature",
    neighborhood: "Tarsus",
    lat: 36.9325,
    lng: 34.8967,
    rating: 4.5,
    reviewCount: 7200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Berdan Çayı'nın antik Roma kaya mezarlarının üzerinden döküldüğü serin şelale ve çay bahçeleri.",
      en: "Cascading Berdan River waterfall tumbling over ancient Roman rock tombs in historic Tarsus.",
    },
    description: {
      tr: "Roma döneminde mezarlık alanı olarak kullanılan konglomera kayalıkların üzerinden dökülen Tarsus Şelalesi, yaz sıcağında su sesi eşliğinde mola vermek için idealdir.",
      en: "Tumbling over ancient Roman-era rock-cut tombs, Tarsus Waterfall is surrounded by shaded tea gardens and local tantuni spots.",
    },
    insiderTip: {
      tr: "Şelale sonrası Tarsus merkezde gerçek Tarsus humusunu ve cezeryeyi mutlaka dene.",
      en: "After the waterfall, head into downtown Tarsus for authentic warm Tarsus hummus and carrot cezerye.",
    },
    tags: { tr: ["Şelale", "Doğa", "Tarsus"], en: ["Waterfall", "Nature", "Tarsus"] },
  },
  {
    id: "mersin-st-paul-kuyusu",
    cityId: "mersin",
    wikiQuery: "St. Paul's Well Tarsus",
    name: { tr: "St. Paul Kuyusu ve Tarihi Tarsus Evleri", en: "St. Paul's Well & Old Tarsus Houses" },
    category: "historical",
    neighborhood: "Kızılmurat, Tarsus",
    lat: 36.9177,
    lng: 34.8922,
    rating: 4.6,
    reviewCount: 3100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 50,
    shortDesc: {
      tr: "Havarilerden Aziz Pavlus'un doğduğu evin avlusundaki kutsal kuyu ve restore edilmiş tarihi Tarsus sokakları.",
      en: "Sacred courtyard well at the birthplace of Apostle Paul, surrounded by restored Ottoman-era Tarsus mansions.",
    },
    description: {
      tr: "UNESCO Geçici Listesi'nde yer alan St. Paul Kuyusu, Hristiyanlık tarihinin en önemli hac noktalarından biridir; çevresindeki cumbalı tarihi Tarsus sokakları yürümek için çok keyiflidir.",
      en: "An important UNESCO-tentative pilgrimage site marking the home of St. Paul, framed by atmospheric cobblestone alleys and historic stone houses.",
    },
    insiderTip: {
      tr: "Hemen yakındaki Roma Yolu (Antik Cadde) ve Kleopatra Kapısı'nı da aynı yürüyüş rotasına ekle.",
      en: "Easily walk from here to the excavated Ancient Roman Road and Cleopatra's Gate in 10 minutes.",
    },
    tags: { tr: ["Tarih", "UNESCO", "Tarsus"], en: ["History", "UNESCO", "Tarsus"] },
  },
  {
    id: "mersin-adamkayalar",
    cityId: "mersin",
    wikiQuery: "Adamkayalar Mersin",
    name: { tr: "Adamkayalar Kabartmaları", en: "Adamkayalar Rock Reliefs" },
    category: "historical",
    neighborhood: "Kızkalesi, Erdemli",
    lat: 36.4981,
    lng: 34.1292,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün doğumu - gün batımı",
    durationMinutes: 75,
    shortDesc: {
      tr: "Şeytan Deresi Kanyonu'nun dik yamaçlarına 2.000 yıl önce oyulmuş 17 gizemli insan figürü kabartması.",
      en: "Seventeen mysterious 2,000-year-old human figures carved high into the sheer cliffs of Devil's Creek Canyon.",
    },
    description: {
      tr: "Kızkalesi'nin kuzeyindeki derin kanyonun kayalıklarına Roma döneminde işlenmiş 11 erkek, 4 kadın, 2 çocuk ve dağ keçisi kabartmaları Anadolu'nun en etkileyici açık hava anıtlarındandır.",
      en: "Carved into vertical canyon walls above Kızkalesi in Roman times, these 17 life-sized reliefs depict ancient soldiers, banquets, and mountain goats.",
    },
    insiderTip: {
      tr: "Kabartmalara inen patika kayalık ve diktir; kesinlikle spor ayakkabıyla git ve su al.",
      en: "The descent into the canyon is rocky and steep—wear proper sneakers and bring water.",
    },
    tags: { tr: ["Kabartma", "Kanyon", "Arkeoloji"], en: ["Reliefs", "Canyon", "Archaeology"] },
  },

  // HATAY (+6)
  {
    id: "hatay-st-pierre",
    cityId: "hatay",
    wikiQuery: "Church of Saint Peter Antakya",
    name: { tr: "St. Pierre Anıt Müzesi (Mağara Kilisesi)", en: "Church of St. Peter (Cave Church)" },
    category: "historical",
    neighborhood: "Antakya",
    lat: 36.2092,
    lng: 36.1782,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "moderate",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 50,
    shortDesc: {
      tr: "Hristiyanlık tarihinin ilk mağara kiliselerinden biri; 'Hristiyan' adının ilk kez verildiği kutsal mekan.",
      en: "One of Christianity's earliest cave churches, carved into Mount Starius where followers were first called Christians.",
    },
    description: {
      tr: "Habib-i Neccar Dağı eteklerinde kayaya oyulmuş kilise, 4-5. yüzyıl taban mozaikleri, taş sunağı ve gizli kaçış tüneliyle dünyanın en önemli inanç mirası duraklarındandır.",
      en: "Carved into the mountainside above Antakya, this sacred grotto preserves 4th-century floor mosaics, a stone altar, and an ancient escape tunnel.",
    },
    insiderTip: {
      tr: "Kilisenin hemen yukarısındaki kayaya oyulmuş dev 'Cehennem Kayıkçısı' (Kharon) kabartmasını da mutlaka gör.",
      en: "Walk 200m along the hillside path to see the massive rock-carved Charon (Ferryman of Hades) relief.",
    },
    tags: { tr: ["Kilise", "İnanç Turizmi", "UNESCO"], en: ["Church", "Heritage", "UNESCO"] },
    mustSee: true,
  },
  {
    id: "hatay-vakifli-koyu",
    cityId: "hatay",
    wikiQuery: "Vakifli village Hatay",
    name: { tr: "Vakıflı Köyü", en: "Vakıflı Village" },
    category: "culture",
    neighborhood: "Samandağ",
    lat: 36.1449,
    lng: 35.9744,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 60,
    shortDesc: {
      tr: "Musa Dağı eteklerinde portakal ve limon bahçeleriyle çevrili, organik ürünleri ve huzuruyla ünlü tarihi köy.",
      en: "Fragrant citrus-grove village on the slopes of Mount Moses, famed for organic jams, stone church, and warm hospitality.",
    },
    description: {
      tr: "Akdeniz'e bakan yemyeşil yamaçta kurulu Vakıflı Köyü, taş kilisesi, köy kadınlarının ürettiği organik nar ekşisi, defne sabunu, reçelleri ve asırlık çınar altı kahvesiyle çok özel bir duraktır.",
      en: "Overlooking the Mediterranean from lush citrus groves, Vakıflı is known for its stone church, women's organic cooperative, and peaceful village square.",
    },
    insiderTip: {
      tr: "Köy meydanındaki kadın kooperatifinden ev yapımı turunç reçeli ve gerçek defne sabunu alabilirsin.",
      en: "Stop by the village women's cooperative for homemade bitter-orange jam and cold-pressed laurel soap.",
    },
    tags: { tr: ["Köy", "Organik", "Kültür"], en: ["Village", "Organic", "Culture"] },
  },
  {
    id: "hatay-harbiye-selaleleri",
    cityId: "hatay",
    wikiQuery: "Harbiye Waterfalls Hatay",
    name: { tr: "Harbiye (Defne) Şelaleleri", en: "Harbiye (Daphne) Waterfalls" },
    category: "nature",
    neighborhood: "Defne",
    lat: 36.1359,
    lng: 36.1462,
    rating: 4.6,
    reviewCount: 7500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 23:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Apollon ve Defne mitolojisinin geçtiği, yemyeşil vadide kademeli akan serin şelaleler.",
      en: "Mythic waterfalls of Apollo and Daphne cascading through lush laurel-scented ravines.",
    },
    description: {
      tr: "Antik çağda 'Daphne' adıyla bilinen Harbiye vadisi, su sesleri, defne ağaçları, el dokuması ipek tezgahları ve yöresel Hatay mezeleri sunan teraslarıyla ünlüdür.",
      en: "Known in antiquity as Daphne, this verdant waterfall valley blends cascading springs with silk-weaving stalls and Hatay meze terraces.",
    },
    insiderTip: {
      tr: "Şelale çevresindeki el dokuması ipek şal tezgahlarına uğra ve sıcacık Hatay künefesiyle molanı taçlandır.",
      en: "Browse the hand-woven silk stalls along the cascades and finish with sizzling hot Hatay künefe.",
    },
    tags: { tr: ["Şelale", "Mitoloji", "Doğa"], en: ["Waterfalls", "Mythology", "Nature"] },
  },
  {
    id: "hatay-musa-agaci",
    cityId: "hatay",
    wikiQuery: "Moses Tree Hidirbey Hatay",
    name: { tr: "Hıdırbey Musa Ağacı (Asırlık Çınar)", en: "Hıdırbey Moses Tree (Ancient Plane Tree)" },
    category: "nature",
    neighborhood: "Hıdırbey, Samandağ",
    lat: 36.1536,
    lng: 35.9803,
    rating: 4.7,
    reviewCount: 5200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Gövde çapı 7,5 metreyi aşan, Hz. Musa'nın asasının yeşerdiğine inanılan anıtsal dev çınar ağacı.",
      en: "Monumental ancient plane tree with a 7.5-meter-wide trunk linked to the legend of Prophet Moses.",
    },
    description: {
      tr: "Vakıflı Köyü'nün hemen yukarısındaki Hıdırbey'de yer alan dev çınar ağacı, serin gölgesi, dibinden akan berrak kaynak suyu ve köy pazarıyla Samandağ rotasının en huzurlu durağıdır.",
      en: "Towering above a cool mountain spring in Hıdırbey village, this centuries-old plane tree shades a lively local market of spices and herbs.",
    },
    insiderTip: {
      tr: "Titus Tüneli → Vakıflı Köyü → Musa Ağacı üçlüsünü tek bir yarım günlük Samandağ rotasında birleştir.",
      en: "Combine Titus Tunnel, Vakıflı Village, and Moses Tree into one effortless half-day Samandağ loop.",
    },
    tags: { tr: ["Anıt Ağaç", "Doğa", "Efsane"], en: ["Ancient Tree", "Nature", "Legend"] },
  },
  {
    id: "hatay-payas-kulliyesi",
    cityId: "hatay",
    wikiQuery: "Sokullu Mehmet Pasa Complex Payas",
    name: { tr: "Payas Sokullu Mehmet Paşa Külliyesi", en: "Payas Sokullu Mehmet Pasha Complex" },
    category: "historical",
    neighborhood: "Payas",
    lat: 36.7524,
    lng: 36.2039,
    rating: 4.8,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Mimar Sinan'ın 1574 tarihli muhteşem kervansaray, arasta, hamam ve 1.350 yıllık zeytin ağacını barındıran külliyesi.",
      en: "1574 Mimar Sinan caravanserai & covered bazaar housing a living 1,350-year-old olive tree.",
    },
    description: {
      tr: "Hac yolu üzerindeki en görkemli Osmanlı menzil külliyelerinden biri olan yapı, Mimar Sinan'ın simetrik taş işçiliğini ve avlusunda hâlâ meyve veren 1.350 yıllık zeytin ağacını korur.",
      en: "Designed by master architect Mimar Sinan along the historic pilgrimage road, this grand stone complex shelters a 1,350-year-old fruit-bearing olive tree.",
    },
    insiderTip: {
      tr: "Külliyenin hemen karşısındaki tarihi Payas Kalesi'ni de 5 dakikalık yürüyüşle gezebilirsin.",
      en: "Historic Payas Castle sits right across the street—easy to visit both together.",
    },
    tags: { tr: ["Mimar Sinan", "Osmanlı", "Kervansaray"], en: ["Mimar Sinan", "Ottoman", "Caravanserai"] },
  },
  {
    id: "hatay-issos",
    cityId: "hatay",
    wikiQuery: "Issus ancient city Hatay",
    name: { tr: "İssos Antik Kenti (Epiphaneia)", en: "Issus (Epiphaneia) Ancient City" },
    category: "historical",
    neighborhood: "Erzin",
    lat: 36.9686,
    lng: 36.1319,
    rating: 4.5,
    reviewCount: 1800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Büyük İskender'in Pers Kralı III. Darius'u yendiği tarihi İssos ovasındaki Roma su kemerleri ve sütunlu cadde.",
      en: "Roman aqueducts and colonnaded ruins on the historic plain where Alexander the Great defeated Darius III.",
    },
    description: {
      tr: "MÖ 333'teki ünlü İssos Savaşı'nın yaşandığı bölgede yer alan antik kent, ayakta duran görkemli Roma su kemerleri, hamam kalıntıları ve tiyatrosuyla tarih meraklılarını cezbeder.",
      en: "Set near the battlefield of 333 BC, the ruins of Epiphaneia preserve impressive Roman aqueduct arches, bathhouses, and a colonnaded street.",
    },
    insiderTip: {
      tr: "Narenciye bahçelerinin ortasındaki Roma su kemerleri bahar aylarında portakal çiçeği kokusuyla eşsizdir.",
      en: "In spring, the Roman aqueduct arches rise straight out of fragrant blooming orange groves.",
    },
    tags: { tr: ["Büyük İskender", "Roma", "Su Kemeri"], en: ["Alexander the Great", "Roman", "Aqueduct"] },
  },

  // KAYSERİ (+6)
  {
    id: "kayseri-kapuzbasi",
    cityId: "kayseri",
    wikiQuery: "Kapuzbasi Waterfalls Kayseri",
    name: { tr: "Kapuzbaşı Şelaleleri (Aladağlar)", en: "Kapuzbaşı Waterfalls (Aladağlar)" },
    category: "nature",
    neighborhood: "Yahyalı",
    lat: 37.7782,
    lng: 35.3941,
    rating: 4.9,
    reviewCount: 7800,
    priceLevel: "budget",
    entryFee: { tr: "Milli park girişi", en: "National park entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "70 metre yükseklikteki dik kaya yüzünden doğrudan fışkıran 7 dev şelale; dünyanın en yüksek ikinci takım şelalesi.",
      en: "Seven thunderous waterfalls bursting straight out of a 70-meter cliff face in Aladağlar National Park.",
    },
    description: {
      tr: "Aladağlar Milli Parkı sınırlarındaki Kapuzbaşı Şelaleleri, kar sularının kaya çatlaklarından gürül gürül fışkırmasıyla oluşan Türkiye'nin en görkemli doğa harikalarından biridir.",
      en: "Fed by melting Aladağlar snowpack, these seven towering cascades erupt directly from vertical rock walls with breathtaking force.",
    },
    insiderTip: {
      tr: "En gür aktığı dönem Mayıs-Temmuz arasıdır; şelale serpintisi ıslattığı için ince bir yağmurluk al.",
      en: "Flow peaks from May to July—bring a light rain shell for the refreshing mist at the base.",
    },
    tags: { tr: ["Şelale", "Milli Park", "Doğa Harikası"], en: ["Waterfall", "National Park", "Nature"] },
    mustSee: true,
  },
  {
    id: "kayseri-kultepe",
    cityId: "kayseri",
    wikiQuery: "Kultepe Kanesh Kayseri",
    name: { tr: "Kültepe (Kaniş-Karum) Ören Yeri", en: "Kültepe (Kanesh-Karum) Archaeological Site" },
    category: "historical",
    neighborhood: "Kocasinan",
    lat: 38.8502,
    lng: 35.6352,
    rating: 4.6,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "Anadolu'da yazının ilk kez kullanıldığı 4.000 yıllık Asur ticaret kolonisi ve UNESCO Dünya Belleği tabletleri.",
      en: "4,000-year-old Assyrian trading hub where writing first arrived in Anatolia (UNESCO Memory of the World).",
    },
    description: {
      tr: "23.500'den fazla çivi yazılı kil tabletin çıkarıldığı Kültepe, Anadolu'nun ilk yazılı tarihinin başladığı yerdir; krallık sarayları ve tüccar evlerinin temelleri bugün gezilebilmektedir.",
      en: "Site of over 23,500 cuneiform clay tablets, Kültepe marks the dawn of written history in Anatolia with excavated palaces and merchant quarters.",
    },
    insiderTip: {
      tr: "Ören yerini gezdikten sonra Kayseri Kalesi içindeki Arkeoloji Müzesi'nde Kültepe tabletlerinin orijinallerini gör.",
      en: "Pair with the Kayseri Archaeology Museum inside Kayseri Castle to see the original 4,000-year-old cuneiform tablets.",
    },
    tags: { tr: ["UNESCO", "Arkeoloji", "Anadolu Tarihi"], en: ["UNESCO", "Archaeology", "Ancient"] },
  },
  {
    id: "kayseri-soganli-vadisi",
    cityId: "kayseri",
    wikiQuery: "Soganli Valley Kayseri",
    name: { tr: "Soğanlı Vadisi ve Kaya Kiliseleri", en: "Soğanlı Valley & Rock-Cut Churches" },
    category: "historical",
    neighborhood: "Yeşilhisar",
    lat: 38.3422,
    lng: 35.0372,
    rating: 4.7,
    reviewCount: 3400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Kapadokya'nın sakin ve keşfedilmemiş kapısı; freskli kaya kiliseleri, güvercinlikler ve ünlü bez bebekler.",
      en: "Peaceful, uncrowded gateway to Cappadocia with frescoed rock-cut churches, dovecotes, and handmade rag dolls.",
    },
    description: {
      tr: "Karabaş, Kubbeli ve Yılanlı gibi 50'den fazla kaya kilisesine ev sahipliği yapan Soğanlı Vadisi, kalabalıktan uzak yürüyüş rotası ve sabahları yükselen sıcak hava balonlarıyla büyüleyicidir.",
      en: "Home to over 50 rock-carved Byzantine churches—including Karabaş and Kubbeli—Soğanlı offers serene valley walks and morning hot-air balloons.",
    },
    insiderTip: {
      tr: "Vadi girişindeki köy kadınlarının el yapımı meşhur Soğanlı bez bebeklerinden hatıra alabilirsin.",
      en: "Pick up an iconic handmade Soğanlı cloth doll from the local village women at the valley entrance.",
    },
    tags: { tr: ["Kapadokya", "Kaya Kilisesi", "Vadi"], en: ["Cappadocia", "Rock Churches", "Valley"] },
  },
  {
    id: "kayseri-kalesi",
    cityId: "kayseri",
    wikiQuery: "Kayseri Castle",
    name: { tr: "Kayseri Kalesi ve Tarihi Kapalı Çarşı", en: "Kayseri Castle & Historic Grand Bazaar" },
    category: "culture",
    neighborhood: "Cumhuriyet Meydanı, Melikgazi",
    lat: 38.7209,
    lng: 35.4892,
    rating: 4.7,
    reviewCount: 10400,
    priceLevel: "free",
    entryFee: { tr: "Kale avlusu ücretsiz, müze MüzeKart", en: "Courtyard free, museum MuseumPass" },
    hours: "09:00 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Siyah bazalt taşlı görkemli Roma-Selçuklu kalesi, içindeki Arkeoloji Müzesi ve pastırmacılar çarşısı.",
      en: "Black-basalt Roman-Seljuk fortress housing the Archaeology Museum, steps from Kayseri's famous pastırma bazaar.",
    },
    description: {
      tr: "6. yüzyılda Bizanslılarca inşa edilip Selçuklularca güçlendirilen 18 burçlu Kayseri Kalesi, bugün kültür-sanat merkezi ve müze olarak hizmet verir; hemen yanında 500 yıllık Kapalı Çarşı uzanır.",
      en: "Built in dark volcanic basalt with 18 towers, Kayseri Castle now hosts a vibrant museum complex right beside the 500-year-old covered bazaar.",
    },
    insiderTip: {
      tr: "Kale karşısındaki pastırmacılardan vakumlu çemensiz veya çemenli Kayseri pastırması ve sucuk tadımı yapabilirsin.",
      en: "Sample authentic Kayseri pastırma and sucuk in the historic spice bazaar right across from the castle.",
    },
    tags: { tr: ["Kale", "Çarşı", "Pastırma"], en: ["Castle", "Bazaar", "Food"] },
  },
  {
    id: "kayseri-talas",
    cityId: "kayseri",
    wikiQuery: "Talas Kayseri historic houses",
    name: { tr: "Tarihi Talas ve Ali Saip Paşa Sokağı", en: "Historic Talas & Stone Mansions" },
    category: "culture",
    neighborhood: "Talas",
    lat: 38.6869,
    lng: 35.5536,
    rating: 4.6,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 75,
    shortDesc: {
      tr: "Erciyes eteklerinde 19. yüzyıl taş konakları, Arnavut kaldırımlı sokaklar ve butik kafeler.",
      en: "19th-century carved-stone mansions, cobblestone lanes, and cozy cafes on the foothills of Mount Erciyes.",
    },
    description: {
      tr: "Osmanlı döneminde Türk, Rum ve Ermeni ustaların birlikte şekillendirdiği Yukarı Talas, özellikle Ali Saip Paşa Sokağı'ndaki tarihi taş evleri ve sanat galerileriyle Kayseri'nin en fotojenik semtidir.",
      en: "Upper Talas preserves 19th-century stone architecture along cobblestone Ali Saip Pasha Street, now lined with boutique cafes and art studios.",
    },
    insiderTip: {
      tr: "Akşamüstü saatlerinde taş sokaklarda yürüyüp Erciyes'in kızıl gün batımını izle.",
      en: "Stroll the stone lanes at golden hour for crisp views of Mount Erciyes glowing pink.",
    },
    tags: { tr: ["Tarihi Sokak", "Taş Konak", "Kafe"], en: ["Old Street", "Stone Mansions", "Cafes"] },
  },
  {
    id: "kayseri-sultan-sazligi",
    cityId: "kayseri",
    wikiQuery: "Sultan Marshes Kayseri",
    name: { tr: "Sultan Sazlığı Milli Parkı", en: "Sultan Marshes National Park" },
    category: "nature",
    neighborhood: "Yeşilhisar / Develi",
    lat: 38.3292,
    lng: 35.2806,
    rating: 4.6,
    reviewCount: 2900,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:00 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Erciyes Dağı fonunda 300'den fazla kuş türü, flamingolar, ahşap yürüyüş iskeleleri ve tekne gezisi.",
      en: "300+ bird species, flamingos, and wooden boardwalks framed by snow-capped Mount Erciyes.",
    },
    description: {
      tr: "Tatlı ve tuzlu su ekosistemlerini bir arada barındıran nadir sulak alanlardan Sultan Sazlığı, kuş gözlem kuleleri ve sazlıklar arasında yapılan sandal turlarıyla doğa fotoğrafçılarının gözdesidir.",
      en: "A rare twin fresh-and-saltwater wetland hosting over 300 bird species, complete with wooden observation towers and tranquil reed-boat rides.",
    },
    insiderTip: {
      tr: "Dürbün veya telefoto lens al; sabah erken saatlerde Erciyes'in sudaki yansıması ve flamingolar harika görünür.",
      en: "Bring binoculars at sunrise to catch flamingos and Mount Erciyes reflected in the glassy marsh waters.",
    },
    tags: { tr: ["Milli Park", "Kuş Gözlemi", "Flamingo"], en: ["National Park", "Birdwatching", "Flamingos"] },
  },

  // ERZURUM (+6)
  {
    id: "erzurum-tortum-selalesi",
    cityId: "erzurum",
    wikiQuery: "Tortum Waterfall Erzurum",
    name: { tr: "Tortum Şelalesi ve Tortum Gölü", en: "Tortum Waterfall & Tortum Lake" },
    category: "nature",
    neighborhood: "Uzundere",
    lat: 40.6606,
    lng: 41.6672,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "48 metre yükseklikten gökkuşağı oluşturarak dökülen Türkiye'nin en büyük şelalelerinden biri.",
      en: "One of Turkey's largest waterfalls, plunging 48 meters amid permanent rainbows in a dramatic canyon.",
    },
    description: {
      tr: "18. yüzyıldaki heyelanla oluşan zümrüt yeşili Tortum Gölü'nün ucundan 48 metre aşağıya dökülen Tortum Şelalesi, ahşap seyir balkonları ve serin su sisiyle büyüleyici bir doğa şölenidir.",
      en: "Spilling from emerald Tortum Lake down a 48-meter sheer drop, Tortum Waterfall features stepped wooden balconies right beside the roaring cascade.",
    },
    insiderTip: {
      tr: "Mayıs ve Haziran aylarında karların erimesiyle en görkemli halini alır; göl kenarındaki cam seyir terasına da mutlaka uğra.",
      en: "Most powerful in May and June during snowmelt—also stop at the glass skywalk overlooking Tortum Lake.",
    },
    tags: { tr: ["Şelale", "Göl", "Doğa Harikası"], en: ["Waterfall", "Lake", "Nature"] },
    mustSee: true,
  },
  {
    id: "erzurum-narman-peribacalari",
    cityId: "erzurum",
    wikiQuery: "Narman Fairy Chimneys Erzurum",
    name: { tr: "Narman Peribacaları (Kırmızı Periler Diyarı)", en: "Narman Red Fairy Chimneys" },
    category: "nature",
    neighborhood: "Narman",
    lat: 40.3439,
    lng: 41.8891,
    rating: 4.7,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "Kızıl renkli kumtaşı kanyonları ve peribacalarıyla ABD'deki Büyük Kanyon'u andıran UNESCO Geçici Listesi doğa harikası.",
      en: "Rust-red sandstone canyons and fairy chimneys reminiscent of Arizona's Bryce Canyon (UNESCO tentative).",
    },
    description: {
      tr: "Demir oksit nedeniyle kıpkırmızı renge bürünen Narman Peribacaları, rüzgar ve su erozyonuyla milyonlarca yılda şekillenmiş benzersiz bir jeopark alanıdır.",
      en: "Colored vivid terracotta-red by iron oxide, Narman's sculpted hoodoos and canyons form a surreal geopark unlike anywhere else in Turkey.",
    },
    insiderTip: {
      tr: "Gün batımına yakın saatlerde kızıl kayalar alev gibi parlar; Tortum Şelalesi ile aynı gün rotasına sığar.",
      en: "Sunset turns the red rock formations fiery crimson—easy to pair with Tortum Waterfall on a day trip.",
    },
    tags: { tr: ["Peribacaları", "Jeopark", "Fotoğraf"], en: ["Fairy Chimneys", "Geopark", "Photography"] },
    mustSee: true,
  },
  {
    id: "erzurum-yakutiye-medresesi",
    cityId: "erzurum",
    wikiQuery: "Yakutiye Madrasa Erzurum",
    name: { tr: "Yakutiye Medresesi (Türk-İslam Eserleri Müzesi)", en: "Yakutiye Madrasa & Museum" },
    category: "museum",
    neighborhood: "Yakutiye",
    lat: 39.9062,
    lng: 41.2721,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "1310 yapımı İlhanlı dönemi başyapıtı; turkuaz çinili minaresi ve taş kabartmalı taç kapısıyla Erzurum'un kalbi.",
      en: "1310 Ilkhanid masterpiece famed for its turquoise-tiled minaret, carved stone portal, and ethnographic museum.",
    },
    description: {
      tr: "Anadolu'nun en büyük kapalı avlulu medreselerinden biri olan Yakutiye, kapısındaki hayat ağacı, çift başlı kartal ve pars kabartmalarıyla orta çağ taş sanatının zirvesidir.",
      en: "One of Anatolia's largest enclosed-courtyard madrasas, adorned with intricate Tree of Life, double-headed eagle, and leopard reliefs.",
    },
    insiderTip: {
      tr: "Cumhuriyet Caddesi'nin tam merkezinde; çıktıktan sonra hemen yakında gerçek Erzurum cağ kebabı yiyebilirsin.",
      en: "Right on central Cumhuriyet Avenue—perfect to pair with a famous Erzurum cağ kebabı lunch nearby.",
    },
    tags: { tr: ["Medrese", "Müze", "Mimari"], en: ["Madrasa", "Museum", "Architecture"] },
  },
  {
    id: "erzurum-kalesi-tepsi-minare",
    cityId: "erzurum",
    wikiQuery: "Erzurum Castle Tepsi Minare",
    name: { tr: "Erzurum Kalesi ve Saat Kulesi (Tepsi Minare)", en: "Erzurum Castle & Tepsi Minare Clock Tower" },
    category: "historical",
    neighborhood: "Yakutiye",
    lat: 39.9094,
    lng: 41.2768,
    rating: 4.7,
    reviewCount: 4900,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "5. yüzyıldan kalma kale surları, 12. yüzyıl Saltuklu Tepsi Minare Saat Kulesi ve tüm Erzurum ovası manzarası.",
      en: "5th-century citadel and 12th-century Saltukid brick clock tower with panoramic views of Erzurum and Palandöken.",
    },
    description: {
      tr: "Bizans İmparatoru II. Theodosius tarafından temeli atılan iç kale, Saltuklu döneminden kalma Tepsi Minare ve Kale Mescidi ile kentin en hakim tarihi tepesidir.",
      en: "Founded in the 5th century and crowned by the 12th-century Saltukid Tepsi Minare, the citadel overlooks the entire Erzurum plateau.",
    },
    insiderTip: {
      tr: "Çifte Minareli Medrese'ye 3 dakika yürüme mesafesinde; karlı günlerde Palandöken fonlu manzarası muhteşemdir.",
      en: "A 3-minute walk from Twin Minaret Madrasa—snowy winter views toward Mount Palandöken are unforgettable.",
    },
    tags: { tr: ["Kale", "Manzara", "Saltuklu"], en: ["Castle", "Views", "History"] },
  },
  {
    id: "erzurum-tashan",
    cityId: "erzurum",
    wikiQuery: "Rustem Pasha Caravanserai Erzurum",
    name: { tr: "Taşhan (Rüstem Paşa Bedesteni & Oltu Taşı Çarşısı)", en: "Taşhan (Oltu Stone Bazaar)" },
    category: "culture",
    neighborhood: "Yakutiye",
    lat: 39.9078,
    lng: 41.2741,
    rating: 4.6,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1561 yapımı Mimar Sinan eseri taş kervansaray; dünyaca ünlü Erzurum Oltu taşı tespih ve takı ustalarının adresi.",
      en: "1561 Mimar Sinan stone caravanserai housing Erzurum's famed black Oltu jet-stone artisans.",
    },
    description: {
      tr: "Sadrazam Rüstem Paşa tarafından Mimar Sinan'a yaptırılan iki katlı taş han, bugün Erzurum'un simgesi siyah Oltu taşı işleyen onlarca atölyeye ve tarihi çay ocağına ev sahipliği yapar.",
      en: "Built in 1561 by Mimar Sinan, this two-story stone caravanserai is the premier place to watch artisans carve shiny black Oltu stone jewelry and prayer beads.",
    },
    insiderTip: {
      tr: "Gerçek Oltu taşını anlamak için ustaların avludaki küçük atölyelerinden sertifikalı el işi parçalar bakabilirsin.",
      en: "Chat with the master carvers in the courtyard workshops to learn how to spot genuine hand-carved Oltu stone.",
    },
    tags: { tr: ["Mimar Sinan", "Oltu Taşı", "Çarşı"], en: ["Mimar Sinan", "Oltu Stone", "Bazaar"] },
  },
  {
    id: "erzurum-kongre-binasi",
    cityId: "erzurum",
    wikiQuery: "Erzurum Congress Building",
    name: { tr: "Erzurum Kongre Binası (Resim ve Heykel Müzesi)", en: "Erzurum Congress Building" },
    category: "museum",
    neighborhood: "Yakutiye",
    lat: 39.9039,
    lng: 41.2686,
    rating: 4.8,
    reviewCount: 4400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 45,
    shortDesc: {
      tr: "23 Temmuz 1919'da Kurtuluş Savaşı'nın temellerinin atıldığı, orijinal kongre salonunu koruyan tarihi bina.",
      en: "Historic 1919 building where the pivotal Erzurum Congress laid the foundation of modern Turkey.",
    },
    description: {
      tr: "Mustafa Kemal Atatürk'ün başkanlığında toplanan Erzurum Kongresi'nin yapıldığı tarihi salon, orijinal sıraları, delegelerin fotoğrafları ve döneme ait belgelerle müze olarak ziyaret edilebilir.",
      en: "Preserves the original assembly hall where Mustafa Kemal Atatürk chaired the July 1919 Erzurum Congress, complete with historic documents and gallery rooms.",
    },
    insiderTip: {
      tr: "Yakutiye Medresesi'ne 5 dakika yürüme mesafesinde; giriş ücretsiz ve tarihi atmosferi çok etkileyici.",
      en: "A 5-minute walk from Yakutiye Madrasa—free entry and deeply atmospheric.",
    },
    tags: { tr: ["Cumhuriyet Tarihi", "Müze", "Tarih"], en: ["Modern History", "Museum", "Heritage"] },
  },

  // VAN (+6)
  {
    id: "van-muradiye-selalesi",
    cityId: "van",
    wikiQuery: "Muradiye Waterfall Van",
    name: { tr: "Muradiye Şelalesi", en: "Muradiye Waterfall" },
    category: "nature",
    neighborhood: "Muradiye",
    lat: 39.0566,
    lng: 43.7575,
    rating: 4.7,
    reviewCount: 6300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Tendürek Dağı'ndan doğan Bend-i Mahi Çayı'nın 18 metreden döküldüğü, asma köprülü dört mevsim güzel şelale.",
      en: "Picturesque 18-meter waterfall with a wooden suspension bridge—lush in summer and frozen solid in winter.",
    },
    description: {
      tr: "Van merkezine 80 km mesafedeki Muradiye Şelalesi, üzerindeki sallanan asma köprüsü, baharda gürül gürül akan suları ve kışın tamamen donarak oluşturduğu buz sarkıtlarıyla ünlüdür.",
      en: "Located 80 km northeast of Van, Muradiye Waterfall enchants visitors year-round—from roaring spring cascades to giant frozen ice curtains in winter.",
    },
    insiderTip: {
      tr: "Asma köprüden karşı yakaya geçip şelalenin tam karşısından fotoğraf çek; kışın donmuş hali de efsanedir.",
      en: "Cross the suspension footbridge for the best front-facing photo of the falls.",
    },
    tags: { tr: ["Şelale", "Doğa", "Asma Köprü"], en: ["Waterfall", "Nature", "Bridge"] },
    mustSee: true,
  },
  {
    id: "van-hosap-kalesi",
    cityId: "van",
    wikiQuery: "Hosap Castle Van",
    name: { tr: "Hoşap Kalesi", en: "Hoşap Castle" },
    category: "historical",
    neighborhood: "Gürpınar",
    lat: 38.3168,
    lng: 43.8016,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "1643'te sarp bir kayalığın zirvesine kondurulmuş, masalsı silueti ve orijinal demir kapısıyla görkemli kale.",
      en: "Fairytale 1643 cliff-top fortress perched dramatically on a sheer crag above the Hoşap River.",
    },
    description: {
      tr: "Mahmudi Beylerinden Sarı Süleyman tarafından 1643'te yaptırılan Hoşap Kalesi, İran-Anadolu yolu üzerindeki en çarpıcı siluetlerden birine, aslan kabartmalı taç kapıya ve 360 odaya sahiptir.",
      en: "Built in 1643 along the historic Iran-Anatolia trade route, Hoşap Castle rises like a fantasy citadel with an ornate lion-carved portal and original iron gates.",
    },
    insiderTip: {
      tr: "Çavuştepe Kalesi ile aynı yol (Hakkari yolu) üzerinde; ikisini tek bir yarım günlük gezide rahatça görebilirsin.",
      en: "On the same highway as Çavuştepe Fortress—combine both easily in one half-day trip from Van.",
    },
    tags: { tr: ["Kale", "Tarihi", "Manzara"], en: ["Castle", "Historical", "Views"] },
    mustSee: true,
  },
  {
    id: "van-kedisi-villasi",
    cityId: "van",
    wikiQuery: "Van cat Turkey",
    name: { tr: "Van Kedisi Villası (YYÜ Araştırma Merkezi)", en: "Van Cat Villa (Research Center)" },
    category: "culture",
    neighborhood: "Tuşba",
    lat: 38.5679,
    lng: 43.2839,
    rating: 4.7,
    reviewCount: 5900,
    priceLevel: "budget",
    entryFee: { tr: "Sembolik giriş ücreti", en: "Symbolic entry fee" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Biri mavi biri kehribar gözlü, suyu seven bembeyaz Van kedilerini doğal ortamlarında görebileceğin koruma merkezi.",
      en: "Official conservation villa where you can meet Turkey's famous odd-eyed, water-loving white Van cats.",
    },
    description: {
      tr: "Van Yüzüncü Yıl Üniversitesi kampüsünde Van Gölü kıyısında yer alan Kedi Villası, nesli koruma altındaki safkan Van kedilerini yakından görüp sevebileceğin en keyifli duraktır.",
      en: "Set by Lake Van on the university campus, this sanctuary protects purebred Van cats renowned for their snow-white coats and mismatched blue-and-amber eyes.",
    },
    insiderTip: {
      tr: "Özellikle yaz aylarında kedilerin küçük havuzlarda yüzüşünü izlemek çok eğlencelidir; kapıdan kedi maması alabilirsin.",
      en: "Visit on warm days to see the cats playing by their pools—small bags of cat treats are available at the entrance.",
    },
    tags: { tr: ["Van Kedisi", "Aile", "Kültür"], en: ["Van Cat", "Family", "Culture"] },
  },
  {
    id: "van-cavustepe",
    cityId: "van",
    wikiQuery: "Cavustepe Urartu fortress",
    name: { tr: "Çavuştepe (Sardurihinili) Urartu Kalesi", en: "Çavuştepe Urartian Fortress" },
    category: "historical",
    neighborhood: "Gürpınar",
    lat: 38.3529,
    lng: 43.4578,
    rating: 4.7,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "MÖ 764'te Urartu Kralı II. Sarduri'nin kurduğu, çivi yazılı tapınağı ve 2.800 yıllık taş işçiliğiyle ünlü kale.",
      en: "2,800-year-old Urartian royal fortress famous for its cuneiform temple inscriptions and precision basalt masonry.",
    },
    description: {
      tr: "Gürpınar Ovası'na hakim iki tepe üzerine kurulu Çavuştepe, Urartu uygarlığının su sarnıçlarını, dev erzak küplerini ve Haldi/İrmuşini tapınağının çivi yazılı kitabelerini korur.",
      en: "Built by Urartian King Sarduri II around 764 BC, Çavuştepe preserves giant storage pithoi, royal cisterns, and crisp cuneiform stone inscriptions.",
    },
    insiderTip: {
      tr: "Kalenin ünlü bekçisi Mehmet Kuşman (dünyada Urartuca okuyabilen sayılı isimlerden) oradaysa çivi yazılarını ondan dinle!",
      en: "Look for the carved basalt cuneiform inscriptions at the temple entrance—still razor-sharp after 2,750 years.",
    },
    tags: { tr: ["Urartu", "Arkeoloji", "Kale"], en: ["Urartian", "Archaeology", "Fortress"] },
  },
  {
    id: "van-ercek-golu",
    cityId: "van",
    wikiQuery: "Lake Ercek flamingos Van",
    name: { tr: "Erçek Gölü Kuş Cenneti", en: "Lake Erçek Flamingo Sanctuary" },
    category: "nature",
    neighborhood: "İpekyolu",
    lat: 38.6656,
    lng: 43.5621,
    rating: 4.6,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Türkiye'deki 450 kuş türünün neredeyse yarısına ve binlerce pembe flamingoya ev sahipliği yapan sodalı göl.",
      en: "Soda lake hosting thousands of pink flamingos and nearly half of all bird species recorded in Turkey.",
    },
    description: {
      tr: "Van merkezine 30 km uzaklıktaki Erçek Gölü, özellikle Nisan-Kasım arasında binlerce flamingonun mola verdiği, sakin ve büyüleyici bir doğa gözlem alanıdır.",
      en: "Just 30 km east of Van, Lake Erçek turns pink with thousands of migrating flamingos between April and November.",
    },
    insiderTip: {
      tr: "Sonbaharda (Eylül-Ekim) flamingo yoğunluğu zirve yapar; gün batımında göl kıyısı fotoğraf için harikadır.",
      en: "Flamingo numbers peak in September–October; visit near sunset for dramatic reflections.",
    },
    tags: { tr: ["Flamingo", "Göl", "Doğa"], en: ["Flamingos", "Lake", "Nature"] },
  },
  {
    id: "van-vanadokya",
    cityId: "van",
    wikiQuery: "Vanadokya Baskale Van",
    name: { tr: "Vanadokya (Yavuzlar Peribacaları)", en: "Vanadokya (Başkale Fairy Chimneys)" },
    category: "nature",
    neighborhood: "Başkale",
    lat: 38.0751,
    lng: 44.1325,
    rating: 4.7,
    reviewCount: 1600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "Yiğit Dağı'nın volkanik tüflerinden oluşmuş 17.000 peribacası ve 35 mağaralık gizli 'Doğu'nun Kapadokyası'.",
      en: "Hidden 'Cappadocia of the East' with thousands of volcanic fairy chimneys and ancient rock-cut caves.",
    },
    description: {
      tr: "Başkale'nin Yavuzlar Köyü'nde 20 km'lik alana yayılan Vanadokya, volkanik tüflerin yağmur ve rüzgarla oyulması sonucu oluşmuş binlerce peribacası ve tünelle keşfedilmeyi bekleyen bir doğa harikasıdır.",
      en: "Spreading across 20 km in Başkale, Vanadokya features dramatic volcanic spires, natural tunnels, and cliff caves far off the usual tourist trail.",
    },
    insiderTip: {
      tr: "Hoşap Kalesi rotasını devam ettirerek ulaşabilirsin; öğleden sonra ışığı tüf kayalarda derin gölgeler oluşturur.",
      en: "Extend your Hoşap Castle road trip to reach Vanadokya in late afternoon light.",
    },
    tags: { tr: ["Peribacaları", "Keşif", "Doğa"], en: ["Fairy Chimneys", "Offbeat", "Nature"] },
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
