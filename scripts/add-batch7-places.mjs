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
  // SİNOP (+6)
  {
    id: "sinop-inceburun",
    cityId: "sinop",
    wikiQuery: "Inceburun Lighthouse Sinop",
    name: { tr: "İnceburun Feneri (Türkiye'nin En Kuzey Noktası)", en: "İnceburun Lighthouse (Northernmost Point)" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 42.0989,
    lng: 34.9462,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Anadolu'nun en kuzey ucu, 1863 yapımı beyaz deniz feneri ve volkanik kayalıklara vuran Karadeniz dalgaları.",
      en: "Turkey's northernmost tip crowned by an 1863 white lighthouse above dramatic volcanic sea cliffs.",
    },
    description: {
      tr: "42° 06' kuzey enleminde yer alan İnceburun, 1863'ten beri gemilere yol gösteren feneri ve uçsuz bucaksız Karadeniz ufkuyla Sinop gezisinin en simgesel noktasıdır.",
      en: "Standing at 42°06'N latitude, İnceburun pairs its 1863 lighthouse with sweeping Black Sea cliffs and endless northern horizons.",
    },
    insiderTip: {
      tr: "Hamsilos Koyu'na 10 dakika mesafede; ikisini tek bir yarımada turunda birleştir ve rüzgarlık al.",
      en: "Just 10 minutes past Hamsilos Bay—bring a windbreaker for the brisk sea breeze.",
    },
    tags: { tr: ["Deniz Feneri", "En Kuzey", "Manzara"], en: ["Lighthouse", "Northernmost", "Views"] },
    mustSee: true,
  },
  {
    id: "sinop-akliman",
    cityId: "sinop",
    wikiQuery: "Akliman Sinop",
    name: { tr: "Akliman ve Sarıkum Tabiat Koruma Alanı", en: "Akliman & Sarıkum Nature Reserve" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 42.0369,
    lng: 35.0439,
    rating: 4.7,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Çam ormanlarının ince kumlu plajla buluştuğu sakin koy ve vahşi atların gezdiği Sarıkum Gölü ekosistemi.",
      en: "Pine-fringed sandy bay and rare coastal lagoon where wild horses roam beside sand dunes and wetlands.",
    },
    description: {
      tr: "Sinop merkezine 9 km uzaklıktaki Akliman, sığ ve berrak deniziyle yüzme ve yürüyüş için ideal; hemen ilerisindeki Sarıkum ise deniz, göl, orman ve çöl kumullarını tek karede buluşturur.",
      en: "Just 9 km from Sinop, Akliman offers calm waters and pine trails leading toward Sarıkum's extraordinary lagoon-and-dune reserve.",
    },
    insiderTip: {
      tr: "Sarıkum'da sabah erken saatlerde göl kenarında özgürce dolaşan yılkı atlarını görebilirsin.",
      en: "Visit Sarıkum early in the morning for the best chance of spotting wild horses near the dunes.",
    },
    tags: { tr: ["Plaj", "Lagün", "Doğa"], en: ["Beach", "Lagoon", "Nature"] },
  },
  {
    id: "sinop-arkeoloji-muzesi",
    cityId: "sinop",
    wikiQuery: "Sinop Archaeology Museum",
    name: { tr: "Sinop Arkeoloji Müzesi ve Balatlar", en: "Sinop Archaeology Museum" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 42.0252,
    lng: 35.1508,
    rating: 4.6,
    reviewCount: 2800,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 50,
    shortDesc: {
      tr: "Diyojen'in memleketi antik Sinope'nin Roma mozaikleri, amfora koleksiyonu ve nadir Bizans ikonaları.",
      en: "Artifacts from Diogenes' hometown of ancient Sinope, featuring amphorae, Roman mosaics, and Byzantine icons.",
    },
    description: {
      tr: "Türkiye'nin en eski müzelerinden biri olan Sinop Arkeoloji Müzesi, Karadeniz deniz ticaretinin merkezi antik Sinope'den çıkarılan heykelleri, sikkeleri ve nadir ikona salonunu sergiler.",
      en: "One of Turkey's oldest museums, showcasing Hellenistic sculptures, Black Sea trade amphorae, and a rare Byzantine icon gallery.",
    },
    insiderTip: {
      tr: "Bahçedeki açık hava lahit ve sütun başlıkları arasında yürüyüp ardından sahilde gerçek Sinop mantısı ye!",
      en: "After the museum, walk down to the waterfront for famous walnut-and-yogurt Sinop mantı dumplings.",
    },
    tags: { tr: ["Müze", "Arkeoloji", "Diyojen"], en: ["Museum", "Archaeology", "History"] },
  },
  {
    id: "sinop-alaaddin-camii",
    cityId: "sinop",
    wikiQuery: "Alaaddin Mosque Sinop",
    name: { tr: "Alâeddin Camii ve Pervane Medresesi", en: "Alaeddin Mosque & Pervane Madrasa" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 42.0267,
    lng: 35.1518,
    rating: 4.7,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 20:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1214 yapımı Anadolu Selçuklu camii ve hemen karşısındaki el sanatları çarşısına dönüşmüş 1262 tarihli medrese.",
      en: "1214 Seljuk mosque paired with the 1262 Pervane Madrasa, now a lively courtyard of ship-model artisans.",
    },
    description: {
      tr: "Sinop'un fethi sonrası I. İzzeddin Keykavus tarafından yaptırılan Alâeddin Camii ve karşısındaki Pervane Medresesi, bugün Sinop'un meşhur el yapımı ahşap kotra (gemi maketi) ustalarına ev sahipliği yapar.",
      en: "Built right after the Seljuk conquest of Sinop, the mosque and adjacent Pervane Madrasa now host master craftsmen building intricate wooden ship models.",
    },
    insiderTip: {
      tr: "Pervane Medresesi avlusundaki atölyelerde Sinop'un ünlü el yapımı ahşap gemi maketlerinin yapılışını izle.",
      en: "Watch local artisans handcraft miniature wooden sailboats (kotra) inside Pervane Madrasa's stone courtyard.",
    },
    tags: { tr: ["Selçuklu", "El Sanatları", "Tarihi"], en: ["Seljuk", "Crafts", "Historical"] },
  },
  {
    id: "sinop-boyabat-kalesi",
    cityId: "sinop",
    wikiQuery: "Boyabat Castle Sinop",
    name: { tr: "Boyabat Kalesi ve Bazalt Kayalıkları", en: "Boyabat Castle & Basalt Cliffs" },
    category: "historical",
    neighborhood: "Boyabat",
    lat: 41.4664,
    lng: 34.7631,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Paflagonya döneminden kalma sarp kaya kalesi, yeraltı tünelleri ve yakınındaki altıgen volkanik bazalt sütunları.",
      en: "Dramatic cliff-top fortress dating to Paphlagonian times, paired with nearby hexagonal volcanic basalt columns.",
    },
    description: {
      tr: "Gökırmak Vadisi'ne hakim sarp kayalık üzerine kurulu Boyabat Kalesi, 2.800 yıllık tarihi ve hemen yakınındaki Tabiat Anıtı ilan edilen Bazalt Kayalıkları ile etkileyici bir iç Karadeniz durağıdır.",
      en: "Towering above Gökırmak Valley for 2,800 years, Boyabat Castle sits near a natural monument of towering hexagonal basalt rock columns.",
    },
    insiderTip: {
      tr: "Boyabat merkezde meşhur Boyabat sırık kebabı ve pirinç pilavı yemeyi unutma.",
      en: "Don't leave Boyabat without trying its signature slow-roasted sırık kebabı.",
    },
    tags: { tr: ["Kale", "Bazalt", "Tarih"], en: ["Castle", "Basalt", "History"] },
  },
  {
    id: "sinop-akgol",
    cityId: "sinop",
    wikiQuery: "Akgol Ayancik Sinop",
    name: { tr: "Akgöl Tabiat Parkı (Ayancık)", en: "Akgöl Forest Lake (Ayancık)" },
    category: "nature",
    neighborhood: "Ayancık",
    lat: 41.6947,
    lng: 34.5586,
    rating: 4.8,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "1.200 metre rakımda köknar ormanlarının suya yansıdığı, el değmemiş ve masalsı yayla gölü.",
      en: "Untouched 1,200m alpine lake mirrored by towering fir forests in the quiet mountains of Ayancık.",
    },
    description: {
      tr: "Sık köknar ve kayın ağaçlarıyla çevrili Akgöl, gürültüden tamamen uzak kamp, yürüyüş ve doğa fotoğrafçılığı için Batı Karadeniz'in en huzurlu saklı cennetidir.",
      en: "Encircled by dense fir and beech forests, Akgöl is one of the Western Black Sea's most tranquil spots for hiking and photography.",
    },
    insiderTip: {
      tr: "Yazın bile yüksek rakımdan dolayı serindir; sonbaharda orman renkleri suyun üzerinde tablo gibi görünür.",
      en: "Crisp even in summer—autumn foliage turns the glassy lake into a vivid painting.",
    },
    tags: { tr: ["Göl", "Orman", "Kamp"], en: ["Lake", "Forest", "Camping"] },
  },

  // BARTIN (+6)
  {
    id: "bartin-kus-kayasi",
    cityId: "bartin",
    wikiQuery: "Kuskayasi Road Monument Amasra",
    name: { tr: "Kuşkayası Yol Anıtı (Roma İmparatorluğu)", en: "Kuşkayası Roman Road Monument" },
    category: "historical",
    neighborhood: "Amasra",
    lat: 41.7203,
    lng: 32.3717,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 35,
    shortDesc: {
      tr: "MS 41-54 yıllarında Roma İmparatoru Claudius adına kayaya oyulmuş, Anadolu'daki tek Roma yol anıtı.",
      en: "Anatolia's sole surviving Roman roadside monument (41–54 AD), featuring a carved eagle and Roman soldier.",
    },
    description: {
      tr: "Amasra'ya 4 km mesafedeki antik Roma yolu üzerinde kayaya oyulmuş insan figürü, Roma kartalı ve Latince kitabesiyle Kuşkayası, askerler için yapılmış 2.000 yıllık bir dinlenme anıtıdır.",
      en: "Carved into cliff rock 4 km from Amasra along an ancient Roman military road, featuring a relief of a legionary, eagle, and Latin inscription.",
    },
    insiderTip: {
      tr: "Amasra'ya inerken tam yol üstünde; hemen yakındaki Bakacak Tepesi'nden Fatih'in 'Çeşm-i Cihan' dediği manzarayı izle!",
      en: "Right on the descent into Amasra—stop at nearby Bakacak Overlook for the famous panoramic view of the peninsula.",
    },
    tags: { tr: ["Roma", "Anıt", "Amasra"], en: ["Roman", "Monument", "Amasra"] },
    mustSee: true,
  },
  {
    id: "bartin-amasra-muzesi",
    cityId: "bartin",
    wikiQuery: "Amasra Museum Bartin",
    name: { tr: "Amasra Müzesi ve Çekiciler Çarşısı", en: "Amasra Museum & Woodcarvers Bazaar" },
    category: "museum",
    neighborhood: "Amasra",
    lat: 41.7478,
    lng: 32.3858,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "1884 yapımı Denizcilik Okulu'nda Helenistik-Ceneviz eserleri ve hemen arkasında 300 yıllık ahşap oymacılar çarşısı.",
      en: "1884 Naval School museum housing Hellenistic & Genoese finds, steps from Amasra's 300-year-old woodcarvers bazaar.",
    },
    description: {
      tr: "4 salonda Amasra'nın 3.000 yıllık denizcilik tarihini sergileyen müze, çıkınca hemen yanındaki Çekiciler Çarşısı'nda şimşir ve ıhlamur ağacından yapılan geleneksel el sanatlarıyla buluşur.",
      en: "Four galleries trace 3,000 years of Black Sea maritime history, opening right onto the historic boxwood-carving stalls of Çekiciler Bazaar.",
    },
    insiderTip: {
      tr: "Çekiciler Çarşısı'ndan şimşir kaşık aldıktan sonra sahilde meşhur 30 malzemeli Amasra salatası + taze balık ye!",
      en: "Pick up a hand-carved boxwood spoon in the bazaar, then enjoy Amasra's famous 30-ingredient salad and fresh fish.",
    },
    tags: { tr: ["Müze", "Çarşı", "Amasra"], en: ["Museum", "Bazaar", "Amasra"] },
  },
  {
    id: "bartin-ulukaya-selalesi",
    cityId: "bartin",
    wikiQuery: "Ulukaya Waterfall Bartin",
    name: { tr: "Ulukaya Şelalesi ve Kanyonu", en: "Ulukaya Waterfall & Canyon" },
    category: "nature",
    neighborhood: "Ulus",
    lat: 41.6228,
    lng: 32.7358,
    rating: 4.7,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Kaya içindeki doğal oyuktan 20 metre yüksekten turkuaz gölete dökülen efsanevi 'Aşk Suyu' şelalesi.",
      en: "Emerald canyon waterfall pouring 20 meters straight out of a natural rock arch into a deep turquoise pool.",
    },
    description: {
      tr: "Küre Dağları Milli Parkı'nın Bartın tarafındaki en güzel noktası Ulukaya Şelalesi, 10 metre genişliğindeki kaya oyuğundan fışkıran suyu ve 1 km'lik kanyonuyla büyüleyicidir.",
      en: "Set on the Bartın edge of Küre Mountains National Park, Ulukaya cascades through a natural stone archway into a crystal-clear canyon pool.",
    },
    insiderTip: {
      tr: "Güneş ışığının kanyon içine dik vurduğu öğle saatlerinde suyun zümrüt rengi en canlı halini alır.",
      en: "Midday sunlight turns the canyon pool vivid emerald green—ideal for photography.",
    },
    tags: { tr: ["Şelale", "Kanyon", "Milli Park"], en: ["Waterfall", "Canyon", "National Park"] },
  },
  {
    id: "bartin-cakraz-plaji",
    cityId: "bartin",
    wikiQuery: "Cakraz Beach Amasra Bartin",
    name: { tr: "Çakraz Plajı ve Bozköy Koyu", en: "Çakraz Beach & Bozköy Cove" },
    category: "nature",
    neighborhood: "Amasra",
    lat: 41.7875,
    lng: 32.4956,
    rating: 4.6,
    reviewCount: 4600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 150,
    shortDesc: {
      tr: "Amasra'ya 14 km mesafede yemyeşil tepelerle çevrili sakin balıkçı köyü ve tertemiz kumsal.",
      en: "Relaxed fishing village and sandy bay surrounded by green hills just 14 km east of Amasra.",
    },
    description: {
      tr: "Amasra'nın yaz kalabalığından kaçmak isteyenlerin favorisi Çakraz, uzun kumsalı, temiz denizi ve köy lokantalarıyla huzurlu bir Karadeniz yazlık durağıdır.",
      en: "A quieter alternative to Amasra, Çakraz pairs a wide golden beach with cozy family-run seaside pensions and fish cafes.",
    },
    insiderTip: {
      tr: "Hemen yanındaki Bozköy Plajı daha da sakindir; akşamüstü sahilde gün batımı nefis olur.",
      en: "Head 5 minutes over to neighboring Bozköy Cove for an even quieter swim.",
    },
    tags: { tr: ["Plaj", "Balıkçı Köyü", "Karadeniz"], en: ["Beach", "Fishing Village", "Black Sea"] },
  },
  {
    id: "bartin-kemerkopru-irmagi",
    cityId: "bartin",
    wikiQuery: "Bartin River historic houses",
    name: { tr: "Bartın Irmağı ve Tarihi Bartın Evleri", en: "Bartın River & Historic Wooden Houses" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 41.6358,
    lng: 32.3372,
    rating: 4.6,
    reviewCount: 3200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 60,
    shortDesc: {
      tr: "Türkiye'de üzerinde ulaşım yapılabilen tek ırmak, tarihi Kemerköprü ve 200 yıllık cumbalı ahşap Bartın evleri.",
      en: "Turkey's only navigable river, lined with 200-year-old bay-windowed Ottoman wooden mansions and stone bridges.",
    },
    description: {
      tr: "Antik çağda 'Parthenios' (Sular İlahı) adıyla anılan Bartın Irmağı, şehir merkezindeki tarihi ahşap konakları ve Salı-Cuma kurulan 200 yıllık Galla Bazarı (Kadınlar Pazarı) ile otantik bir atmosfer sunar.",
      en: "Known in antiquity as the Parthenios, the Bartın River winds past preserved Ottoman timber houses and the 200-year-old women's farmers market.",
    },
    insiderTip: {
      tr: "Salı veya Cuma günü gidersen 200 yıllık Galla Bazarı'nda köy kadınlarının taze organik ürünlerini mutlaka gör!",
      en: "Visit on Tuesday or Friday to experience the 200-year-old Galla Bazarı women's organic market.",
    },
    tags: { tr: ["Irmak", "Tarihi Evler", "Pazar"], en: ["River", "Historic Houses", "Market"] },
  },
  {
    id: "bartin-mugada-sahili",
    cityId: "bartin",
    wikiQuery: "Mugada Beach Bartin",
    name: { tr: "Mugada Sahili ve Kızılkum", en: "Mugada Beach & Kızılkum" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 41.6639,
    lng: 32.2286,
    rating: 4.6,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "İnkumu'nun batısında daha doğal, sakin ve geniş kumsallı Karadeniz sahili; kamp ve gün batımı noktası.",
      en: "Wide, unspoiled Black Sea sandy beach west of İnkumu—popular for camping, swimming, and dramatic sunsets.",
    },
    description: {
      tr: "Güzelcehisar Lav Sütunları'na çok yakın olan Mugada, ince kumu, orman sırtları ve sakin atmosferiyle yaz aylarında Bartınlıların en sevdiği deniz kaçamağıdır.",
      en: "Minutes from the Güzelcehisar Basalt Columns, Mugada offers a peaceful stretch of fine sand backed by forested hills.",
    },
    insiderTip: {
      tr: "Güzelcehisar Lav Sütunları ile aynı sahil şeridinde; ikisini tek bir yaz gününde birleştir.",
      en: "Combine with nearby Güzelcehisar Lava Columns for a full scenic coastal day.",
    },
    tags: { tr: ["Plaj", "Kamp", "Gün Batımı"], en: ["Beach", "Camping", "Sunset"] },
  },

  // ORDU (+6)
  {
    id: "ordu-ulugol",
    cityId: "ordu",
    wikiQuery: "Ulugol Nature Park Ordu",
    name: { tr: "Ulugöl Tabiat Parkı (Gölköy)", en: "Ulugöl Crater Lake Nature Park" },
    category: "nature",
    neighborhood: "Gölköy",
    lat: 40.6317,
    lng: 37.5525,
    rating: 4.8,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik araç girişi", en: "Budget park entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "1.200 metre rakımda kayın, gürgen ve akçaağaç ormanlarıyla çevrili, sonbaharda renk cümbüşüne dönen krater gölü.",
      en: "1,200m crater lake ringed by beech and maple forests that explode into vivid crimson and gold every autumn.",
    },
    description: {
      tr: "Ordu'nun en büyük gölü olan Ulugöl, 3 ayrı heyelan/krater gölü, göl çevresi yürüyüş parkuru ve ahşap iskeleleriyle Karadeniz'in en fotojenik doğa parklarındandır.",
      en: "Ordu's largest natural lake, featuring wooden piers, peaceful lakeside trails, and mirror-like forest reflections.",
    },
    insiderTip: {
      tr: "Ekim sonu – Kasım başı Türkiye'nin en iyi sonbahar fotoğraf noktalarından biridir; sabah sisiyle büyüleyicidir.",
      en: "Late October to early November delivers some of Turkey's finest autumn foliage reflections.",
    },
    tags: { tr: ["Göl", "Sonbahar", "Doğa Parkı"], en: ["Lake", "Autumn", "Nature Park"] },
    mustSee: true,
  },
  {
    id: "ordu-cambasi-yaylasi",
    cityId: "ordu",
    wikiQuery: "Cambasi Plateau Ordu",
    name: { tr: "Çambaşı Yaylası ve Doğa Tesisi", en: "Çambaşı Plateau & Ski Center" },
    category: "nature",
    neighborhood: "Kabadüz",
    lat: 40.6311,
    lng: 37.9436,
    rating: 4.8,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Yayla ücretsiz, kayak ücretli", en: "Plateau free, ski lifts extra" },
    hours: "24 saat / 24/7",
    durationMinutes: 150,
    shortDesc: {
      tr: "2.000 metre rakımda Türkiye'nin denize en yakın kayak merkezi ve yazın serin yayla obaları.",
      en: "2,000m alpine plateau hosting Turkey's closest ski resort to the sea in winter and lush meadows in summer.",
    },
    description: {
      tr: "Ordu merkezine 54 km uzaklıktaki Çambaşı Yaylası, 72 obası, modern kayak pistleri, bungalovları ve tertemiz yayla havasıyla dört mevsim canlıdır.",
      en: "Just 54 km from the Black Sea coast, Çambaşı offers snowy ski runs in winter and wildflower-dotted highland meadows in summer.",
    },
    insiderTip: {
      tr: "Yayla merkezinde odun ateşinde pişen taze yayla eti ve Ordu pidesi mutlaka dene.",
      en: "Try local highland grilled meats and fresh Ordu pide at the plateau center.",
    },
    tags: { tr: ["Yayla", "Kayak", "Doğa"], en: ["Plateau", "Skiing", "Nature"] },
  },
  {
    id: "ordu-kurul-kalesi",
    cityId: "ordu",
    wikiQuery: "Kurul Castle Cybele Ordu",
    name: { tr: "Kurul Kalesi (Kibele Heykeli'nin Bulunduğu Antik Kale)", en: "Kurul Ancient Fortress (Cybele Site)" },
    category: "historical",
    neighborhood: "Altınordu",
    lat: 40.9167,
    lng: 37.9711,
    rating: 4.7,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:30",
    durationMinutes: 75,
    shortDesc: {
      tr: "2.100 yıllık mermer Ana Tanrıça Kibele heykelinin bulunduğu, sarp kayalık zirvedeki antik Pontus kalesi.",
      en: "Dramatic cliff-top Pontic fortress where the famous 2,100-year-old marble Mother Goddess Cybele statue was discovered.",
    },
    description: {
      tr: "Kral VI. Mithridates döneminden kalma Kurul Kalesi, 300 basamaklı antik taş merdivenleri, 200 kg'lık tahtında oturan Kibele heykelinin çıkarıldığı kapısı ve tüm Melet Vadisi manzarasıyla eşsizdir.",
      en: "Built under King Mithridates VI, Kurul Fortress features 300 rock-cut steps and panoramic views over the Black Sea hills.",
    },
    insiderTip: {
      tr: "Ordu merkezine yalnızca 13 km; zirveye çıkış 15-20 dakika sürer, spor ayakkabı giy.",
      en: "Just 13 km from downtown Ordu—wear sneakers for the 20-minute stone-stair climb.",
    },
    tags: { tr: ["Antik Kale", "Kibele", "Arkeoloji"], en: ["Ancient Fortress", "Archaeology", "Views"] },
  },
  {
    id: "ordu-hoynat-adasi",
    cityId: "ordu",
    wikiQuery: "Hoynat Island Persembe Ordu",
    name: { tr: "Hoynat Adası ve Kuş Cenneti (Perşembe)", en: "Hoynat Island & Seabird Sanctuary" },
    category: "nature",
    neighborhood: "Perşembe",
    lat: 41.1186,
    lng: 37.7289,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Türkiye'de tepeli karabatakların yuva yaptığı tek ada; eski gemicilerin sığınağı ve Yason Burnu yolunun incisi.",
      en: "Tiny rocky coastal islet—Turkey's sole nesting ground for European shags—right along the scenic Perşembe coast.",
    },
    description: {
      tr: "Sakin Şehir (Cittaslow) Perşembe kıyısında yer alan Hoynat Adası, üzerindeki tarihi sur kalıntıları, binlerce deniz kuşu ve seyir terasıyla Karadeniz'in en zarif sahil duraklarındandır.",
      en: "Located off Cittaslow Perşembe, Hoynat Island protects rare seabird colonies and historic coastal ruins.",
    },
    insiderTip: {
      tr: "Yason Burnu'na giderken tam yol üzerinde; seyir terasında durup fotoğraf çek ve Perşembe'de cevizli helva al.",
      en: "Stop at the roadside viewing deck on your way to Cape Jason (Yason Burnu).",
    },
    tags: { tr: ["Ada", "Kuş Cenneti", "Sakin Şehir"], en: ["Island", "Seabirds", "Cittaslow"] },
  },
  {
    id: "ordu-pasaoğlu-konagi",
    cityId: "ordu",
    wikiQuery: "Pasaoglu Mansion Museum Ordu",
    name: { tr: "Paşaoğlu Konağı ve Etnografya Müzesi", en: "Paşaoğlu Mansion & Ethnography Museum" },
    category: "museum",
    neighborhood: "Altınordu",
    lat: 40.9854,
    lng: 37.8782,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "1896 yapımı kesme taş ve ahşap işçilikli 3 katlı Osmanlı konağı; Ordu'nun geleneksel yaşam kültürü.",
      en: "Ornate 1896 three-story Ottoman stone mansion preserving traditional Black Sea interiors and crafts.",
    },
    description: {
      tr: "Ünye taşından yapılan 19. yüzyıl başyapıtı Paşaoğlu Konağı, silahlar, takılar, geleneksel kıyafetler ve dönem odalarıyla Ordu şehir merkezindeki en güzel kültür durağıdır.",
      en: "Crafted from local Ünye stone in 1896, this graceful mansion showcases historic costumes, metalwork, and furnished Ottoman parlors.",
    },
    insiderTip: {
      tr: "Boztepe Teleferik istasyonuna yürüme mesafesinde; ücretsiz girişli ve çok şık bir durak.",
      en: "Walking distance from the Boztepe Cable Car—free admission and beautifully preserved.",
    },
    tags: { tr: ["Konak", "Müze", "Osmanlı"], en: ["Mansion", "Museum", "Ottoman"] },
  },
  {
    id: "ordu-ciseli-selalesi",
    cityId: "ordu",
    wikiQuery: "Ciseli Waterfall Ordu",
    name: { tr: "Çiseli (Karaoluk) Şelalesi", en: "Çiseli Waterfall & Natural Pool" },
    category: "nature",
    neighborhood: "Altınordu",
    lat: 40.8924,
    lng: 37.9436,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Ordu merkezine 25 km mesafede fındık bahçeleri arasından ulaşılan doğal yüzme göletli serin şelale.",
      en: "Hidden forest waterfall with a crystal-clear natural swimming pool just 25 km from downtown Ordu.",
    },
    description: {
      tr: "Karaoluk Köyü'ndeki Çiseli Şelalesi, yaz sıcaklarında buz gibi doğal göletinde yüzmek ve yeşilin her tonu içinde piknik yapmak isteyenlerin favori kaçış noktasıdır.",
      en: "Tucked among hazelnut groves in Karaoluk village, Çiseli Waterfall tumbles into a refreshing turquoise pool.",
    },
    insiderTip: {
      tr: "Kurul Kalesi ile çok yakın; yazın yanına mayo ve havlu alırsan doğal gölette serinleyebilirsin.",
      en: "Very close to Kurul Fortress—bring swimwear in summer for a dip in the clear pool.",
    },
    tags: { tr: ["Şelale", "Yüzme", "Doğa"], en: ["Waterfall", "Swimming", "Nature"] },
  },

  // GİRESUN (+6)
  {
    id: "giresun-kumbet-yaylasi",
    cityId: "giresun",
    wikiQuery: "Kumbet Plateau Giresun",
    name: { tr: "Kümbet Yaylası (Doğu Karadeniz'in En Ünlü Yaylası)", en: "Kümbet Highland Plateau" },
    category: "nature",
    neighborhood: "Dereli",
    lat: 40.5628,
    lng: 38.4389,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "1.640 metre rakımda ladin ormanları, renkli yayla çiçekleri, Aymaç Seyir Tepesi ve Temmuz yayla şenlikleri.",
      en: "1,640m alpine meadow surrounded by spruce forests, scenic Aymaç Hill, and vibrant summer highland festivals.",
    },
    description: {
      tr: "Giresun merkezine 60 km mesafedeki Kümbet Yaylası, Kuzalan Şelalesi ve Mavi Göl yolunun devamında yer alır; serin yayla havası, ahşap evleri ve yöresel lezzetleriyle ünlüdür.",
      en: "Located 60 km inland past Kuzalan Blue Lake, Kümbet is Giresun's premier highland getaway with lush pastures and crisp mountain air.",
    },
    insiderTip: {
      tr: "Kuzalan Şelalesi → Mavi Göl → Kümbet Yaylası üçlüsünü Dereli vadisinde tek bir günde yap!",
      en: "Follow the Dereli valley road to link Kuzalan Waterfall, Blue Lake, and Kümbet Plateau in one epic day.",
    },
    tags: { tr: ["Yayla", "Orman", "Doğa"], en: ["Plateau", "Forest", "Nature"] },
    mustSee: true,
  },
  {
    id: "giresun-zeytinlik-semti",
    cityId: "giresun",
    wikiQuery: "Zeytinlik historic houses Giresun",
    name: { tr: "Tarihi Zeytinlik Semti (Gogora Kilisesi & Konaklar)", en: "Historic Zeytinlik Quarter" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 40.9178,
    lng: 38.3849,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 60,
    shortDesc: {
      tr: "19. yüzyıl Rum ve Osmanlı mimarisinin 80'den fazla tescilli taş-ahşap konağıyla korunan kentsel sit alanı.",
      en: "Protected 19th-century hillside quarter with 80+ restored stone-and-timber mansions and cobblestone stairs.",
    },
    description: {
      tr: "Giresun Kalesi'nin doğu yamacında yer alan Zeytinlik Semti, Marsilya kiremitli cumbalı evleri, dar taş merdivenleri ve sanat kafeleriyle kentin en fotojenik mahallesidir.",
      en: "Clinging to the eastern slope of Giresun Castle, Zeytinlik preserves 19th-century Marseille-tiled mansions and quiet sea-view lanes.",
    },
    insiderTip: {
      tr: "Giresun Kalesi'nden inerken Zeytinlik sokaklarından yürüyüp tarihi konaklarda kahve molası ver.",
      en: "Stroll down from Giresun Castle through Zeytinlik's cobblestone alleys for coffee in a restored mansion.",
    },
    tags: { tr: ["Tarihi Semt", "Konaklar", "Fotoğraf"], en: ["Old Quarter", "Mansions", "Photography"] },
  },
  {
    id: "giresun-muzesi",
    cityId: "giresun",
    wikiQuery: "Giresun Museum Gogora Church",
    name: { tr: "Giresun Müzesi (18. Yüzyıl Gogora Kilisesi)", en: "Giresun Museum (Historic Gogora Church)" },
    category: "museum",
    neighborhood: "Zeytinlik, Merkez",
    lat: 40.9182,
    lng: 38.3878,
    rating: 4.7,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "18. yüzyılda kesme taştan inşa edilen tarihi Gogora Kilisesi içinde Tunç Çağı'ndan Osmanlı'ya Giresun tarihi.",
      en: "18th-century cut-stone Gogora Church housing Bronze Age, Hellenistic, Byzantine, and Ottoman artifacts.",
    },
    description: {
      tr: "Zeytinlik Semti'nin girişinde yer alan tarihi kilise binası, 1988'den beri müze olarak hizmet veriyor ve bölgenin denizcilik, tarım ve çok kültürlü tarihini sergiliyor.",
      en: "Standing at the edge of Zeytinlik, this graceful 18th-century stone church showcases ancient sculptures, coins, and regional ethnographic treasures.",
    },
    insiderTip: {
      tr: "Giriş ücretsiz; bahçedeki antik taş kabartmaları ve hemen arkasındaki Zeytinlik sokaklarını birlikte gez.",
      en: "Free entry—combine with a walk through the historic Zeytinlik mansions right behind it.",
    },
    tags: { tr: ["Müze", "Kilise", "Tarih"], en: ["Museum", "Church", "History"] },
  },
  {
    id: "giresun-kulakkaya-yaylasi",
    cityId: "giresun",
    wikiQuery: "Kulakkaya Plateau Giresun",
    name: { tr: "Kulakkaya Yaylası ve Despot Kayası", en: "Kulakkaya Plateau & Alpine Forests" },
    category: "nature",
    neighborhood: "Yavuzkemal, Dereli",
    lat: 40.7019,
    lng: 38.3489,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "1.700 metre rakımda Alpleri andıran çam ormanları, yürüyüş yolları ve bulutların dans ettiği seyir noktaları.",
      en: "1,700m Swiss-Alps-like pine plateau offering crisp highland walks, traditional wooden lodges, and sweeping cloud views.",
    },
    description: {
      tr: "Giresun'un en kolay ulaşılabilen ve en bakımlı yaylalarından Kulakkaya, orman içi yürüyüş parkurları, dağ evleri ve hemen yakınındaki Despot Kayası ile dört mevsim büyüleyicidir.",
      en: "One of Giresun's most accessible and picturesque plateaus, surrounded by dense spruce woods and dramatic highland ridges.",
    },
    insiderTip: {
      tr: "Kışın karlı manzarası da yazın serinliği kadar efsanedir; yayla tereyağlı kahvaltı yapmadan dönme.",
      en: "Equally magical under winter snow or summer wildflowers—don't skip a local highland butter breakfast.",
    },
    tags: { tr: ["Yayla", "Orman", "Manzara"], en: ["Plateau", "Forest", "Views"] },
  },
  {
    id: "giresun-tirebolu-kalesi",
    cityId: "giresun",
    wikiQuery: "Tirebolu Castle Giresun",
    name: { tr: "Tirebolu (Saint Jean) Kalesi ve Çay Bahçeleri", en: "Tirebolu (St. John) Sea Castle" },
    category: "historical",
    neighborhood: "Tirebolu",
    lat: 41.0078,
    lng: 38.8142,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 22:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Karadeniz'e uzanan sarp bir yarımada üzerindeki 13. yüzyıl kalesi ve meşhur Tirebolu 42 çayı eşliğinde deniz manzarası.",
      en: "13th-century peninsula fortress jutting into the Black Sea, famed for its panoramic tea garden.",
    },
    description: {
      tr: "Antik çağda 'Üç Şehir' (Tripolis) adıyla bilinen Tirebolu'nun simgesi Saint Jean Kalesi, üç yanı denizle çevrili surları ve kale içindeki huzurlu çay bahçesiyle Karadeniz sahilinin incisidir.",
      en: "Crowning a rocky headland in historic Tirebolu, St. John Castle offers 270-degree Black Sea views and famous local Tirebolu tea.",
    },
    insiderTip: {
      tr: "Kalede meşhur Tirebolu 42 çayı içip Tirebolu'nun ünlü çıtır pidesinden tatmadan yola devam etme!",
      en: "Sip famous Tirebolu No. 42 black tea right on the castle ramparts overlooking the waves.",
    },
    tags: { tr: ["Kale", "Karadeniz", "Çay"], en: ["Castle", "Black Sea", "Tea"] },
  },
  {
    id: "giresun-goksu-travertenleri",
    cityId: "giresun",
    wikiQuery: "Goksu Travertines Dereli Giresun",
    name: { tr: "Göksu Travertenleri (Karadeniz'in Pamukkale'si)", en: "Göksu Turquoise Travertines" },
    category: "nature",
    neighborhood: "Pınarlar, Dereli",
    lat: 40.6681,
    lng: 38.4586,
    rating: 4.7,
    reviewCount: 5100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:30 - 19:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Mineralli sodalı suların oluşturduğu turkuaz renkli teras havuzları; 'Karadeniz'in Pamukkale'si'.",
      en: "Mineral-rich turquoise terraced pools nicknamed the 'Pamukkale of the Black Sea' in Dereli Valley.",
    },
    description: {
      tr: "Mavi Göl'ün hemen yakınındaki Pınarlar Köyü'nde mineralli suyun beyaz-turkuaz teraslar oluşturmasıyla ortaya çıkan Göksu Travertenleri, yemyeşil orman fonunda benzersiz bir fotoğraf durağıdır.",
      en: "Just minutes from Kuzalan Blue Lake, these shimmering turquoise mineral terraces sit framed by lush green Black Sea mountains.",
    },
    insiderTip: {
      tr: "Mavi Göl'e 5 dakika mesafede; ikisini mutlaka aynı durakta gör!",
      en: "Only 5 minutes from Kuzalan Blue Lake—an effortless two-in-one stop.",
    },
    tags: { tr: ["Traverten", "Turkuaz", "Doğa"], en: ["Travertines", "Turquoise", "Nature"] },
  },

  // TOKAT (+6)
  {
    id: "tokat-kalesi",
    cityId: "tokat",
    wikiQuery: "Tokat Castle",
    name: { tr: "Tokat Kalesi ve Ceylan Yolu", en: "Tokat Castle" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.3156,
    lng: 36.5494,
    rating: 4.6,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Sarp kayalık zirvede 28 burçlu tarihi kale; Kazıklı Voyvoda'nın (Drakula) bir dönem tutulduğu zindanlar.",
      en: "Dramatic cliff-top fortress with 28 towers and medieval dungeons where Vlad the Impaler (Dracula) was reportedly held.",
    },
    description: {
      tr: "5-6. yüzyıllarda temeli atılan ve Selçuklu-Osmanlı dönemlerinde güçlendirilen Tokat Kalesi, 362 basamaklı gizli su tüneli ve tüm Yeşilırmak vadisini kucaklayan manzarasıyla etkileyicidir.",
      en: "Standing on a sheer rocky peak above old Tokat, this medieval citadel features secret water tunnels and legends of Vlad the Impaler.",
    },
    insiderTip: {
      tr: "Kalenin hemen altındaki Sulusokak'ta 900 adım içinde 900 yıllık Selçuklu ve Osmanlı eserlerini görebilirsin.",
      en: "Explore historic Sulusokak right at the foot of the castle—900 years of history within 900 steps.",
    },
    tags: { tr: ["Kale", "Tarih", "Manzara"], en: ["Castle", "History", "Views"] },
    mustSee: true,
  },
  {
    id: "tokat-muzesi-arastali-bedesten",
    cityId: "tokat",
    wikiQuery: "Tokat Museum Arastali Bedesten",
    name: { tr: "Tokat Müzesi (Arastalı Bedesten)", en: "Tokat Museum (Arastalı Bedesten)" },
    category: "museum",
    neighborhood: "Sulusokak, Merkez",
    lat: 40.3125,
    lng: 36.5518,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "15. yüzyıl Osmanlı Bedesteni içinde Hitit kılıcı, Roma hazineleri ve ünlü Tokat yazmacılık geleneği.",
      en: "15th-century Ottoman covered bazaar housing rare Hittite bronze swords, Roman treasures, and local heritage.",
    },
    description: {
      tr: "Sulusokak'ın kalbindeki görkemli 9 kubbeli Arastalı Bedesten'de yer alan Tokat Müzesi, Maşat Höyük Hitit tabletleri, nadir İslami sikkeler ve etnografik koleksiyonuyla büyüleyicidir.",
      en: "Housed inside a nine-domed 15th-century stone bedesten, showcasing Hittite cuneiform tablets, ancient coins, and Ottoman crafts.",
    },
    insiderTip: {
      tr: "Müzenin hemen yanındaki Gök Medrese ve Yağıbasan Medresesi ile birlikte tam bir Selçuklu-Osmanlı kültür turu yap.",
      en: "Walk 2 minutes to the neighboring Gök Medrese and Yağıbasan Madrasa.",
    },
    tags: { tr: ["Müze", "Bedesten", "Hitit"], en: ["Museum", "Bedesten", "Hittite"] },
  },
  {
    id: "tokat-gok-medrese",
    cityId: "tokat",
    wikiQuery: "Gok Medrese Tokat",
    name: { tr: "Gök Medrese (Pervane Bey Darüşşifası)", en: "Gök Medrese (Blue Madrasa)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.3141,
    lng: 36.5539,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 40,
    shortDesc: {
      tr: "1277 yapımı iki katlı Anadolu Selçuklu başyapıtı; avluyu saran turkuaz çinileri ve zarif taş eyvanları.",
      en: "1277 two-story Seljuk masterpiece adorned with turquoise-blue tilework and carved stone iwans.",
    },
    description: {
      tr: "Anadolu Selçuklu döneminin en zarif iki katlı medreselerinden biri olan Gök Medrese, adını duvarlarını süsleyen gök mavisi (firuze) çinilerden alır.",
      en: "Named after its sky-blue turquoise glazed tiles, this two-story 13th-century Seljuk madrasa is an architectural jewel of Tokat.",
    },
    insiderTip: {
      tr: "Avlunun üst kat galerisine çıkıp turkuaz çini detaylarını ve taş kemerleri yakından fotoğrafla.",
      en: "Head up to the second-floor arcade for close-up views of the turquoise Seljuk tilework.",
    },
    tags: { tr: ["Selçuklu", "Çini", "Mimari"], en: ["Seljuk", "Tiles", "Architecture"] },
  },
  {
    id: "tokat-saat-kulesi",
    cityId: "tokat",
    wikiQuery: "Tokat Clock Tower",
    name: { tr: "Tokat Saat Kulesi ve Latifoğlu Konağı", en: "Tokat Clock Tower & Latifoğlu Mansion" },
    category: "culture",
    neighborhood: "Behzat, Merkez",
    lat: 40.3106,
    lng: 36.5542,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 50,
    shortDesc: {
      tr: "1902 yapımı 33 metrelik zarif kesme taş saat kulesi ve 1746 tarihli barok tavanlı Latifoğlu Konağı.",
      en: "1902 33-meter stone clock tower paired with the 1746 Latifoğlu Ottoman Mansion Museum.",
    },
    description: {
      tr: "Sultan II. Abdülhamid'in tahta çıkışının 25. yılı anısına halkın bağışlarıyla yapılan Saat Kulesi ve yakınındaki 18. yüzyıl Latifoğlu Konağı, Tokat'ın zarif Osmanlı mirasını yansıtır.",
      en: "Built in 1902 from local cut stone, the Clock Tower anchors downtown Tokat near the ornate 18th-century Latifoğlu Mansion.",
    },
    insiderTip: {
      tr: "Taşhan'da meşhur el baskısı Tokat yazması (başörtüsü/şal) alıp akşam yemeğinde gerçek Tokat kebabı ye!",
      en: "Browse hand-printed Tokat woodblock textiles in nearby Taşhan and don't miss authentic Tokat kebab.",
    },
    tags: { tr: ["Saat Kulesi", "Konak", "Osmanlı"], en: ["Clock Tower", "Mansion", "Ottoman"] },
  },
  {
    id: "tokat-kaz-golu",
    cityId: "tokat",
    wikiQuery: "Kaz Lake Bird Sanctuary Tokat",
    name: { tr: "Kaz Gölü Kuş Cenneti (Pazar)", en: "Lake Kaz Bird Sanctuary" },
    category: "nature",
    neighborhood: "Pazar",
    lat: 40.2836,
    lng: 36.1614,
    rating: 4.6,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "108 kuş türü, manda sürüleri ve göl üstüne uzanan ahşap kuş gözlem kuleleriyle huzurlu sulak alan.",
      en: "Tranquil wetland reserve with 108 bird species, water buffalo herds, and wooden observation towers.",
    },
    description: {
      tr: "Ballıca Mağarası'na çok yakın konumdaki Kaz Gölü, göçmen kuşların mola noktası olup ahşap yürüyüş iskeleleri ve seyir kuleleriyle doğa severlere sakin bir mola sunar.",
      en: "Minutes from Ballıca Cave, Lake Kaz features wooden boardwalks and watchtowers overlooking reed-lined bird habitats.",
    },
    insiderTip: {
      tr: "Ballıca Mağarası gezisinin hemen ardından 15 dakikalık sürüşle buraya uğrayıp gün batımını izle.",
      en: "Just a 15-minute drive from Ballıca Cave—stop by at sunset for peaceful wetland views.",
    },
    tags: { tr: ["Kuş Cenneti", "Göl", "Doğa"], en: ["Birdwatching", "Lake", "Nature"] },
  },
  {
    id: "tokat-niksar-kalesi",
    cityId: "tokat",
    wikiQuery: "Niksar Castle Tokat",
    name: { tr: "Niksar Kalesi ve Yağıbasan Medresesi (UNESCO Geçici)", en: "Niksar Castle & Yağıbasan Madrasa" },
    category: "historical",
    neighborhood: "Niksar",
    lat: 40.5919,
    lng: 36.9525,
    rating: 4.7,
    reviewCount: 2600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Danişmendlilerin başkenti Niksar'da Türkiye'nin ikinci büyük kalesi ve 1157 yapımı Anadolu'nun ilk tıp medresesi.",
      en: "Danişmend capital featuring Turkey's second-largest castle and Anatolia's earliest medical madrasa (1157).",
    },
    description: {
      tr: "UNESCO Geçici Listesi'ndeki Niksar, Roma-Bizans-Danişmend katmanlarını taşıyan devasa kalesi, 1157 tarihli Yağıbasan Medresesi ve Leylekli Köprüsü ile Anadolu Türk tarihinin ilk başkentlerindendir.",
      en: "A UNESCO-tentative historic capital uniting a massive hilltop citadel, the 1157 Yağıbasan Madrasa, and the medieval Stork Bridge.",
    },
    insiderTip: {
      tr: "Niksar'ın meşhur ince kabuklu cevizinden ve Niksar Ayvaz suyundan tatmadan ayrılma.",
      en: "Pick up famous thin-shelled Niksar walnuts in the historic town center.",
    },
    tags: { tr: ["UNESCO", "Danişmend", "Kale"], en: ["UNESCO", "Medieval", "Castle"] },
  },

  // SİVAS (+6)
  {
    id: "sivas-gok-medrese",
    cityId: "sivas",
    wikiQuery: "Gok Medrese Sivas",
    name: { tr: "Sivas Gök Medrese (Vakıf Müzesi)", en: "Sivas Gök Medrese (Blue Madrasa)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.7445,
    lng: 37.0172,
    rating: 4.9,
    reviewCount: 6400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "1271 yapımı Selçuklu şaheseri; mermer taç kapısındaki 12 hayvanlı Türk takvimi ve hayat ağacı kabartmaları.",
      en: "1271 Seljuk architectural jewel famed for its marble portal carved with the Tree of Life and 12-animal Turkic zodiac.",
    },
    description: {
      tr: "Vezir Sahip Ata tarafından 1271'de yaptırılan Gök Medrese, turkuaz çinili ikiz minareleri ve Anadolu taş oymacılığının zirvesi sayılan mermer taç kapısıyla Sivas'ın en zarif eseridir.",
      en: "Commissioned in 1271, Gök Medrese pairs turquoise-tiled twin minarets with one of the finest carved marble portals in Islamic art.",
    },
    insiderTip: {
      tr: "Taç kapının sol ve sağındaki minik hayvan başı kabartmalarını (12 hayvanlı Türk takvimi) mutlaka yakından incele!",
      en: "Look closely at the marble portal to spot the tiny carved animal heads of the ancient 12-animal Turkic calendar.",
    },
    tags: { tr: ["Selçuklu", "Taş Oymacılığı", "Müze"], en: ["Seljuk", "Stone Carving", "Museum"] },
    mustSee: true,
  },
  {
    id: "sivas-sifaiye-medresesi",
    cityId: "sivas",
    wikiQuery: "Sifaiye Madrasa Sivas",
    name: { tr: "Şifaiye Medresesi (1217 Selçuklu Tıp Merkezi)", en: "Şifaiye Madrasa (1217 Medical School)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.7484,
    lng: 37.0146,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Çifte Minareli Medrese'nin tam karşısında 1217 yapımı Anadolu'nun en büyük Selçuklu darüşşifası ve tıp okulu.",
      en: "Anatolia's largest Seljuk hospital and medical school (1217), facing the Twin Minaret Madrasa.",
    },
    description: {
      tr: "Sultan I. İzzeddin Keykavus'un 1217'de yaptırdığı Şifaiye Medresesi, güneş ve ay rölyefli taç kapısı, Sultan'ın çinili türbesi ve bugün çay-el sanatları avlusuyla Sivas Meydanı'nın kalbidir.",
      en: "Built in 1217 by Sultan Kaykaus I, this monumental hospital preserves sun-and-moon portal reliefs and the Sultan's turquoise-tiled mausoleum.",
    },
    insiderTip: {
      tr: "Çifte Minareli Medrese, Şifaiye, Buruciye ve Kongre Müzesi hepsi aynı meydanda — 100 metrede 800 yıllık tarih!",
      en: "Right on Sivas's historic square alongside Twin Minaret, Buruciye, and Congress Museum—800 years of history in one plaza.",
    },
    tags: { tr: ["Selçuklu", "Tıp Tarihi", "Meydan"], en: ["Seljuk", "Medical History", "Square"] },
  },
  {
    id: "sivas-gokpinar-golu",
    cityId: "sivas",
    wikiQuery: "Gokpinar Lake Gurun Sivas",
    name: { tr: "Gökpınar Gölü (Gürün)", en: "Gökpınar Turquoise Lake" },
    category: "nature",
    neighborhood: "Gürün",
    lat: 38.6561,
    lng: 37.3025,
    rating: 4.8,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "15 metre derinliğine rağmen dibindeki her taşın göründüğü, Maldivler'i andıran doğal turkuaz akvaryum göl.",
      en: "Crystal-clear 15m-deep turquoise spring lake so transparent you can count pebbles on the bottom.",
    },
    description: {
      tr: "Tabandan kaynayan berrak sularla beslenen Gökpınar Gölü, güneşin açısına göre mavi, turkuaz ve zümrüt tonlarına bürünen rengi ve alabalık tesisleriyle 'Bozkırın Nazar Boncuğu' olarak bilinir.",
      en: "Fed by pure underwater springs, Gökpınar shifts between sapphire and bright turquoise all day—nicknamed the 'Evil-Eye Bead of the Steppe.'",
    },
    insiderTip: {
      tr: "Güneşin tepeye çıktığı 11:00 – 15:00 saatleri arasında suyun turkuaz rengi en büyüleyici tonuna ulaşır!",
      en: "Visit between 11:00 AM and 3:00 PM when overhead sun turns the water dazzling electric turquoise.",
    },
    tags: { tr: ["Turkuaz Göl", "Doğa Harikası", "Fotoğraf"], en: ["Turquoise Lake", "Nature", "Photography"] },
    mustSee: true,
  },
  {
    id: "sivas-kangal-balikli-kaplica",
    cityId: "sivas",
    wikiQuery: "Kangal Fish Spring Sivas",
    name: { tr: "Kangal Balıklı Kaplıcası", en: "Kangal Doctor Fish Thermal Springs" },
    category: "nature",
    neighborhood: "Kangal",
    lat: 39.3175,
    lng: 37.4547,
    rating: 4.6,
    reviewCount: 3900,
    priceLevel: "moderate",
    entryFee: { tr: "Tesis girişi ücretli", en: "Thermal facility entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "37°C şifalı termal sularda yaşayan dünyaca ünlü 'Doktor Balıklar' (Garra rufa) ile benzersiz doğal spa.",
      en: "World-famous natural 37°C thermal pools inhabited by gentle Garra rufa 'Doctor Fish.'",
    },
    description: {
      tr: "Dünyanın dört bir yanından cilt sağlığı ve şifa için ziyaret edilen Kangal Balıklı Kaplıcası, selenyum zengini sıcak kaynak suları ve ölü derileri temizleyen doktor balıklarıyla eşsizdir.",
      en: "Drawing wellness travelers from across the globe, Kangal's selenium-rich warm pools are the original natural habitat of Garra rufa doctor fish.",
    },
    insiderTip: {
      tr: "Günübirlik havuz kullanımı da mevcut; gitmeden önce cildine krem veya parfüm sürmemen gerekiyor.",
      en: "Day passes are available—avoid applying lotions or sunscreen before entering the fish pools.",
    },
    tags: { tr: ["Termal", "Doktor Balık", "Şifa"], en: ["Thermal", "Doctor Fish", "Wellness"] },
  },
  {
    id: "sivas-asik-veysel-muzesi",
    cityId: "sivas",
    wikiQuery: "Asik Veysel Museum Sivrialan Sivas",
    name: { tr: "Âşık Veysel Müzesi (Sivrialan Köyü)", en: "Âşık Veysel Folk Poet Museum" },
    category: "museum",
    neighborhood: "Sivrialan, Şarkışla",
    lat: 39.2578,
    lng: 36.6831,
    rating: 4.9,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Büyük halk ozanı Âşık Veysel'in yaşadığı ev, sazı, kişisel eşyaları ve 'Uzun İnce Bir Yoldayım' mirası.",
      en: "Home museum of Turkey's beloved blind folk poet Âşık Veysel, preserving his bağlama lute and personal rooms.",
    },
    description: {
      tr: "UNESCO'nun 2023'ü anma yılı ilan ettiği büyük ozan Âşık Veysel Şatıroğlu'nun Sivrialan Köyü'ndeki evi, bağlaması, radyosu, fotoğrafları ve bahçesindeki heykeliyle duygu dolu bir kültür durağıdır.",
      en: "Preserves the humble village home, bağlama lute, and memorabilia of Âşık Veysel—honored by UNESCO as a master of Anatolian folk poetry.",
    },
    insiderTip: {
      tr: "Müzenin hemen yukarısındaki köy mezarlığında Âşık Veysel'in anıt mezarını da ziyaret edebilirsin.",
      en: "Visit his peaceful hillside memorial overlooking the Anatolian steppe just above the museum.",
    },
    tags: { tr: ["Halk Ozanı", "Müze", "Kültür"], en: ["Folk Poet", "Museum", "Culture"] },
  },
  {
    id: "sivas-buruciye-medresesi",
    cityId: "sivas",
    wikiQuery: "Buruciye Madrasa Sivas",
    name: { tr: "Buruciye Medresesi (1271)", en: "Buruciye Madrasa (1271)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.7491,
    lng: 37.0159,
    rating: 4.8,
    reviewCount: 4700,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 21:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Anadolu'da simetrisi en kusursuz Selçuklu medresesi; fizik, kimya ve astronomi eğitimi için 1271'de yapılmış.",
      en: "Anatolia's most symmetrically planned Seljuk madrasa (1271), originally dedicated to physics, chemistry, and astronomy.",
    },
    description: {
      tr: "Muzaffer Burucerdi tarafından 1271'de fen bilimleri öğretimi için yaptırılan Buruciye Medresesi, geometrik taş oymalı taç kapısı ve akşam ışıklandırmalı avlusuyla Sivas Meydanı'nın gözbebeğidir.",
      en: "Built in 1271 for the study of natural sciences, Buruciye Madrasa features exquisite geometric stonework and a warm illuminated courtyard.",
    },
    insiderTip: {
      tr: "Akşam saatlerinde ışıklandırılmış avlusunda oturup çay içmek ve Çifte Minareli Medrese'yi izlemek harikadır.",
      en: "Relax with tea in the illuminated courtyard at dusk right across from the Twin Minarets.",
    },
    tags: { tr: ["Selçuklu", "Bilim Tarihi", "Meydan"], en: ["Seljuk", "Science History", "Square"] },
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
