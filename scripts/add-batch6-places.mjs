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
  // EDİRNE (+6)
  {
    id: "edirne-meric-koprusu",
    cityId: "edirne",
    wikiQuery: "Meric Bridge Edirne",
    name: { tr: "Tarihi Meriç Köprüsü ve Karaağaç", en: "Historic Meriç Bridge & Karaağaç" },
    category: "historical",
    neighborhood: "Karaağaç",
    lat: 41.6632,
    lng: 26.5522,
    rating: 4.8,
    reviewCount: 11200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "1847 yapımı 12 kemerli zarif Osmanlı taş köprüsü ve nehir kıyısında gün batımı çay bahçeleri.",
      en: "1847 twelve-arch Ottoman stone bridge spanning the Meriç River toward leafy Karaağaç.",
    },
    description: {
      tr: "Sultan Abdülmecid döneminde yapılan 263 metrelik Meriç Köprüsü, mermer seyir köşkü ve nehir kenarındaki çay bahçeleriyle Edirne'nin en romantik gün batımı durağıdır.",
      en: "Spanning 263 meters with a carved marble viewing pavilion at its center, Meriç Bridge leads into the tree-lined cafes of Karaağaç.",
    },
    insiderTip: {
      tr: "Gün batımında köprüden yürüyerek geçip Karaağaç'ta tarihi tren garını (Trakya Üni. Rektörlüğü) gör.",
      en: "Walk across at sunset and continue to the ornate historic Karaağaç Train Station.",
    },
    tags: { tr: ["Taş Köprü", "Gün Batımı", "Osmanlı"], en: ["Stone Bridge", "Sunset", "Ottoman"] },
    mustSee: true,
  },
  {
    id: "edirne-eski-cami",
    cityId: "edirne",
    wikiQuery: "Old Mosque Edirne Eski Cami",
    name: { tr: "Eski Cami (Ulu Cami) ve Bedesten", en: "Old Mosque (Eski Cami) & Bedesten" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 41.6768,
    lng: 26.5561,
    rating: 4.8,
    reviewCount: 7400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 45,
    shortDesc: {
      tr: "1414 yapımı Edirne'nin en eski Osmanlı camii; devasa hat yazıları, Kabe taşı ve hemen yanındaki tarihi Bedesten.",
      en: "Edirne's oldest surviving Ottoman mosque (1414), renowned for monumental wall calligraphy and its adjacent bazaar.",
    },
    description: {
      tr: "Çelebi Sultan Mehmet döneminde tamamlanan Eski Cami, duvarlarındaki dev Vav ve Allah-Muhammed hat yazıları ile mihrabının sağındaki Kabe'den getirilmiş Rükn-i Yemani taşıyla ünlüdür.",
      en: "Completed in 1414, Eski Cami features dramatic giant calligraphic murals and a sacred stone from the Kaaba beside its mihrab.",
    },
    insiderTip: {
      tr: "Selimiye'ye 3 dakika yürüme mesafesinde; çıktıktan sonra hemen yanındaki 1418 yapımı Bedesten'de badem ezmesi al.",
      en: "Just a 3-minute walk from Selimiye—pick up traditional Edirne almond marzipan in the 1418 Bedesten right next door.",
    },
    tags: { tr: ["Osmanlı", "Hat Sanatı", "Çarşı"], en: ["Ottoman", "Calligraphy", "Bazaar"] },
  },
  {
    id: "edirne-uc-serefeli",
    cityId: "edirne",
    wikiQuery: "Uc Serefeli Mosque Edirne",
    name: { tr: "Üç Şerefeli Cami", en: "Üç Şerefeli Mosque" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 41.6782,
    lng: 26.5535,
    rating: 4.8,
    reviewCount: 5600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 40,
    shortDesc: {
      tr: "1447 yapımı, her biri farklı desenli 4 minaresi ve Osmanlı mimarisinde çığır açan dev merkezi kubbesiyle başyapıt.",
      en: "1447 architectural milestone with four uniquely patterned minarets and a pioneering wide central dome.",
    },
    description: {
      tr: "II. Murad tarafından yaptırılan Üç Şerefeli Cami, baklava, burma, yivli ve çubuklu dört farklı minare tasarımıyla klasik Osmanlı cami mimarisinin öncüsüdür.",
      en: "Commissioned by Murad II, this mosque pioneered the classic Ottoman courtyard layout and boasts four distinct minaret designs.",
    },
    insiderTip: {
      tr: "İç avludaki mermer revakların gölgesinde oturup dört farklı minare desenini tek tek incele.",
      en: "Pause in the serene marble courtyard to compare the four completely different geometric minaret patterns.",
    },
    tags: { tr: ["Osmanlı", "Mimari", "Tarihi"], en: ["Ottoman", "Architecture", "Historical"] },
  },
  {
    id: "edirne-buyuk-sinagog",
    cityId: "edirne",
    wikiQuery: "Grand Synagogue of Edirne",
    name: { tr: "Edirne Büyük Sinagogu", en: "Grand Synagogue of Edirne" },
    category: "historical",
    neighborhood: "Kaleiçi",
    lat: 41.6728,
    lng: 26.5561,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00 (Pzt kapalı / Mon closed)",
    durationMinutes: 40,
    shortDesc: {
      tr: "1907'de Viyana'daki Leopoldstädter Tempel örnek alınarak yapılan, Avrupa'nın en büyük 3. sinagogu.",
      en: "Ornate 1907 Moorish-Revival synagogue modeled on Vienna's Leopoldstädter Tempel—Europe's third largest.",
    },
    description: {
      tr: "Sultan II. Abdülhamid'in fermanıyla 1907'de inşa edilen ve 2015'te aslına uygun restore edilen Edirne Büyük Sinagogu, yıldızlı mavi tavanı ve vitraylarıyla büyüleyicidir.",
      en: "Restored to its 1907 splendor, the Grand Synagogue dazzles visitors with its starry cobalt-blue ceiling, gilded arches, and stained glass.",
    },
    insiderTip: {
      tr: "Kaleiçi'nin tarihi ahşap sokaklarında yürüyerek ulaşabilirsin; iç mekan fotoğrafı için gün ışığı saatleri harikadır.",
      en: "Walk through historic Kaleiçi's timber-house lanes to reach it—midday light makes the stained glass glow.",
    },
    tags: { tr: ["Sinagog", "Mimari", "Kültür"], en: ["Synagogue", "Architecture", "Heritage"] },
  },
  {
    id: "edirne-ali-pasa-carsisi",
    cityId: "edirne",
    wikiQuery: "Ali Pasa Bazaar Edirne",
    name: { tr: "Ali Paşa Kapalı Çarşısı", en: "Ali Pasha Covered Bazaar" },
    category: "culture",
    neighborhood: "Saraçlar Caddesi",
    lat: 41.6754,
    lng: 26.5542,
    rating: 4.6,
    reviewCount: 6100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 19:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "Mimar Sinan'ın 1569'da inşa ettiği 300 metrelik 6 kapılı tarihi kapalı çarşı.",
      en: "300-meter vaulted bazaar built by Mimar Sinan in 1569 with six historic gates and 130 shops.",
    },
    description: {
      tr: "İstanbul Kapalıçarşı'yı andıran kemerli tonozlarıyla 1569'dan beri kentin ticaret kalbi olan Ali Paşa Çarşısı, meşhur Edirne meyve sabunları, süpürge aynaları ve yerel hediyeliklerle doludur.",
      en: "With its soaring stone vaults built by Mimar Sinan, Ali Pasha Bazaar is the best spot for Edirne's famous scented fruit soaps and traditional crafts.",
    },
    insiderTip: {
      tr: "Çarşı çıkışında Saraçlar Caddesi'nde meşhur Edirne tava ciğeri yemeden dönme!",
      en: "Step out onto Saraçlar Street right beside the bazaar for crispy Edirne fried liver (tava ciğer).",
    },
    tags: { tr: ["Mimar Sinan", "Çarşı", "Alışveriş"], en: ["Mimar Sinan", "Bazaar", "Shopping"] },
  },
  {
    id: "edirne-saros-korfezi",
    cityId: "edirne",
    wikiQuery: "Gulf of Saros Edirne",
    name: { tr: "Saros Körfezi (Erikli & İbrice)", en: "Gulf of Saros (Erikli & Diving Coves)" },
    category: "nature",
    neighborhood: "Keşan",
    lat: 40.6331,
    lng: 26.4472,
    rating: 4.7,
    reviewCount: 5400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 180,
    shortDesc: {
      tr: "Güçlü dip akıntılarıyla kendi kendini temizleyen dünyanın en temiz körfezlerinden biri ve dalış cenneti.",
      en: "One of the world's rarest self-cleaning gulfs—crystal-clear Aegean waters, golden beaches, and top dive sites.",
    },
    description: {
      tr: "Kuzey Ege'nin berrak sularına açılan Saros Körfezi, Erikli ve Yayla plajları, İbrice Limanı dalış noktaları ve hemen yanındaki tuz gölüyle yaz aylarının en temiz deniz kaçamağıdır.",
      en: "Famed for strong underwater currents that keep the sea crystalline, the Gulf of Saros offers sandy beaches and Turkey's best artificial-reef diving.",
    },
    insiderTip: {
      tr: "Dalış meraklıysan İbrice Limanı'ndan tekneyle sualtı tarih müzesine dalış yapabilirsin.",
      en: "Scuba divers should head to İbrice Harbor for crystal-clear reef and underwater museum dives.",
    },
    tags: { tr: ["Plaj", "Dalış", "Ege"], en: ["Beach", "Diving", "Aegean"] },
  },

  // BOLU (+6)
  {
    id: "bolu-goynuk",
    cityId: "bolu",
    wikiQuery: "Goynuk Bolu Victory Tower",
    name: { tr: "Göynük Tarihi Evleri ve Zafer Kulesi (Cittaslow)", en: "Göynük Historic Town & Victory Tower" },
    category: "culture",
    neighborhood: "Göynük",
    lat: 40.3999,
    lng: 30.7867,
    rating: 4.8,
    reviewCount: 7100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 90,
    shortDesc: {
      tr: "Sakin Şehir (Cittaslow) unvanlı, 100'den fazla tescilli Osmanlı konağı, Akşemseddin Türbesi ve 1923 Zafer Kulesi.",
      en: "Cittaslow Ottoman valley town with 100+ preserved timber mansions, Akşemseddin Tomb, and hilltop Victory Tower.",
    },
    description: {
      tr: "Fatih Sultan Mehmet'in hocası Akşemseddin'in türbesine ev sahipliği yapan Göynük, iki yamaç arasına dizilmiş beyaz-kiremit Osmanlı evleri ve 1923 yapımı ahşap Zafer Kulesi ile masalsıdır.",
      en: "Nestled in a narrow valley, Göynük preserves over a century of intact Ottoman timber architecture crowned by the 1923 wooden Victory Tower.",
    },
    insiderTip: {
      tr: "Zafer Kulesi'ne çıkıp tüm Göynük çatılarının fotoğrafını çek, ardından çarşıda meşhur Göynük şeker fasulyesi ve uğut tatlısı dene.",
      en: "Climb to Victory Tower for postcard views of the red-tiled roofs, then sample local Göynük walnut pastries.",
    },
    tags: { tr: ["Sakin Şehir", "Osmanlı Evleri", "Tarih"], en: ["Cittaslow", "Ottoman Houses", "History"] },
    mustSee: true,
  },
  {
    id: "bolu-mudurnu",
    cityId: "bolu",
    wikiQuery: "Mudurnu historic houses Bolu",
    name: { tr: "Tarihi Mudurnu ve Armutçular Konağı (Cittaslow)", en: "Historic Mudurnu & Ottoman Mansions" },
    category: "culture",
    neighborhood: "Mudurnu",
    lat: 40.4664,
    lng: 31.2116,
    rating: 4.7,
    reviewCount: 4800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 90,
    shortDesc: {
      tr: "İpek Yolu üzerinde 700 yıllık Ahilik geleneğini yaşatan Sakin Şehir; Yıldırım Bayezid Camii ve tarihi konaklar.",
      en: "700-year-old Silk Road Cittaslow town keeping Ottoman guild traditions alive amid grand wooden mansions.",
    },
    description: {
      tr: "UNESCO Geçici Listesi'ndeki Mudurnu, 1374 yapımı Yıldırım Bayezid Camii ve Hamamı, Saat Kulesi ve Arasta Çarşısı'nda her Cuma okunan Ahilik esnaf duasıyla zamanı durdurur.",
      en: "A UNESCO-tentative Silk Road town famous for its 1374 Yıldırım Bayezid Mosque, Ottoman bathhouse, and Friday guild prayers.",
    },
    insiderTip: {
      tr: "Cuma namazı sonrası Arasta Çarşısı'nda 700 yıllık Esnaf Duası'na denk gelebilir, meşhur Mudurnu saray helvası alabilirsin.",
      en: "Pick up fresh Mudurnu saray helvası (flaky halva) in the historic Arasta Bazaar.",
    },
    tags: { tr: ["Sakin Şehir", "İpek Yolu", "UNESCO"], en: ["Cittaslow", "Silk Road", "UNESCO"] },
  },
  {
    id: "bolu-kartalkaya",
    cityId: "bolu",
    wikiQuery: "Kartalkaya Ski Resort Bolu",
    name: { tr: "Kartalkaya Kayak Merkezi (Köroğlu Dağları)", en: "Kartalkaya Ski Resort (Köroğlu Mountains)" },
    category: "nature",
    neighborhood: "Köroğlu Dağları",
    lat: 40.5912,
    lng: 31.8056,
    rating: 4.7,
    reviewCount: 6200,
    priceLevel: "upscale",
    entryFee: { tr: "Skipass ücretli", en: "Lift pass required" },
    hours: "08:30 - 17:00",
    durationMinutes: 240,
    shortDesc: {
      tr: "2.200 metre rakımda çam ormanlarıyla çevrili, İstanbul ve Ankara'ya en yakın profesyonel kayak ve snowboard merkezi.",
      en: "2,200m alpine ski & snowboard resort surrounded by pine forests—the premier winter getaway from Istanbul & Ankara.",
    },
    description: {
      tr: "Köroğlu Dağları'nın zirvesinde Aralık-Mart arasında 3 metreye ulaşan kar kalınlığı, 25'ten fazla pisti ve snowpark alanlarıyla Türkiye'nin en popüler kış sporları merkezlerinden biridir.",
      en: "Offering over 25 ski runs and snowparks with deep powder from December to March atop the Köroğlu range.",
    },
    insiderTip: {
      tr: "Hafta içi pistler çok daha sakin olur; kış lastiği ve zincir olmadan yola çıkma.",
      en: "Visit midweek for uncrowded slopes; winter tires are mandatory for the mountain ascent.",
    },
    tags: { tr: ["Kayak", "Snowboard", "Kış"], en: ["Skiing", "Snowboard", "Winter"] },
  },
  {
    id: "bolu-sunnet-golu",
    cityId: "bolu",
    wikiQuery: "Sunnet Lake Bolu Goynuk",
    name: { tr: "Sünnet Gölü Tabiat Parkı", en: "Sünnet Lake Nature Park" },
    category: "nature",
    neighborhood: "Göynük",
    lat: 40.4225,
    lng: 30.9469,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik araç girişi", en: "Budget park entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Abant'ın kalabalığından uzak, çam ormanlarının suya yansıdığı huzurlu heyelan gölü.",
      en: "Tranquil, uncrowded pine-ringed landslide lake between Göynük and Mudurnu.",
    },
    description: {
      tr: "1.050 metre rakımda yer alan Sünnet Gölü, göl çevresindeki 3 km'lik sessiz yürüyüş parkuru ve sonbahar renkleriyle doğa tutkunlarının saklı favorisidir.",
      en: "Tucked at 1,050m altitude, Sünnet Lake offers a quiet 3 km lakeside loop and mirror-like autumn reflections far from weekend crowds.",
    },
    insiderTip: {
      tr: "Göynük ve Mudurnu arasında tam yol üzerinde; ikisini gezerken göl kenarında kahve molası ver.",
      en: "Sits right between Göynük and Mudurnu—a peaceful lakeside stop between both historic towns.",
    },
    tags: { tr: ["Göl", "Sakin", "Doğa"], en: ["Lake", "Peaceful", "Nature"] },
  },
  {
    id: "bolu-cubuk-golu",
    cityId: "bolu",
    wikiQuery: "Cubuk Lake windmills Goynuk Bolu",
    name: { tr: "Çubuk Gölü ve Yel Değirmenleri", en: "Çubuk Lake & Windmills" },
    category: "nature",
    neighborhood: "Göynük",
    lat: 40.4789,
    lng: 30.8292,
    rating: 4.7,
    reviewCount: 4400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Göl kıyısına sıralanmış ahşap yel değirmenleriyle masalsı kartpostal manzarası sunan dağ gölü.",
      en: "Picturesque mountain lake lined with charming wooden windmills creating a fairytale reflection.",
    },
    description: {
      tr: "Göynük'e 11 km mesafedeki Çubuk Gölü, bir dizi çekimi için kıyısına yapılan 7 ahşap yel değirmeni ve tertemiz dağ havasıyla Bolu'nun en fotojenik duraklarındandır.",
      en: "Just 11 km from Göynük, Çubuk Lake is famous for the seven photogenic wooden windmills standing along its reed-lined shore.",
    },
    insiderTip: {
      tr: "Sabah rüzgarsız saatlerde değirmenlerin göldeki ayna yansıması harika fotoğraf verir.",
      en: "Arrive in calm morning light to capture mirror reflections of the windmills on the lake.",
    },
    tags: { tr: ["Göl", "Yel Değirmeni", "Fotoğraf"], en: ["Lake", "Windmills", "Photography"] },
  },
  {
    id: "bolu-seben-kaya-evleri",
    cityId: "bolu",
    wikiQuery: "Seben Rock Houses Bolu",
    name: { tr: "Seben (Solaklar) Kaya Evleri", en: "Seben (Solaklar) Rock-Cut Dwellings" },
    category: "historical",
    neighborhood: "Seben",
    lat: 40.4362,
    lng: 31.5924,
    rating: 4.6,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Frigyalılardan erken Bizans dönemine uzanan, dik kayalıklara çok katlı oyulmuş gizemli kaya yerleşimi.",
      en: "Multi-story rock-carved cliff dwellings dating from Phrygian to early Byzantine times.",
    },
    description: {
      tr: "Bolu'nun güneyindeki Solaklar Köyü'nde yüksek kaya kütlelerinin içine oyulmuş odalar, tüneller ve şapeller, Kapadokya'yı andıran az bilinen bir tarih hazinesidir.",
      en: "Carved into soaring cliff faces in Solaklar village, these interconnected chambers and chapels form Bolu's hidden mini-Cappadocia.",
    },
    insiderTip: {
      tr: "Kaya odalarının üst katlarına çıkarken rahat ayakkabı giy; hemen yakındaki Seben Gölü'ne de uğrayabilirsin.",
      en: "Wear sturdy shoes to climb into the upper rock chambers and pair with nearby Lake Seben.",
    },
    tags: { tr: ["Kaya Evleri", "Frigya", "Keşif"], en: ["Rock Dwellings", "Ancient", "Offbeat"] },
  },

  // KASTAMONU (+6)
  {
    id: "kastamonu-valla-kanyonu",
    cityId: "kastamonu",
    wikiQuery: "Valla Canyon Kastamonu",
    name: { tr: "Valla Kanyonu ve Seyir Terası", en: "Valla Canyon & Viewing Deck" },
    category: "nature",
    neighborhood: "Pınarbaşı",
    lat: 41.6825,
    lng: 33.0442,
    rating: 4.8,
    reviewCount: 5400,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "1.100 metreye ulaşan duvar yüksekliğiyle dünyanın en derin ikinci kanyonu ve nefes kesen seyir terası.",
      en: "One of the world's deepest canyons (up to 1,100m sheer cliffs) with a dramatic cliff-edge viewing deck.",
    },
    description: {
      tr: "Küre Dağları Milli Parkı'ndaki Valla Kanyonu, 12 km boyunca uzanan sarp kayalıkları, yırtıcı kuşları ve Muratbaşı Köyü'nden 800 metrelik orman yürüyüşüyle ulaşılan seyir terasıyla büyüleyicidir.",
      en: "Located inside Küre Mountains National Park, Valla Canyon plunges over a kilometer deep—reached via a scenic 800m forest walk to a soaring overlook.",
    },
    insiderTip: {
      tr: "Horma Kanyonu ve Ilıca Şelalesi ile aynı ilçede (Pınarbaşı); üçünü tek günde gezebilirsin!",
      en: "Located in Pınarbaşı right near Horma Canyon and Ilıca Waterfall—do all three in one epic nature day.",
    },
    tags: { tr: ["Kanyon", "Milli Park", "Manzara"], en: ["Canyon", "National Park", "Views"] },
    mustSee: true,
  },
  {
    id: "kastamonu-ilgaz-dagi",
    cityId: "kastamonu",
    wikiQuery: "Ilgaz Mountain National Park Kastamonu",
    name: { tr: "Ilgaz Dağı Milli Parkı ve Kayak Merkezi", en: "Ilgaz Mountain National Park & Ski Center" },
    category: "nature",
    neighborhood: "Ilgaz",
    lat: 41.0714,
    lng: 33.7322,
    rating: 4.8,
    reviewCount: 7200,
    priceLevel: "budget",
    entryFee: { tr: "Milli park girişi", en: "National park entry" },
    hours: "08:00 - 20:00",
    durationMinutes: 180,
    shortDesc: {
      tr: "'Ilgaz Anadolu'nun sen yüce bir dağısın' şarkısına ilham veren göknar ormanları ve kışın kayak pistleri.",
      en: "Iconic fir-forested mountain range offering crisp summer alpine hikes and winter ski runs.",
    },
    description: {
      tr: "2.587 metrelik zirvesi, sık göknar ve sarıçam ormanları, Yurduntepe Kayak Merkezi ve yürüyüş rotalarıyla Ilgaz Dağı yılın dört mevsimi nefes kesen bir doğa cennetidir.",
      en: "Rising to 2,587m, Ilgaz Mountain blends dense fir forests, clean alpine air, and modern ski lifts at Yurduntepe.",
    },
    insiderTip: {
      tr: "Kışın kayak, yazın ise serin göknar ormanlarında yürüyüş ve mangal/piknik için idealdir.",
      en: "Ski the Yurduntepe slopes in winter or escape summer heat along shaded fir-forest trails.",
    },
    tags: { tr: ["Milli Park", "Kayak", "Orman"], en: ["National Park", "Skiing", "Forest"] },
  },
  {
    id: "kastamonu-kalesi",
    cityId: "kastamonu",
    wikiQuery: "Kastamonu Castle",
    name: { tr: "Kastamonu Kalesi ve Saat Kulesi", en: "Kastamonu Castle & Clock Tower" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 41.3782,
    lng: 33.7704,
    rating: 4.7,
    reviewCount: 6300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 22:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "12. yüzyıl Komnenos döneminden kalma sarp kaya kalesi ve tüm tarihi Kastamonu konaklarına hakim manzara.",
      en: "12th-century Byzantine hilltop fortress overlooking Kastamonu's sea of historic Ottoman mansions.",
    },
    description: {
      tr: "Şehirden 112 metre yüksekteki sarp kayalık üzerine kurulu Kastamonu Kalesi, sarnıçları, zindanları ve karşısındaki 1885 yapımı Saat Kulesi ile kentin siluetini belirler.",
      en: "Crowning a rocky cliff 112m above downtown, Kastamonu Castle offers sweeping views of the old town and the 1885 Clock Tower on the opposite ridge.",
    },
    insiderTip: {
      tr: "Kaleden indikten sonra tarihi Nasrullah Meydanı ve Münire Medresesi El Sanatları Çarşısı'nda mola ver.",
      en: "Head straight down to historic Nasrullah Square and Münire Madrasa for local handicrafts and Turkish coffee.",
    },
    tags: { tr: ["Kale", "Manzara", "Tarih"], en: ["Castle", "Views", "History"] },
  },
  {
    id: "kastamonu-gideros-koyu",
    cityId: "kastamonu",
    wikiQuery: "Gideros Bay Cide Kastamonu",
    name: { tr: "Gideros Koyu (Cide)", en: "Gideros Bay (Cide)" },
    category: "nature",
    neighborhood: "Cide",
    lat: 41.8594,
    lng: 32.8531,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Zümrüt ormanların denize kavuştuğu, Amazonlar ve Cenevizlilerin sığındığı göl gibi sakin Karadeniz koyu.",
      en: "Hidden emerald-forested cove on the Black Sea coast, calm as a lagoon and steeped in Genoese history.",
    },
    description: {
      tr: "Cide'ye 12 km uzaklıktaki Gideros Koyu, dar boğazı sayesinde dalgasız kalan turkuaz suyu, kestane-meşe ormanları ve balıkçı restoranlarıyla Karadeniz'in en büyülü koyudur.",
      en: "Sheltered by a narrow rocky mouth, Gideros Bay stays mirror-calm amid lush chestnut and oak forests, lined with cozy seafood spots.",
    },
    insiderTip: {
      tr: "Koy kenarındaki küçük balıkçılarda taze Karadeniz mezgiti veya barbun yiyip göl gibi suda yüzebilirsin.",
      en: "Swim in the calm turquoise bay and enjoy fresh Black Sea fish at the waterfront family tavernas.",
    },
    tags: { tr: ["Koy", "Karadeniz", "Doğa"], en: ["Cove", "Black Sea", "Nature"] },
  },
  {
    id: "kastamonu-nasrullah-meydani",
    cityId: "kastamonu",
    wikiQuery: "Nasrullah Mosque Kastamonu",
    name: { tr: "Nasrullah Camii, Şadırvanı ve Münire Medresesi", en: "Nasrullah Mosque & Münire Madrasa Bazaar" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 41.3769,
    lng: 33.7764,
    rating: 4.8,
    reviewCount: 5800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 20:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "1506 yapımı cami, Mehmet Akif Ersoy'un Kurtuluş Savaşı vaazı verdiği meydan ve taş baskı el sanatları çarşısı.",
      en: "1506 Ottoman square where national poet Mehmet Akif Ersoy spoke, paired with a lively handicrafts madrasa.",
    },
    description: {
      tr: "Kastamonu'nun kalbi Nasrullah Meydanı, suyundan içenin Kastamonu'ya tekrar geldiğine inanılan tarihi şadırvanı ve yanındaki Münire Medresesi el sanatları çarşısıyla kentin ruhunu yansıtır.",
      en: "The vibrant historic heart of Kastamonu, uniting a 16th-century mosque, a legendary fountain, and an atmospheric courtyard bazaar of woodblock prints.",
    },
    insiderTip: {
      tr: "Münire Medresesi'nde Kastamonu'nun meşhur el yapımı taş baskı örtülerini gör ve çekme helva al.",
      en: "Browse traditional hand-stamped Kastamonu fabrics in Münire Madrasa and try local çekme helva.",
    },
    tags: { tr: ["Meydan", "El Sanatları", "Tarih"], en: ["Square", "Crafts", "History"] },
  },
  {
    id: "kastamonu-ilgarini-magarasi",
    cityId: "kastamonu",
    wikiQuery: "Ilgarini Cave Pinarbasi Kastamonu",
    name: { tr: "Ilgarini Mağarası", en: "Ilgarini Cave" },
    category: "nature",
    neighborhood: "Pınarbaşı",
    lat: 41.6939,
    lng: 33.1517,
    rating: 4.8,
    reviewCount: 1800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz (rehber önerilir)", en: "Free (local guide recommended)" },
    hours: "09:00 - 17:00",
    durationMinutes: 150,
    shortDesc: {
      tr: "Dünyanın en derin 4. mağarası; içinde Geç Roma-Bizans şapeli, 11 mezar ve 1 milyon yıllık dev sarkıtlar.",
      en: "World's 4th-deepest cave system, sheltering a hidden Byzantine chapel, ancient cisterns, and massive stalactites.",
    },
    description: {
      tr: "Küre Dağları'nın derinliklerinde 858 metre uzunluğunda ve 250 metre derinliğindeki Ilgarini Mağarası, girişindeki dev kemer ve içindeki tarihi kalıntılarla eşsiz bir keşif rotasıdır.",
      en: "Hidden deep in the Küre Mountains, Ilgarini combines dramatic 250m-deep caverns with mysterious Late Roman and Byzantine ruins inside.",
    },
    insiderTip: {
      tr: "Orman içinden 1,5 saatlik yürüyüş gerektirir; güçlü bir kafa feneri ve yerel rehberle gitmen önerilir.",
      en: "Requires a 1.5-hour forest hike—bring a strong headlamp and hire a local guide from Pınarbaşı.",
    },
    tags: { tr: ["Mağara", "Macera", "Bizans"], en: ["Cave", "Adventure", "Byzantine"] },
  },

  // KARABÜK (+6)
  {
    id: "karabuk-hidirlik-tepesi",
    cityId: "karabuk",
    wikiQuery: "Hidirlik Hill Safranbolu",
    name: { tr: "Hıdırlık Seyir Tepesi (Safranbolu)", en: "Hıdırlık Panoramic Hill (Safranbolu)" },
    category: "nature",
    neighborhood: "Safranbolu",
    lat: 41.2421,
    lng: 32.6948,
    rating: 4.7,
    reviewCount: 11400,
    priceLevel: "budget",
    entryFee: { tr: "Sembolik giriş ücreti", en: "Symbolic entry fee" },
    hours: "08:00 - 22:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "UNESCO mirası Safranbolu'nun yüzlerce beyaz Osmanlı konağını tek açıdan kucaklayan en ünlü kartpostal tepesi.",
      en: "The iconic postcard viewpoint overlooking Safranbolu's sea of whitewashed UNESCO Ottoman mansions.",
    },
    description: {
      tr: "Türklerin Safranbolu'ya ilk yerleştiği nokta olan Hıdırlık Tepesi, namazgahı, türbeleri ve tüm Eski Çarşı siluetini gören çay bahçesiyle Safranbolu gezisinin vazgeçilmez başlangıcıdır.",
      en: "Crowning the ridge above Old Safranbolu, Hıdırlık Hill frames every wooden Ottoman roof, mosque dome, and stone alley in one sweeping panorama.",
    },
    insiderTip: {
      tr: "Gün batımında konakların ışıkları yanarken safranlı çay içerek izlemek Safranbolu'nun en güzel anıdır.",
      en: "Arrive at sunset for a cup of aromatic saffron tea as the historic mansions glow golden below.",
    },
    tags: { tr: ["Safranbolu", "Manzara", "UNESCO"], en: ["Safranbolu", "Views", "UNESCO"] },
    mustSee: true,
  },
  {
    id: "karabuk-kaymakamlar-evi",
    cityId: "karabuk",
    wikiQuery: "Kaymakamlar Museum House Safranbolu",
    name: { tr: "Kaymakamlar Gezi Evi Müzesi", en: "Kaymakamlar Historic Mansion Museum" },
    category: "museum",
    neighborhood: "Eski Çarşı, Safranbolu",
    lat: 41.2446,
    lng: 32.6929,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "19. yüzyıl Safranbolu konak yaşamını, haremlik-selamlık düzenini ve dönme dolap sistemini canlı gösteren müze ev.",
      en: "19th-century Ottoman mansion museum showcasing traditional Safranbolu interiors, woodwork, and family life.",
    },
    description: {
      tr: "Üç katlı ahşap ve taş mimarisiyle en tipik Safranbolu konağı olan Kaymakamlar Evi, el oyması tavanları, mutfaktaki dönme dolabı ve dönem canlandırmalarıyla Osmanlı ev kültürünü yaşatır.",
      en: "This three-story timber-and-stone mansion preserves carved ceilings, rotating kitchen serving hatches, and authentic 19th-century domestic scenes.",
    },
    insiderTip: {
      tr: "Üst kattaki 'başoda'nın ahşap tavan işlemelerine ve gizli yüklük-banyo sistemine mutlaka dikkat et.",
      en: "Look closely at the intricate hand-carved wooden ceilings and clever hidden closet-baths upstairs.",
    },
    tags: { tr: ["Konak", "Müze", "Osmanlı"], en: ["Mansion", "Museum", "Ottoman"] },
  },
  {
    id: "karabuk-yoruk-koyu",
    cityId: "karabuk",
    wikiQuery: "Yoruk Village Safranbolu",
    name: { tr: "Yörük Köyü (Safranbolu'nun Minyatürü)", en: "Yörük Village (Living Ottoman Village)" },
    category: "culture",
    neighborhood: "Safranbolu",
    lat: 41.2361,
    lng: 32.7962,
    rating: 4.7,
    reviewCount: 5900,
    priceLevel: "free",
    entryFee: { tr: "Köy ücretsiz, Sipahioğlu Konağı ekonomik", en: "Village free, mansion budget" },
    hours: "09:00 - 19:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Safranbolu'ya 11 km mesafede 90'dan fazla tescilli 300 yıllık konağıyla koruma altındaki gerçek Bektaşi-Türkmen köyü.",
      en: "Protected heritage village 11 km from Safranbolu with 90+ three-hundred-year-old timber mansions and quiet stone lanes.",
    },
    description: {
      tr: "Sipahioğlu Gezi Evi, tarihi çamaşırhanesi ve Arnavut kaldırımlı sakin sokaklarıyla Yörük Köyü, Safranbolu'nun daha az kalabalık ve son derece otantik ikizidir.",
      en: "Featuring the 300-year-old Sipahioğlu Mansion and historic communal laundry house, Yörük Village feels like stepping back in time.",
    },
    insiderTip: {
      tr: "Köy meydanında odun ateşinde pişen çıtır gözleme ve ev yapımı baklava yemeden dönme!",
      en: "Grab wood-fired gözleme flatbread and homemade baklava right in the village square.",
    },
    tags: { tr: ["Tarihi Köy", "Konak", "Otantik"], en: ["Heritage Village", "Mansions", "Authentic"] },
  },
  {
    id: "karabuk-incekaya-su-kemeri",
    cityId: "karabuk",
    wikiQuery: "Incekaya Aqueduct Safranbolu",
    name: { tr: "İncekaya Su Kemeri", en: "İncekaya Ottoman Aqueduct" },
    category: "historical",
    neighborhood: "Safranbolu",
    lat: 41.2772,
    lng: 32.6819,
    rating: 4.7,
    reviewCount: 5100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Sadrazam İzzet Mehmet Paşa'nın 1790'larda Tokatlı Kanyonu üzerine kurduğu 116 metrelik 6 kemerli taş su kemeri.",
      en: "1790s six-arch stone aqueduct spanning 116 meters across dramatic Tokatlı Canyon.",
    },
    description: {
      tr: "Safranbolu'ya su taşımak için 60 metre yüksekliğe inşa edilen İncekaya Su Kemeri, Kristal Cam Teras'ın hemen yanında yer alır ve kanyon yürüyüşünün en etkileyici manzarasını sunar.",
      en: "Built 60 meters above the canyon floor to supply Safranbolu with spring water, this graceful stone aqueduct sits steps from the Crystal Glass Terrace.",
    },
    insiderTip: {
      tr: "Kristal Teras'tan merdivenlerle kanyon tabanına inip su kemerinin altından yürüyerek fotoğraf çekebilirsin.",
      en: "Descend the canyon stairs from the Crystal Terrace to walk right beneath the towering aqueduct arches.",
    },
    tags: { tr: ["Su Kemeri", "Kanyon", "Osmanlı"], en: ["Aqueduct", "Canyon", "Ottoman"] },
  },
  {
    id: "karabuk-hadrianopolis",
    cityId: "karabuk",
    wikiQuery: "Hadrianopolis Eskipazar Karabuk",
    name: { tr: "Hadrianopolis Antik Kenti (Karadeniz'in Zeugma'sı)", en: "Hadrianopolis Ancient City (Mosaics)" },
    category: "historical",
    neighborhood: "Eskipazar",
    lat: 40.9167,
    lng: 32.5194,
    rating: 4.7,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Geç Roma-Erken Bizans döneminden kalma at, fil, panter ve dört cennet nehri mozaikleriyle 'Karadeniz'in Zeugma'sı'.",
      en: "Dubbed the 'Zeugma of the Black Sea' for its remarkably vivid early Byzantine animal and river mosaics.",
    },
    description: {
      tr: "Eskipazar ilçesinde kazıları süren antik kentte koruma çatısı altındaki kilise taban mozaikleri, hamamlar ve antik kale kalıntıları Anadolu'nun en şaşırtıcı arkeoloji keşiflerindendir.",
      en: "Sheltered under a protective roof in Eskipazar, Hadrianopolis reveals dazzling floor mosaics of panthers, elephants, peacocks, and the four rivers of Paradise.",
    },
    insiderTip: {
      tr: "Ankara-Safranbolu yolu üzerinde küçük bir sapmayla ulaşılır; mozaikler ücretsiz gezilebiliyor.",
      en: "An easy detour on the Ankara–Safranbolu highway—free entry to see the covered mosaics.",
    },
    tags: { tr: ["Mozaik", "Antik Kent", "Bizans"], en: ["Mosaics", "Ancient City", "Byzantine"] },
  },
  {
    id: "karabuk-yenice-ormanlari",
    cityId: "karabuk",
    wikiQuery: "Yenice Forests Karabuk",
    name: { tr: "Yenice Ormanları ve Şeker Kanyonu", en: "Yenice Forests & Şeker Canyon" },
    category: "nature",
    neighborhood: "Yenice",
    lat: 41.2019,
    lng: 32.3547,
    rating: 4.8,
    reviewCount: 3200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "WWF tarafından Avrupa'nın acil korunması gereken 100 ormanından biri seçilen anıt ağaç cenneti ve Şeker Kanyonu.",
      en: "WWF-recognized European biodiversity hotspot with giant old-growth trees, autumn foliage, and Şeker Canyon.",
    },
    description: {
      tr: "Türkiye'nin en büyük blok ormanlarından Yenice, 210 km'lik işaretli trekking ve bisiklet parkuru, dev anıt ağaçları ve 250 metre yüksekliğindeki Şeker Kanyonu ile doğa severlerin cennetidir.",
      en: "One of Turkey's largest unbroken old-growth forests, offering 210 km of marked hiking/biking trails and the dramatic Şeker Canyon.",
    },
    insiderTip: {
      tr: "Ekim-Kasım aylarında sarı, turuncu ve kızıl yaprak şöleni Yedigöller'i aratmaz — üstelik çok daha sakin!",
      en: "Visit in late October–November for jaw-dropping autumn colors without the weekend crowds.",
    },
    tags: { tr: ["Orman", "Kanyon", "Sonbahar"], en: ["Forest", "Canyon", "Autumn"] },
  },

  // AMASYA (+6)
  {
    id: "amasya-ii-bayezid-kulliyesi",
    cityId: "amasya",
    wikiQuery: "Bayezid II Mosque Amasya",
    name: { tr: "II. Bayezid Külliyesi ve Camii", en: "Sultan Bayezid II Mosque Complex" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.6517,
    lng: 35.8266,
    rating: 4.9,
    reviewCount: 8400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "Gün boyu / All day",
    durationMinutes: 50,
    shortDesc: {
      tr: "Yeşilırmak kıyısında 1486 yapımı görkemli Osmanlı külliyesi, asırlık çınarlı avlusu ve minyatür Amasya müzesi.",
      en: "1486 riverside Ottoman complex with a serene plane-tree courtyard and a 1914 miniature model of Amasya.",
    },
    description: {
      tr: "Şehzadeler şehri Amasya'nın en büyük mimari eseri olan II. Bayezid Külliyesi, çifte kubbeli camisi, medresesi, imareti ve avlusundaki 500 yıllık çınar ağaçlarıyla huzur verir.",
      en: "Amasya's grandest Ottoman complex, uniting a twin-domed mosque, madrasa, and shaded riverside courtyard right along the Yeşilırmak.",
    },
    insiderTip: {
      tr: "Cami avlusundaki müze odasında Amasya'nın 1914 yılındaki halini gösteren dev el yapımı maketi mutlaka gör.",
      en: "Step into the courtyard exhibit room to see the detailed 1914 miniature scale model of historic Amasya.",
    },
    tags: { tr: ["Osmanlı", "Külliye", "Yeşilırmak"], en: ["Ottoman", "Mosque", "Riverside"] },
    mustSee: true,
  },
  {
    id: "amasya-sabuncuoglu-tip-muzesi",
    cityId: "amasya",
    wikiQuery: "Sabuncuoglu Medicine Museum Amasya",
    name: { tr: "Sabuncuoğlu Tıp ve Cerrahi Tarihi Müzesi (Bimarhane)", en: "Sabuncuoğlu Museum of Medicine" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 40.6524,
    lng: 35.8331,
    rating: 4.8,
    reviewCount: 4700,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 17:30",
    durationMinutes: 45,
    shortDesc: {
      tr: "1308 yapımı İlhanlı darüşşifasında müzikle tedavi odaları ve 15. yüzyılın ünlü cerrahı Sabuncuoğlu'nun cerrahi aletleri.",
      en: "1308 medieval hospital showcasing music therapy chambers and 15th-century surgical instruments by Sabuncuoğlu.",
    },
    description: {
      tr: "Dünyada akıl hastalarının müzik ve su sesiyle tedavi edildiği ilk merkezlerden biri olan 1308 tarihli Bimarhane, bugün ünlü Osmanlı hekimi Şerefeddin Sabuncuoğlu'nun eserlerini sergiler.",
      en: "One of the earliest hospitals to treat mental health with music and water soundscapes, now displaying 15th-century illustrated medical manuscripts.",
    },
    insiderTip: {
      tr: "Giriş kapısındaki diz çökmüş insan figürlü taş kabartmaya ve müzikle tedavi makamlarının anlatıldığı odaya dikkat et.",
      en: "Check out the stone portal reliefs and the chamber demonstrating medieval music-therapy modes (makams).",
    },
    tags: { tr: ["Tıp Tarihi", "Müze", "İlhanlı"], en: ["Medical History", "Museum", "Medieval"] },
  },
  {
    id: "amasya-arkeoloji-muzesi",
    cityId: "amasya",
    wikiQuery: "Amasya Archaeology Museum",
    name: { tr: "Amasya Arkeoloji Müzesi ve Mumyalar Salonu", en: "Amasya Archaeology Museum & Mummies" },
    category: "museum",
    neighborhood: "Merkez",
    lat: 40.6512,
    lng: 35.8295,
    rating: 4.7,
    reviewCount: 4200,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 60,
    shortDesc: {
      tr: "Hitit Fırtına Tanrısı Teşup heykeli, Roma altın takıları ve 14. yüzyıl İlhanlı dönemine ait gerçek mumyalar.",
      en: "Home to the famous bronze Hittite Storm God Teshub, Roman gold, and rare 14th-century Ilkhanid mummies.",
    },
    description: {
      tr: "13 farklı uygarlığın izlerini taşıyan Amasya Müzesi, dünyaca ünlü bronz Hitit heykeli ve bahçesindeki Sultan Mesut Türbesi'nde sergilenen 14. yüzyıl mumyalarıyla Türkiye'nin en ilginç müzelerindendir.",
      en: "Spanning 13 civilizations, this museum pairs the iconic bronze Hittite god Teshub with an extraordinary gallery of 14th-century mummies.",
    },
    insiderTip: {
      tr: "II. Bayezid Külliyesi'ne 2 dakika yürüme mesafesinde; mumyalar bölümü bahçedeki türbe binasında yer alır.",
      en: "Just 2 minutes from Bayezid II Mosque—don't miss the mummies pavilion in the museum garden.",
    },
    tags: { tr: ["Müze", "Hitit", "Mumya"], en: ["Museum", "Hittite", "Mummies"] },
  },
  {
    id: "amasya-hazeranlar-konagi",
    cityId: "amasya",
    wikiQuery: "Hazeranlar Mansion Amasya",
    name: { tr: "Hazeranlar Konağı Etnografya Müzesi", en: "Hazeranlar Mansion Museum" },
    category: "museum",
    neighborhood: "Hatuniye, Merkez",
    lat: 40.6556,
    lng: 35.8337,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 35,
    shortDesc: {
      tr: "Yeşilırmak kıyısındaki en zarif 1865 yapımı Osmanlı Yalıboyu konağı; sanat galerisi ve dönem yaşam odaları.",
      en: "Most graceful 1865 Ottoman riverside mansion along the Yeşilırmak, preserving period rooms and art exhibits.",
    },
    description: {
      tr: "Kral Kaya Mezarları'nın tam altında, Yeşilırmak'a nazır konumlanan Hazeranlar Konağı, cumbalı ahşap pencereleri, sedirli başodası ve alt katındaki sanat galerisiyle Yalıboyu'nun incisidir.",
      en: "Tucked right beneath the Pontic Royal Rock Tombs, this 1865 wooden mansion offers a vivid glimpse into 19th-century Amasya life.",
    },
    insiderTip: {
      tr: "Konağın penceresinden Yeşilırmak'a bakıp çıktıktan sonra hemen yanındaki tarihi Alçak Köprü'den karşıya geç.",
      en: "After touring the mansion, cross the historic Alçak Bridge right outside for the classic Yalıboyu skyline photo.",
    },
    tags: { tr: ["Yalıboyu", "Konak", "Müze"], en: ["Mansion", "Riverside", "Museum"] },
  },
  {
    id: "amasya-ferhat-ile-sirin",
    cityId: "amasya",
    wikiQuery: "Ferhat Water Channel Amasya",
    name: { tr: "Ferhat Su Kanalı ve Aşıklar Müzesi", en: "Ferhat Water Channel & Lovers Museum" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.6416,
    lng: 35.8142,
    rating: 4.6,
    reviewCount: 3800,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Ferhat ile Şirin efsanesine ilham veren 2.000 yıllık kayaya oyulmuş Helenistik su kanalı ve aşk efsaneleri müzesi.",
      en: "2,000-year-old rock-cut Hellenistic aqueduct that inspired the legend of Ferhat & Şirin, paired with a thematic museum.",
    },
    description: {
      tr: "Amasya'ya su getirmek için sarp kayalara oyulmuş 18 km'lik antik su kanalı, Anadolu'nun en ünlü aşk efsanesi Ferhat ile Şirin'in hikayesini anlatan Türkiye'nin ilk aşıklar müzesine ev sahipliği yapar.",
      en: "Carved through solid mountain rock 2,000 years ago, this aqueduct inspired Turkey's Romeo-and-Juliet tale of Ferhat and Şirin.",
    },
    insiderTip: {
      tr: "Müze içinde yalnızca Ferhat ile Şirin değil, Leyla ile Mecnun ve Kerem ile Aslı efsaneleri de interaktif olarak anlatılıyor.",
      en: "Inside, interactive displays share Anatolia's greatest love legends alongside the ancient carved water channel.",
    },
    tags: { tr: ["Efsane", "Antik Kanal", "Müze"], en: ["Legend", "Aqueduct", "Museum"] },
  },
  {
    id: "amasya-boraboy-golu",
    cityId: "amasya",
    wikiQuery: "Boraboy Lake Amasya",
    name: { tr: "Boraboy Gölü Tabiat Parkı", en: "Boraboy Lake Nature Park" },
    category: "nature",
    neighborhood: "Taşova",
    lat: 40.8033,
    lng: 36.1539,
    rating: 4.8,
    reviewCount: 5100,
    priceLevel: "budget",
    entryFee: { tr: "Ekonomik giriş ücreti", en: "Budget entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "1.050 metre rakımda kayın ve çam ormanlarının kucakladığı zümrüt yeşili krater-heyelan gölü.",
      en: "Emerald mountain lake nestled at 1,050m amid beech and pine forests—a serene hidden gem.",
    },
    description: {
      tr: "Amasya merkezine yaklaşık 1 saat mesafedeki Boraboy Gölü, göl çevresindeki ahşap yürüyüş yolu, bungalovları ve her mevsim değişen renkleriyle Doğu Karadeniz'in en huzurlu göllerindendir.",
      en: "An hour from central Amasya, Boraboy Lake features a tranquil forested lakeside trail, wooden bungalows, and vivid autumn reflections.",
    },
    insiderTip: {
      tr: "Göl çevresindeki 3 km'lik yürüyüş parkurunu tamamla; özellikle ilkbahar ve sonbaharda renkler büyüleyici olur.",
      en: "Walk the full 3 km loop around the emerald lake—spring and autumn colors are extraordinary.",
    },
    tags: { tr: ["Göl", "Orman", "Doğa"], en: ["Lake", "Forest", "Nature"] },
  },

  // DİYARBAKIR (+6)
  {
    id: "diyarbakir-hasan-pasa-hani",
    cityId: "diyarbakir",
    wikiQuery: "Hasan Pasa Hani Diyarbakir",
    name: { tr: "Tarihi Hasan Paşa Hanı", en: "Historic Hasan Pasha Caravanserai" },
    category: "culture",
    neighborhood: "Sur",
    lat: 37.9129,
    lng: 40.2361,
    rating: 4.8,
    reviewCount: 14200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:00 - 23:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "1575 yapımı siyah-beyaz bazalt taşlı Osmanlı hanı; Diyarbakır'ın en meşhur serpme kahvaltı ve kahve avlusu.",
      en: "1575 striped black-and-white basalt caravanserai—Diyarbakır's iconic courtyard for legendary breakfast and coffee.",
    },
    description: {
      tr: "Ulu Cami'nin hemen karşısında yer alan iki katlı Hasan Paşa Hanı, ortasındaki şadırvanı, el sanatları dükkanları, antikacıları ve zengin Diyarbakır kahvaltısıyla Suriçi'nin en canlı buluşma noktasıdır.",
      en: "Right across from the Great Mosque, this two-story striped-stone caravanserai hosts bustling breakfast tables, antique shops, and traditional coffee houses.",
    },
    insiderTip: {
      tr: "Sabah 09:00 öncesi avluda yer kapıp örgü peynirli ve kaymaklı efsane Diyarbakır serpme kahvaltısı yap!",
      en: "Arrive before 09:00 AM for a legendary Diyarbakır courtyard breakfast with braided local cheese and clotted cream.",
    },
    tags: { tr: ["Han", "Kahvaltı", "Sur"], en: ["Caravanserai", "Breakfast", "Old Town"] },
    mustSee: true,
  },
  {
    id: "diyarbakir-ic-kale-muzesi",
    cityId: "diyarbakir",
    wikiQuery: "Diyarbakir Archaeology Museum Ic Kale",
    name: { tr: "İçkale Müze Kompleksi (Diyarbakır Arkeoloji Müzesi)", en: "İçkale Museum Complex (Archaeology Museum)" },
    category: "museum",
    neighborhood: "Sur",
    lat: 37.9169,
    lng: 40.2415,
    rating: 4.8,
    reviewCount: 5400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Diyarbakır'ın ilk kurulduğu Amida Höyük, Artuklu Sarayı, St. George Kilisesi ve 12.000 yıllık arkeoloji hazineleri.",
      en: "Historic inner citadel uniting Amida Mound, Artuqid Palace ruins, St. George Church, and 12,000 years of artifacts.",
    },
    description: {
      tr: "Dicle Vadisi'ne hakim İçkale kompleksinde 14 tarihi yapı restore edilerek müzeye dönüştürülmüştür; Körtik Tepe ve Çayönü'nden çıkan Neolitik eserler dünya arkeolojisi için eşsizdir.",
      en: "Fourteen restored historic buildings inside the ancient citadel house world-class Neolithic finds from Körtik Tepe and Çayönü alongside Roman and Artuqid treasures.",
    },
    insiderTip: {
      tr: "İçkale içindeki Aslanlı Çeşme'yi ve Dicle'ye bakan burç manzarasını mutlaka gör.",
      en: "Don't miss the Lion Fountain inside the citadel and the panoramic bastion view over the Tigris River.",
    },
    tags: { tr: ["Müze", "Arkeoloji", "İçkale"], en: ["Museum", "Archaeology", "Citadel"] },
    mustSee: true,
  },
  {
    id: "diyarbakir-dort-ayakli-minare",
    cityId: "diyarbakir",
    wikiQuery: "Four Legged Minaret Diyarbakir",
    name: { tr: "Dört Ayaklı Minare (Şeyh Mutahhar Camii)", en: "Four-Legged Minaret" },
    category: "historical",
    neighborhood: "Sur",
    lat: 37.9102,
    lng: 40.2389,
    rating: 4.7,
    reviewCount: 4800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 30,
    shortDesc: {
      tr: "1500 yılında Akkoyunlular tarafından yekpare 4 bazalt sütun üzerine kurulan Anadolu'daki tek örnek minare.",
      en: "Anatolia's only minaret standing on four monolithic basalt columns, built in 1500 by the Aq Qoyunlu.",
    },
    description: {
      tr: "Suriçi'nin dar bazalt sokaklarının simgesi Dört Ayaklı Minare, dört sütununun İslam'ın dört mezhebini simgelediğine inanılan benzersiz bir mimari mühendislik harikasıdır.",
      en: "A singular architectural marvel in Old Sur, balancing a square stone minaret atop four slender basalt pillars symbolizing the four schools of Islamic jurisprudence.",
    },
    insiderTip: {
      tr: "Hemen yakındaki Surp Giragos Ermeni Kilisesi ve Yenikapı Sokağı ile aynı 15 dakikalık yürüyüşte gezebilirsin.",
      en: "Combine with nearby Surp Giragos Armenian Church on a 15-minute stroll through Old Sur's basalt alleys.",
    },
    tags: { tr: ["Minare", "Mimari", "Sur"], en: ["Minaret", "Architecture", "Old Town"] },
  },
  {
    id: "diyarbakir-surp-giragos",
    cityId: "diyarbakir",
    wikiQuery: "Surp Giragos Armenian Church Diyarbakir",
    name: { tr: "Surp Giragos Ermeni Kilisesi", en: "Surp Giragos Armenian Church" },
    category: "historical",
    neighborhood: "Sur",
    lat: 37.9094,
    lng: 40.2371,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "Orta Doğu'nun en büyük Ermeni kilisesi; 7 sunaklı siyah bazalt mimarisi ve huzurlu avlusuyla çok kültürlü miras.",
      en: "The Middle East's largest Armenian church, crafted from black Diyarbakır basalt with seven altars and a peaceful courtyard.",
    },
    description: {
      tr: "Temelleri 1376'ya uzanan ve restore edilerek ibadete ve ziyarete açılan Surp Giragos Kilisesi, Diyarbakır'ın çok kültürlü tarihinin en görkemli simgelerinden biridir.",
      en: "With roots dating back to 1376, this beautifully restored basalt basilica stands as a luminous symbol of Diyarbakır's multicultural heritage.",
    },
    insiderTip: {
      tr: "Dört Ayaklı Minare'ye 2 dakika yürüme mesafesinde; bazalt sütunlu iç mekanın akustiği ve huzuru etkileyicidir.",
      en: "A 2-minute walk from the Four-Legged Minaret—step inside to admire the towering basalt columns.",
    },
    tags: { tr: ["Kilise", "Çok Kültürlü", "Sur"], en: ["Church", "Heritage", "Old Town"] },
  },
  {
    id: "diyarbakir-zerzevan-kalesi",
    cityId: "diyarbakir",
    wikiQuery: "Zerzevan Castle Mithras Temple Diyarbakir",
    name: { tr: "Zerzevan Kalesi ve Mithras Tapınağı (UNESCO Geçici)", en: "Zerzevan Castle & Mithras Temple" },
    category: "historical",
    neighborhood: "Çınar",
    lat: 37.6083,
    lng: 40.4992,
    rating: 4.8,
    reviewCount: 5200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Roma İmparatorluğu'nun doğu sınır garnizonu ve dünyanın en iyi korunmuş gizemli yeraltı Mithras Tapınağı.",
      en: "Easternmost Roman frontier garrison housing the world's best-preserved subterranean Temple of Mithras.",
    },
    description: {
      tr: "Diyarbakır-Mardin yolu üzerinde 124 metrelik kayalık tepeye kurulu Zerzevan Kalesi, 1.200 m surları, yeraltı sığınakları ve gizli Roma dini Mithraizm'in son tapınağıyla dünya çapında ün kazanmıştır.",
      en: "Perched on a rocky ridge between Diyarbakır and Mardin, this 3,000-year-old fortress preserves underground cisterns and the mysterious subterranean Temple of Mithras.",
    },
    insiderTip: {
      tr: "Diyarbakır-Mardin arası seyahat ediyorsan tam yol üzerinde! Gece gökyüzü gözlemi için de Türkiye'nin en iyi noktalarındandır.",
      en: "Right on the Diyarbakır–Mardin highway—don't miss descending into the rock-cut Mithras sanctuary.",
    },
    tags: { tr: ["Roma", "Mithras", "UNESCO"], en: ["Roman", "Mithras", "UNESCO"] },
    mustSee: true,
  },
  {
    id: "diyarbakir-malabadi-koprusu",
    cityId: "diyarbakir",
    wikiQuery: "Malabadi Bridge Diyarbakir",
    name: { tr: "Tarihi Malabadi Köprüsü (1147)", en: "Historic Malabadi Bridge (1147)" },
    category: "historical",
    neighborhood: "Silvan",
    lat: 38.1536,
    lng: 41.2036,
    rating: 4.8,
    reviewCount: 5900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "40,86 metrelik açıklığıyla dünyanın en geniş taş kemerli köprüsü (UNESCO Geçici Listesi); içine kervan odaları yapılmış!",
      en: "World's widest stone-arch bridge (40.86m span, built 1147)—complete with sheltered traveler rooms inside its piers.",
    },
    description: {
      tr: "Artuklular tarafından 1147'de Batman Çayı üzerine inşa edilen Malabadi Köprüsü, Evliya Çelebi'nin 'Ayasofya'nın kubbesi altına girer' diye övdüğü dev sivri kemeriyle Orta Çağ mühendisliğinin zirvesidir.",
      en: "Built by the Artuqids in 1147 over the Batman River, Malabadi's soaring pointed arch is wide enough to fit the dome of Hagia Sophia underneath.",
    },
    insiderTip: {
      tr: "Köprünün iki yanındaki taş kabartma insan, güneş ve aslan figürlerini yakından incele.",
      en: "Look closely at the medieval stone carvings of sun symbols, lions, and human figures along the bridge's sides.",
    },
    tags: { tr: ["Artuklu", "Taş Köprü", "UNESCO"], en: ["Artuqid", "Stone Bridge", "UNESCO"] },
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
