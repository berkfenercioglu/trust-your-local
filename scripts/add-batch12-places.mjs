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
  // AĞRI (+6)
  {
    id: "agri-meteor-cukuru",
    cityId: "agri",
    wikiQuery: "Dogubayazit Meteor Crater Agri",
    name: { tr: "Doğubayazıt Meteor Çukuru", en: "Doğubayazıt Meteor Crater" },
    category: "nature",
    neighborhood: "Sarıçavuş, Doğubayazıt",
    lat: 39.4239,
    lng: 44.4056,
    rating: 4.5,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "1892'de düşen göktaşının oluşturduğu, 35 metre genişliğinde ve 60 metre derinliğindeki dünyanın en büyük ikinci meteor çukuru.",
      en: "Formed by an 1892 meteorite impact, this 35m-wide, 60m-deep crater near the Iranian border is the world's second-largest.",
    },
    description: {
      tr: "Gürbulak Sınır Kapısı yakınlarındaki Doğubayazıt Meteor Çukuru, Alaska'dan sonra dünyanın en büyük ikinci göktaşı çukuru olarak bilinir ve Ağrı Dağı manzarası eşliğinde etkileyici bir jeolojik duraktır.",
      en: "Located near the Gürbulak border gate with views toward Mount Ararat, this dramatic geological crater was carved by a massive 1892 meteorite strike.",
    },
    insiderTip: {
      tr: "Nuh'un Gemisi İz Alanı ile aynı güzergahtadır; iki noktayı İshak Paşa Sarayı sonrası tek rotada birleştir.",
      en: "Combine with the Noah's Ark Durupınar site on the same afternoon drive from İshak Paşa Palace.",
    },
    tags: { tr: ["Meteor Çukuru", "Doğubayazıt", "Doğa"], en: ["Meteor Crater", "Geology", "Nature"] },
    mustSee: true,
  },
  {
    id: "agri-nuhun-gemisi-izi",
    cityId: "agri",
    wikiQuery: "Durupinar site Noahs Ark Agri",
    name: { tr: "Nuh'un Gemisi İz Alanı (Durupınar)", en: "Noah's Ark Site (Durupınar Formation)" },
    category: "nature",
    neighborhood: "Telçeker, Doğubayazıt",
    lat: 39.4405,
    lng: 44.2345,
    rating: 4.4,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Ağrı Dağı'nın karşısında gemi siluetini andıran 164 metrelik doğal jeolojik oluşum ve panoramik seyir tepesi.",
      en: "A striking 164-meter boat-shaped geological formation facing Mount Ararat that has fascinated explorers since 1959.",
    },
    description: {
      tr: "1959'da hava fotoğraflarıyla keşfedilen Durupınar oluşumu, gemi gövdesini andıran kusursuz simetrisi ve karşısındaki heybetli Ağrı Dağı manzarasıyla bölgenin en merak uyandıran duraklarından biridir.",
      en: "Spotted in aerial surveys in 1959, the boat-shaped Durupınar ridge sits directly opposite snow-capped Mount Ararat with a small visitor viewpoint.",
    },
    insiderTip: {
      tr: "Seyir terasından baktığında gemi silueti en net şekilde sabah veya ikindi eğik güneş ışığında seçilir.",
      en: "Visit in early morning or late afternoon when low-angle sunlight highlights the boat-shaped outline.",
    },
    tags: { tr: ["Nuh'un Gemisi", "Ağrı Dağı", "Manzara"], en: ["Noah's Ark", "Mount Ararat", "Viewpoint"] },
  },
  {
    id: "agri-balik-golu",
    cityId: "agri",
    wikiQuery: "Balik Lake Agri Turkey",
    name: { tr: "Balık Gölü (2.241 m Yüksek Dağ Gölü)", en: "Lake Balık (Turkey's Highest Lake)" },
    category: "nature",
    neighborhood: "Taşlıçay",
    lat: 39.7667,
    lng: 43.5667,
    rating: 4.8,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "2.241 metre rakımıyla Türkiye'nin en yüksek gölü; lav seti kıyıları, kırmızı benekli alabalığı ve tertemiz yayla havası.",
      en: "Turkey's highest lake at 2,241m—a crystal-clear volcanic lava-dam lake ringed by wildflower meadows and alpine peaks.",
    },
    description: {
      tr: "Taşlıçay ile Doğubayazıt arasındaki Balık Gölü, kuş adaları, kırmızı benekli endemik alabalıkları ve yazın bile serin kalan yüksek rakımlı atmosferiyle doğa fotoğrafçılarının gizli cennetidir.",
      en: "Nestled high in the Aras Mountains, Lake Balık shelters nesting waterbirds, endemic trout, and crisp summer air far from city crowds.",
    },
    insiderTip: {
      tr: "Göl kenarındaki köy tesislerinde taze kırmızı benekli alabalık ve yayla çayı içmeden dönme.",
      en: "Stop at a lakeside family terrace for freshly grilled red-spotted mountain trout.",
    },
    tags: { tr: ["Göl", "Yayla", "Alabalık"], en: ["Alpine Lake", "Highlands", "Nature"] },
    mustSee: true,
  },
  {
    id: "agri-ahmedi-hani-turbesi",
    cityId: "agri",
    wikiQuery: "Ahmedi Hani Tomb Dogubayazit",
    name: { tr: "Ahmed-i Hani Türbesi ve Külliyesi", en: "Ahmed-i Hani Tomb & Complex" },
    category: "historical",
    neighborhood: "Yukarı Tavla, Doğubayazıt",
    lat: 39.5206,
    lng: 44.1322,
    rating: 4.8,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "İshak Paşa Sarayı'nın hemen üst yamacında, 17. yüzyıl alim ve şairi Ahmed-i Hani'nin vadiye hakim taş külliyesi.",
      en: "Overlooking İshak Paşa Palace from the upper slope, this serene stone sanctuary honors 17th-century poet and scholar Ahmed-i Hani.",
    },
    description: {
      tr: "Mem u Zin eserinin yazarı büyük düşünür Ahmed-i Hani'nin türbesi ve zarif camisi, İshak Paşa Sarayı'nı tepeden gören muhteşem bir teras manzarasına sahiptir.",
      en: "Built on a dramatic rocky perch above İshak Paşa Palace, the complex offers both peaceful reflection and the finest elevated view of the palace below.",
    },
    insiderTip: {
      tr: "İshak Paşa Sarayı'nı en güzel kadrajla fotoğraflamak için türbe avlusunun ön terasına mutlaka çık.",
      en: "Walk up to the front stone terrace here for the most iconic bird's-eye photo of İshak Paşa Palace.",
    },
    tags: { tr: ["Türbe", "Manzara", "Tarih"], en: ["Shrine", "Panorama", "Heritage"] },
  },
  {
    id: "agri-eski-bayazit-camii",
    cityId: "agri",
    wikiQuery: "Old Bayazit Mosque Dogubayazit Castle",
    name: { tr: "Eski Bayazıt Camii ve Urartu Kalesi", en: "Old Bayazıt Mosque & Urartian Castle" },
    category: "historical",
    neighborhood: "Eski Bayazıt, Doğubayazıt",
    lat: 39.5244,
    lng: 44.1292,
    rating: 4.7,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "1514 Yavuz Sultan Selim dönemi tek kubbeli taş cami ve arkasındaki sarp kayalıklara oyulmuş 2.800 yıllık Urartu kalesi.",
      en: "A 1514 single-domed Ottoman mosque set right beneath dramatic 2,800-year-old Urartian rock-cut castle fortifications.",
    },
    description: {
      tr: "İshak Paşa Sarayı'nın hemen kuzeyindeki kayalık vadide yükselen Eski Bayazıt Camii ve Urartu döneminden kalma Doğubayazıt Kalesi, İpek Yolu'nun binlerce yıllık savunma hattını gözler önüne serer.",
      en: "Standing in the dramatic cliffside shadow of ancient Urartian ramparts, this 16th-century stone mosque marks the old Silk Road town of Bayazıt.",
    },
    insiderTip: {
      tr: "Saraydan yürüyerek 10 dakikada ulaşılır; kaya mezar kabartmalarını görmek için kalenin alt patikasını takip et.",
      en: "Just a 10-minute walk from İshak Paşa Palace—follow the lower trail to spot ancient Urartian rock-cut tomb reliefs.",
    },
    tags: { tr: ["Urartu", "Kale", "Osmanlı"], en: ["Urartian", "Castle", "Ottoman"] },
  },
  {
    id: "agri-diyadin-kaplicalari",
    cityId: "agri",
    wikiQuery: "Diyadin Hot Springs Canyon Agri",
    name: { tr: "Diyadin Kaplıcaları ve Murat Kanyonu", en: "Diyadin Hot Springs & Murat Canyon" },
    category: "nature",
    neighborhood: "Diyadin",
    lat: 39.4936,
    lng: 43.6714,
    rating: 4.6,
    reviewCount: 2600,
    priceLevel: "budget",
    entryFee: { tr: "Termal tesis giriş ücreti", en: "Thermal bath entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 120,
    shortDesc: {
      tr: "Murat Nehri kanyonunun içinden fışkıran 70°C şifalı kükürtlü termal kaynaklar ve doğal traverten oluşumları.",
      en: "Steaming 70°C mineral-rich thermal springs and natural travertine terraces rising right beside the Murat River canyon.",
    },
    description: {
      tr: "Doğu Anadolu'nun en önemli termal merkezlerinden Diyadin, karla kaplı dağların ortasında dumanı tüten doğal sıcak su kaynakları ve hemen yakınındaki Meya kaya mağaralarıyla benzersizdir.",
      en: "One of Eastern Anatolia's finest geothermal valleys, offering steaming outdoor mineral pools surrounded by dramatic canyon cliffs.",
    },
    insiderTip: {
      tr: "Diyadin'e gelmişken 12 km uzaklıktaki antik Meya Kaya Mağaraları'nı da rotana ekle.",
      en: "Pair your thermal soak with a quick drive to the ancient rock-cut Meya Caves 12 km away.",
    },
    tags: { tr: ["Termal", "Kanyon", "Şifalı Su"], en: ["Hot Springs", "Canyon", "Wellness"] },
  },

  // BİNGÖL (+6)
  {
    id: "bingol-cir-selalesi",
    cityId: "bingol",
    wikiQuery: "Cir Waterfall Bingol",
    name: { tr: "Çır Şelalesi (Ilıcalar)", en: "Çır Waterfall (Ilıcalar)" },
    category: "nature",
    neighborhood: "Uzundere, Ilıcalar",
    lat: 39.0414,
    lng: 40.6656,
    rating: 4.6,
    reviewCount: 1950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "50 metre yükseklikteki dik kayalıklardan gürül gürül dökülen, özellikle ilkbaharda coşan etkileyici doğa harikası.",
      en: "A dramatic 50-meter waterfall plunging down sheer volcanic rock cliffs—at its roaring peak during spring snowmelt.",
    },
    description: {
      tr: "Ilıcalar beldesindeki Çır Şelalesi, yüksek taş duvarlardan süzülen bembeyaz suları, serin vadi havası ve çevresindeki piknik alanlarıyla Bingöl'ün en popüler doğa kaçamağıdır.",
      en: "Surrounded by rugged highland cliffs near Ilıcalar, Çır Waterfall offers refreshing mist, scenic trails, and peaceful valley views.",
    },
    insiderTip: {
      tr: "Nisan–Haziran arasında su debisi en yüksek seviyededir; hemen yakınındaki Kös Kaplıcaları ile birleştir.",
      en: "Visit between April and June for maximum water flow, and pair with nearby Kös Hot Springs.",
    },
    tags: { tr: ["Şelale", "Doğa", "Fotoğraf"], en: ["Waterfall", "Nature", "Photography"] },
    mustSee: true,
  },
  {
    id: "bingol-hesarek-kayak-merkezi",
    cityId: "bingol",
    wikiQuery: "Hesarek Ski Resort Bingol",
    name: { tr: "Hesarek Kayak Merkezi", en: "Hesarek Ski Resort" },
    category: "nature",
    neighborhood: "Dikme, Merkez",
    lat: 38.8022,
    lng: 40.3217,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "moderate",
    entryFee: { tr: "Skipass ücretli", en: "Lift pass paid" },
    hours: "09:00 - 16:30",
    durationMinutes: 180,
    shortDesc: {
      tr: "2.500 metre rakımda toz kar kalitesi, 1.600 metrelik pisti ve telesiyejiyle Doğu'nun yükselen kış sporları merkezi.",
      en: "Eastern Anatolia's rising winter sports gem at 2,500m with powdery snow, a 1,600m main run, and panoramic chairlifts.",
    },
    description: {
      tr: "Bingöl merkeze sadece 34 km mesafedeki Hesarek Dağı Kayak Merkezi, Aralık'tan Nisan'a kadar süren uzun kar sezonu, modern telesiyeji ve sakin pistleriyle kayak tutkunlarının gözdesidir.",
      en: "Just 34 km from Bingöl center, Hesarek delivers uncrowded alpine slopes, modern lifts, and snow cover from December into April.",
    },
    insiderTip: {
      tr: "Hafta içi neredeyse hiç sıra beklemeden kayabilirsin; ekipman kiralama tesis içinde mevcut.",
      en: "Ski on weekdays for zero lift lines; full ski and snowboard rentals are available on site.",
    },
    tags: { tr: ["Kayak", "Kış Turizmi", "Dağ"], en: ["Skiing", "Winter", "Alpine"] },
  },
  {
    id: "bingol-zag-magaralari",
    cityId: "bingol",
    wikiQuery: "Zag Caves Solhan Bingol",
    name: { tr: "Zağ Mağaraları (5 Katlı Kaya Yerleşimi)", en: "Zağ Cliff Caves (5-Story Rock Dwellings)" },
    category: "historical",
    neighborhood: "Gökçeli, Solhan",
    lat: 38.9489,
    lng: 41.0972,
    rating: 4.7,
    reviewCount: 1100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Murat Nehri'ne bakan sarp kayalığa 5 kat halinde oyulmuş, erken dönem 26 odalı gizemli kaya yerleşimi.",
      en: "Mysterious 5-story cliffside settlement with 26 hand-carved rock chambers overlooking the Murat River valley.",
    },
    description: {
      tr: "Solhan ilçesindeki Zağ Mağaraları, MS 5. yüzyıla uzanan kat kat oyulmuş odaları, tünelleri ve geçitleriyle Doğu Anadolu'nun Kapadokya'yı andıran az bilinen arkeolojik hazinesidir.",
      en: "Dating back to the 5th century AD, these multi-level cliff chambers and rock passages recall Cappadocia in a wild highland canyon.",
    },
    insiderTip: {
      tr: "Yüzen Adalar'a sadece 25 dakika uzaklıktadır; kayalık patika için kaymaz spor ayakkabı giy.",
      en: "Only 25 minutes from the Floating Islands—wear sturdy grip shoes for the rocky cliff path.",
    },
    tags: { tr: ["Kaya Mağarası", "Arkeoloji", "Solhan"], en: ["Cliff Caves", "Archaeology", "Hidden Gem"] },
    mustSee: true,
  },
  {
    id: "bingol-kos-kaplicalari",
    cityId: "bingol",
    wikiQuery: "Kos Thermal Springs Bingol",
    name: { tr: "Kös Kaplıcaları (Termal Şifa Merkezi)", en: "Kös Thermal Hot Springs" },
    category: "nature",
    neighborhood: "Ilıcalar",
    lat: 39.0094,
    lng: 40.6297,
    rating: 4.5,
    reviewCount: 2800,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti", en: "Entry fee" },
    hours: "08:00 - 22:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "47°C doğal mineralli şifalı sularıyla yüzyıllardır romatizma ve yorgunluk için tercih edilen tarihi kaplıca.",
      en: "Naturally heated 47°C mineral springs treasured for centuries as a rejuvenating highland spa retreat.",
    },
    description: {
      tr: "Bingöl–Erzurum yolu üzerindeki Ilıcalar beldesinde yer alan Kös Kaplıcaları, zengin bikarbonatlı termal suları ve yenilenen aile banyolarıyla dört mevsim dinlenme imkanı sunar.",
      en: "Set in the scenic Ilıcalar valley, Kös Hot Springs offers mineral-rich thermal pools and private family baths year-round.",
    },
    insiderTip: {
      tr: "Çır Şelalesi yürüyüşünden sonra sıcak termal havuzda yorgunluk atmak harika bir kombinasyon.",
      en: "The ideal warm soak right after hiking at nearby Çır Waterfall.",
    },
    tags: { tr: ["Kaplıca", "Termal", "Dinlenme"], en: ["Thermal Spa", "Hot Springs", "Relax"] },
  },
  {
    id: "bingol-kral-kizi-kalesi",
    cityId: "bingol",
    wikiQuery: "Kral Kizi Castle Genc Bingol",
    name: { tr: "Kral Kızı (Dara Hini) Kalesi", en: "Kral Kızı (Dara Hini) Hilltop Castle" },
    category: "historical",
    neighborhood: "Genç",
    lat: 38.7492,
    lng: 40.5586,
    rating: 4.5,
    reviewCount: 1200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Murat Nehri'ne hakim dik tepe üzerinde yükselen, Pers ve Urartu dönemlerinden izler taşıyan efsanevi antik kale.",
      en: "Legendary Persian and Urartian hilltop citadel crowning a steep bluff directly above the sweeping Murat River.",
    },
    description: {
      tr: "Genç ilçesinde Murat Nehri'nin kıyısındaki sarp kayalığa kurulan Kral Kızı Kalesi, Pers Kralı Darius'un kızı için yaptırdığı efsanesi ve gün batımındaki nehir manzarasıyla büyüler.",
      en: "Steeped in legend linking it to Persian King Darius, the ancient ramparts reward visitors with commanding sunset panoramas over the Murat River.",
    },
    insiderTip: {
      tr: "Gün batımına 30 dakika kala çık; Murat Nehri vadisi altın rengine bürünür.",
      en: "Arrive 30 minutes before sunset when golden light floods the Murat River gorge.",
    },
    tags: { tr: ["Kale", "Murat Nehri", "Tarih"], en: ["Castle", "River View", "Ancient"] },
  },
  {
    id: "bingol-kigi-kalesi",
    cityId: "bingol",
    wikiQuery: "Kigi Castle Bingol",
    name: { tr: "Kiğı Kalesi ve Tarihi Çarşı Camii", en: "Kiğı Castle & Historic Mosque" },
    category: "historical",
    neighborhood: "Kiğı",
    lat: 39.3089,
    lng: 40.3472,
    rating: 4.6,
    reviewCount: 950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Sarp kanyonun üzerine kartal yuvası gibi kurulmuş antik Kiğı Kalesi ve 1401 yapımı Akkoyunlu döneminden Çarşı Camii.",
      en: "Eagle-nest mountain fortress overlooking a rugged valley alongside the 1401 Aq Qoyunlu stone mosque.",
    },
    description: {
      tr: "Tarihi İpek Yolu'nun kuzey geçitlerinden Kiğı, sarp kayalıklara tırmanan kale kalıntıları, 600 yıllık taş camisi ve berrak dağ sularıyla zamanın yavaş aktığı bir yayla ilçesidir.",
      en: "Perched along an ancient mountain pass, Kiğı preserves medieval fortress walls, a 600-year-old stone mosque, and serene alpine air.",
    },
    insiderTip: {
      tr: "Kiğı'nın coğrafi işaretli yayla balı ve dut pekmezini yerel üreticilerden mutlaka tat.",
      en: "Sample Kiğı's renowned highland honey and mulberry molasses from local town shops.",
    },
    tags: { tr: ["Kale", "Akkoyunlu", "Yayla"], en: ["Fortress", "Heritage", "Highlands"] },
  },

  // ÇANKIRI (+6)
  {
    id: "cankiri-tas-mescit",
    cityId: "cankiri",
    wikiQuery: "Tas Mescit Cankiri",
    name: { tr: "Taş Mescit (1235 Selçuklu Darüşşifası)", en: "Taş Mescit (1235 Seljuk Hospital)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.6019,
    lng: 33.6197,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1235'te Anadolu Selçuklu döneminde şifahane olarak inşa edilen, ejder ve yılan kabartmalı tıp sembollü tarihi yapı.",
      en: "1235 Seljuk hospital and madrasa adorned with intricate stone dragon and serpent carvings—early symbols of medicine.",
    },
    description: {
      tr: "Atabey Cemaleddin Ferruh tarafından yaptırılan Taş Mescit, Anadolu'nun en eski tıp merkezlerinden biridir. Bugün tıp sembolü olarak kullanılan çift yılan figürünün özgün taş kabartması burada yer alır.",
      en: "Founded by Seljuk governor Cemaleddin Ferruh, this 13th-century stone complex features rare intertwined serpent reliefs symbolizing medieval healing.",
    },
    insiderTip: {
      tr: "İç avludaki taş ejder ve yılan kabartmasını yakından incelemeyi unutma.",
      en: "Look closely in the stone courtyard for the original carved serpent relief.",
    },
    tags: { tr: ["Selçuklu", "Darüşşifa", "Tarih"], en: ["Seljuk", "Medieval", "Heritage"] },
    mustSee: true,
  },
  {
    id: "cankiri-kalesi",
    cityId: "cankiri",
    wikiQuery: "Cankiri Castle",
    name: { tr: "Çankırı Kalesi ve Emir Karatekin Türbesi", en: "Çankırı Castle & Emir Karatekin Tomb" },
    category: "historical",
    neighborhood: "Kale, Merkez",
    lat: 40.6061,
    lng: 33.6164,
    rating: 4.6,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Romalılar, Bizanslılar ve Danişmendlilerden miras panoramik şehir kalesi ve şehrin fatihi Emir Karatekin'in türbesi.",
      en: "Panoramic hilltop fortress spanning Roman, Byzantine, and Danishmend eras with sweeping views over Çankırı.",
    },
    description: {
      tr: "Şehre hakim yüksek tepe üzerine kurulan Çankırı Kalesi, antik kaya mezarları, su sarnıçları, 1074'te şehri fetheden Emir Karatekin Türbesi ve gün batımı seyir teraslarıyla keyifli bir yürüyüş sunar.",
      en: "Crowning the hill above downtown Çankırı, the fortress park blends ancient cisterns, medieval history, and wide sunset vistas.",
    },
    insiderTip: {
      tr: "Akşamüstü gün batımında çıkıp tüm şehri ve Ilgaz siluetini panoramik izle.",
      en: "Head up at golden hour for wide views across the city and distant Ilgaz peaks.",
    },
    tags: { tr: ["Kale", "Panoramik", "Tarih"], en: ["Castle", "Panorama", "History"] },
  },
  {
    id: "cankiri-muzesi",
    cityId: "cankiri",
    wikiQuery: "Cankiri Museum",
    name: { tr: "Çankırı Müzesi (8 Milyon Yıllık Fosil Salonu)", en: "Çankırı Museum (8-Million-Year-Old Fossils)" },
    category: "museums",
    neighborhood: "Merkez",
    lat: 40.6003,
    lng: 33.6158,
    rating: 4.8,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz / MüzeKart", en: "Free / MuseumPass" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 60,
    shortDesc: {
      tr: "1905 yapımı tarihi Adliye binasında, Çorakyerler kazılarından çıkan 8 milyon yıllık kılıç dişli kaplan ve gergedan fosilleri.",
      en: "Housed in a 1905 neoclassical hall, showcasing 8-million-year-old saber-toothed cat, giraffe, and rhino fossils.",
    },
    description: {
      tr: "Türkiye'nin en zengin doğa tarihi koleksiyonlarından birine sahip Çankırı Müzesi, Hitit ve Roma eserlerinin yanı sıra Anadolu'nun milyonlarca yıl önceki dev memeli fosilleriyle her yaştan gezgini büyüler.",
      en: "One of Turkey's standout paleontology and archaeology museums, pairing Hittite and Roman artifacts with extraordinary prehistoric mammal fossils.",
    },
    insiderTip: {
      tr: "Üst kattaki Çorakyerler Doğa Tarihi salonundaki dev fil ve kılıç dişli kaplan fosilleri mutlaka görülmeli.",
      en: "Don't miss the upstairs Natural History hall with giant prehistoric elephant and saber-tooth fossils.",
    },
    tags: { tr: ["Müze", "Fosil", "Arkeoloji"], en: ["Museum", "Fossils", "Archaeology"] },
    mustSee: true,
  },
  {
    id: "cankiri-bugday-pazari-medresesi",
    cityId: "cankiri",
    wikiQuery: "Bugday Pazari Madrasa Cankiri",
    name: { tr: "Buğday Pazarı Medresesi (1781) & Yaren Kültürü", en: "Buğday Pazarı Madrasa (1781) & Yaren Hall" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 40.5994,
    lng: 33.6181,
    rating: 4.7,
    reviewCount: 1850,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 18:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "İki katlı ahşap revaklı 18. yüzyıl Osmanlı medresesi; bugün el sanatları, yöresel mutfak ve UNESCO Yaren geleneği merkezi.",
      en: "Two-story timber-arcaded 1781 Ottoman madrasa now hosting artisan workshops, local tea, and UNESCO Yaren folk heritage.",
    },
    description: {
      tr: "Şehrin kalbindeki zarif Buğday Pazarı Medresesi, huzurlu avlusu, yöresel el sanatları atölyeleri ve Çankırı'nın UNESCO Somut Olmayan Kültürel Miras listesindeki Yaren kültürünü tanıtan odalarıyla öne çıkar.",
      en: "A charming wooden-gallery courtyard in downtown Çankırı celebrating local crafts and the UNESCO-listed Yaren Sohbet community tradition.",
    },
    insiderTip: {
      tr: "Avluda Türk kahvesi içip Çankırı kaya tuzu lambası ve yöresel el işi hediyeliklere göz atabilirsin.",
      en: "Enjoy Turkish coffee in the courtyard and browse natural Çankırı rock-salt lamps.",
    },
    tags: { tr: ["Medrese", "UNESCO", "Kültür"], en: ["Madrasa", "UNESCO", "Culture"] },
  },
  {
    id: "cankiri-buyuk-cami",
    cityId: "cankiri",
    wikiQuery: "Sultan Suleyman Mosque Cankiri",
    name: { tr: "Büyük Cami (Sultan Süleyman Camii)", en: "Grand Mosque (Sultan Süleyman Mosque)" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 40.6011,
    lng: 33.6169,
    rating: 4.8,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "05:00 - 22:00",
    durationMinutes: 25,
    shortDesc: {
      tr: "Kanuni Sultan Süleyman'ın emriyle 1558'de Mimar Sinan'ın kalfası Sadık Kalfa'ya yaptırılan anıtsal klasik Osmanlı camisi.",
      en: "Monumental 1558 classical Ottoman mosque commissioned by Sultan Süleyman the Magnificent and built by Mimar Sinan's master apprentice.",
    },
    description: {
      tr: "Çankırı'nın en büyük tarihi camisi olan Sultan Süleyman Camii, kusursuz kesme taş işçiliği, geniş kubbesi ve ferah avlusuyla 16. yüzyıl Osmanlı mimarisini şehrin kalbinde yaşatır.",
      en: "Distinguished by harmonious stonework and a soaring central dome, this 16th-century landmark anchors Çankırı's historic center.",
    },
    insiderTip: {
      tr: "Çankırı Müzesi ve Buğday Pazarı Medresesi'ne yürüyerek 3 dakika mesafededir.",
      en: "Just a 3-minute walk from both the Çankırı Museum and Buğday Pazarı Madrasa.",
    },
    tags: { tr: ["Osmanlı", "Cami", "Mimari"], en: ["Ottoman", "Mosque", "Architecture"] },
  },
  {
    id: "cankiri-sakaeli-kaya-mezarlari",
    cityId: "cankiri",
    wikiQuery: "Sakaeli Rock Tombs Cankiri",
    name: { tr: "Sakaeli Kaya Mezarları ve Peribacaları", en: "Sakaeli Rock Tombs & Fairy Chimneys" },
    category: "nature",
    neighborhood: "Sakaeli, Orta",
    lat: 40.6806,
    lng: 33.1511,
    rating: 4.6,
    reviewCount: 1350,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Devrez Çayı vadisinde yükselen volkanik peribacaları ve sarp kayalara oyulmuş Roma–Bizans dönemi kaya mezarları.",
      en: "Mini-Cappadocia volcanic fairy chimneys and Roman-Byzantine cliff tombs sculpted along the scenic Devrez River valley.",
    },
    description: {
      tr: "Orta ilçesindeki Sakaeli köyü, volkanik tüf kayaların rüzgarla şekillendirdiği peribacaları ve yüzlerce yıllık kaya oyma yerleşimleriyle Çankırı'nın keşfedilmemiş doğa ve tarih durağıdır.",
      en: "Carved by wind and ancient hands, Sakaeli's tuff spires and rock-cut tombs offer a quiet, photogenic alternative to crowded valleys.",
    },
    insiderTip: {
      tr: "Fotoğraf çekimi için öğleden sonra geç saatlerde kayalara vuran sıcak ışığı yakala.",
      en: "Late afternoon sun turns the volcanic tuff cliffs a rich golden-terracotta tone.",
    },
    tags: { tr: ["Peribacaları", "Kaya Mezarları", "Doğa"], en: ["Fairy Chimneys", "Rock Tombs", "Nature"] },
  },

  // GÜMÜŞHANE (+6)
  {
    id: "gumushane-torul-cam-teras",
    cityId: "gumushane",
    wikiQuery: "Torul Castle Glass Terrace Gumushane",
    name: { tr: "Torul Kalesi Cam Seyir Terası", en: "Torul Castle Glass Skywalk" },
    category: "nature",
    neighborhood: "Torul",
    lat: 40.5564,
    lng: 39.2908,
    rating: 4.7,
    reviewCount: 6800,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti (~40 ₺)", en: "Entry fee (~40 TRY)" },
    hours: "09:00 - 19:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Harşit Vadisi'nden 240 metre yükseklikte, tarihi kale kayalıklarından boşluğa uzanan Türkiye'nin en yüksek cam teraslarından biri.",
      en: "Dramatic glass skywalk projecting 240 meters above the Harşit River gorge from medieval Torul Castle's cliffside perch.",
    },
    description: {
      tr: "Trabzon–Gümüşhane yolu üzerindeki Torul Kalesi Cam Seyir Terası, ayaklarınızın altında uzanan uçurum manzarası, vadiye uzanan zipline hattı ve kanyon panoramasıyla adrenalin ve manzarayı buluşturur.",
      en: "Suspended high above the lush Harşit Valley, Torul's glass terrace delivers exhilarating cliff-edge views right on the scenic Zigana route.",
    },
    insiderTip: {
      tr: "Karaca Mağarası'na sadece 15 dakika mesafededir; ikisini aynı yarım günde rahatça gezebilirsin.",
      en: "Only 15 minutes from Karaca Cave—visit both together on the same morning.",
    },
    tags: { tr: ["Cam Teras", "Manzara", "Adrenalin"], en: ["Glass Skywalk", "Panorama", "Thrill"] },
    mustSee: true,
  },
  {
    id: "gumushane-santa-harabeleri",
    cityId: "gumushane",
    wikiQuery: "Santa Ruins Dumanli Gumushane",
    name: { tr: "Santa Harabeleri (Dumanlı Köyü)", en: "Historic Santa Stone Villages (Dumanlı)" },
    category: "historical",
    neighborhood: "Dumanlı, Merkez",
    lat: 40.5569,
    lng: 39.8058,
    rating: 4.8,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Bulutların üzerinde 7 tarihi mahalleden oluşan, 17. yüzyıldan kalma 300'den fazla taş ev, kilise ve çeşmeli sisli yayla vadisi.",
      en: "Atmospheric cloud-wrapped mountain valley preserving 17th-century stone villages, arched bridges, and historic chapels.",
    },
    description: {
      tr: "Doğu Karadeniz'in en mistik noktalarından Santa Harabeleri, yemyeşil sarp yamaçlara dizilmiş tek katlı kesme taş evleri, kemerli köprüleri ve sislerin arasından beliren siluetiyle fotoğrafçılar için büyüleyicidir.",
      en: "Scattered across seven steep alpine neighborhoods, Santa's masonry houses and misty trails feel frozen in time high in the Pontic Alps.",
    },
    insiderTip: {
      tr: "Yaz aylarında bile serin ve sisli olur; yanına rüzgarlık al ve sis dağılırken fotoğraf çek.",
      en: "Bring a light windbreaker even in July—the valley clouds drift dramatically through the stone ruins.",
    },
    tags: { tr: ["Tarihi Köy", "Yayla", "Fotoğraf"], en: ["Historic Village", "Highlands", "Misty"] },
    mustSee: true,
  },
  {
    id: "gumushane-tomara-selalesi",
    cityId: "gumushane",
    wikiQuery: "Tomara Waterfall Siran Gumushane",
    name: { tr: "Tomara Şelalesi Tabiat Parkı", en: "Tomara Waterfall Nature Park" },
    category: "nature",
    neighborhood: "Seydibaba, Şiran",
    lat: 40.0725,
    lng: 39.0489,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 20:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "Dağın yamacından 40 ayrı gözden fışkıran berrak kaynak sularının 25 metreden bembeyaz döküldüğü 'Kırk Gözeler' şelalesi.",
      en: "Spectacular 'Forty Springs' waterfall where 40 crystal-clear subterranean streams burst directly from the mountainside.",
    },
    description: {
      tr: "Şiran ilçesindeki Tomara Şelalesi, ahşap yürüyüş yolları, seyir terasları ve kayaların arasından kırk farklı koldan fışkıran gür sularıyla yaz sıcağında serinleten eşsiz bir tabiat parkıdır.",
      en: "Wooden walkways bring you right beneath the misty curtain of forty natural springs pouring down mossy cliffs.",
    },
    insiderTip: {
      tr: "Girişteki yöresel tezgahlardan Gümüşhane'nin meşhur cevizli pestil ve kömesini taze taze alabilirsin.",
      en: "Pick up fresh walnut pestil and köme (traditional mulberry-walnut sweets) at the park entrance.",
    },
    tags: { tr: ["Şelale", "Tabiat Parkı", "Doğa"], en: ["Waterfall", "Nature Park", "Springs"] },
  },
  {
    id: "gumushane-suleymaniye-mahallesi",
    cityId: "gumushane",
    wikiQuery: "Suleymaniye Quarter Old Gumushane",
    name: { tr: "Süleymaniye Mahallesi (Eski Gümüşhane)", en: "Süleymaniye Quarter (Old Gümüşhane)" },
    category: "historical",
    neighborhood: "Süleymaniye, Merkez",
    lat: 40.4439,
    lng: 39.4647,
    rating: 4.7,
    reviewCount: 2500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Osmanlı'nın gümüş darphanesine ev sahipliği yapmış, cami, kilise, hamam ve taş konakların yan yana durduğu kadim mahalle.",
      en: "Historic Ottoman silver-mining quarter where centuries-old mosques, stone mansions, bathhouses, and churches stand side by side.",
    },
    description: {
      tr: "Gümüşhane'ye adını veren tarihi maden şehri Süleymaniye, Kanuni Sultan Süleyman Camii, restore edilen taş konakları ve dar Arnavut kaldırımlı sokaklarıyla çok kültürlü bir açık hava müzesidir.",
      en: "Once home to an imperial Ottoman silver mint, Old Gümüşhane preserves atmospheric cobblestone lanes and multicultural stone landmarks.",
    },
    insiderTip: {
      tr: "Restore edilmiş tarihi konak kafesinde kuşburnu çayı veya siron eşliğinde vadi manzarasının tadını çıkar.",
      en: "Relax at a restored stone mansion café with rosehip tea and local siron pastries.",
    },
    tags: { tr: ["Eski Şehir", "Osmanlı", "Tarih"], en: ["Old Town", "Ottoman", "Heritage"] },
  },
  {
    id: "gumushane-kov-kalesi",
    cityId: "gumushane",
    wikiQuery: "Kov Castle Gumushane",
    name: { tr: "Kov Kalesi (1361)", en: "Kov Cliffside Castle (1361)" },
    category: "historical",
    neighborhood: "Esentepe, Merkez",
    lat: 40.3711,
    lng: 39.6194,
    rating: 4.6,
    reviewCount: 1650,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "130 metre yüksekliğindeki sarp kaya kütlesinin tepesine 1361'de inşa edilen, Doğu Karadeniz'in en iyi korunmuş orta çağ kalesi.",
      en: "Dramatic 1361 medieval fortress crowning a sheer 130-meter rock crag—one of the best-preserved castles in the Black Sea region.",
    },
    description: {
      tr: "Tarihi İpek Yolu'nu korumak için inşa edilen Kov Kalesi, gökyüzüne uzanan sarp taş surları ve çevresindeki yemyeşil vadi manzarasıyla masalsı bir orta çağ silueti çizer.",
      en: "Guarding the ancient Silk Road pass for over 650 years, Kov Castle's intact stone walls soar dramatically above the green valley.",
    },
    insiderTip: {
      tr: "Kalenin en etkileyici fotoğrafı karşı tepedeki yoldan yaklaşırken çekilir.",
      en: "Stop along the approach road on the opposite hill for the most dramatic wide shot of the castle crag.",
    },
    tags: { tr: ["Kale", "Orta Çağ", "İpek Yolu"], en: ["Castle", "Medieval", "Silk Road"] },
  },
  {
    id: "gumushane-artabel-golleri",
    cityId: "gumushane",
    wikiQuery: "Artabel Lakes Nature Park Gumushane",
    name: { tr: "Artabel Gölleri Tabiat Parkı", en: "Artabel Glacial Lakes Nature Park" },
    category: "nature",
    neighborhood: "Gülaçar, Torul",
    lat: 40.4022,
    lng: 39.0642,
    rating: 4.9,
    reviewCount: 1200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7 (Temmuz-Eylül önerilir)",
    durationMinutes: 180,
    shortDesc: {
      tr: "2.800–3.000 metre rakımda 18 buzul krater gölü, karlı zirveler ve endemik dağ çiçekleriyle trekking tutkunlarının zirvesi.",
      en: "High-altitude alpine wilderness at 2,900m featuring 18 turquoise glacial crater lakes, summer snowfields, and epic trekking trails.",
    },
    description: {
      tr: "Gavur Dağları'nın zirvelerinde saklanan Artabel Gölleri, Türkiye'nin en bakir buzul gölü havzalarından biridir. Yaz aylarında berrak göllerde zirve yansımaları büyüleyici kareler verir.",
      en: "Tucked high in the Gavur Mountains, Artabel's chain of 18 crystalline glacial lakes is a dream destination for serious hikers and nature lovers.",
    },
    insiderTip: {
      tr: "Yüksek rakım nedeniyle Temmuz–Eylül ayları en ideal dönemdir; yüksek tabanlı araç ve trekking botu şart.",
      en: "Best visited July through September; bring proper hiking boots and layered mountain gear.",
    },
    tags: { tr: ["Buzul Gölü", "Trekking", "Zirve"], en: ["Glacial Lakes", "Trekking", "Alpine"] },
  },

  // HAKKARİ (+6)
  {
    id: "hakkari-cennet-cehennem-vadisi",
    cityId: "hakkari",
    wikiQuery: "Cilo Mountains Cennet Cehennem Valley Hakkari",
    name: { tr: "Cennet-Cehennem Vadisi (Cilo Etekleri)", en: "Heaven & Hell Valley (Cilo Foothills)" },
    category: "nature",
    neighborhood: "Kırıkdağ, Merkez",
    lat: 37.5356,
    lng: 43.9228,
    rating: 4.9,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Aynı karede hem binlerce yıllık buzulları hem de rengarenk ters laleleri görebileceğin, dört mevsimi bir arada yaşatan vadi.",
      en: "Astonishing alpine valley where millennia-old glaciers and vibrant wildflower meadows coexist side by side.",
    },
    description: {
      tr: "Cilo Dağları'nın eteklerindeki Cennet-Cehennem Vadisi, bir yanda sarp karlı buzullar, hemen birkaç adım ötede çağlayan dereler ve çiçek açmış yeşil çayırlarıyla Türkiye'nin en sıra dışı coğrafyalarından biridir.",
      en: "At the foot of the Cilo Mountains, glacial ice shelves melt directly into rushing emerald streams lined with wild tulips and orchids.",
    },
    insiderTip: {
      tr: "Haziran–Ağustos arası yol açık ve doğa en renkli halindedir; sabah erken saatlerde ışık harika olur.",
      en: "Best visited June to August when trails are open and wildflowers bloom right beside the glacial snow.",
    },
    tags: { tr: ["Buzul", "Vadi", "Cilo Dağları"], en: ["Glacier", "Valley", "Mountains"] },
    mustSee: true,
  },
  {
    id: "hakkari-bercelan-yaylasi",
    cityId: "hakkari",
    wikiQuery: "Bercalan Plateau Hakkari",
    name: { tr: "Berçelan Yaylası (3.300 m) ve Kaya Resimleri", en: "Berçelan Highland Plateau (3,300m)" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 37.6517,
    lng: 43.7539,
    rating: 4.8,
    reviewCount: 1600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "3.300 metre rakımda buzul gölleri, göçer çadırları, serin pınarlar ve binlerce yıllık tarih öncesi kaya resimleri.",
      en: "Vast 3,300-meter alpine meadow dotted with glacial tarns, summer shepherd camps, and prehistoric rock engravings.",
    },
    description: {
      tr: "Hakkari merkeze 18 km mesafedeki Berçelan Yaylası, yaz ortasında bile erimeyen kar kümeleri, berrak yayla gölleri ve tarih öncesi döneme ait kaya çizimleriyle büyüleyici bir yüksek dağ platosudur.",
      en: "Just 18 km north of Hakkari city, Berçelan rises to 3,300m with lingering summer snowdrifts, glacial pools, and ancient petroglyphs.",
    },
    insiderTip: {
      tr: "Yazın yaylada taze otlu peynir ve yayık ayranı tadabilirsin; gün batımında sıcaklık hızla düşer, mont al.",
      en: "Try fresh herbed highland cheese from local camps and pack a warm jacket for crisp evening air.",
    },
    tags: { tr: ["Yayla", "Buzul Gölü", "Doğa"], en: ["Plateau", "Alpine", "Nature"] },
    mustSee: true,
  },
  {
    id: "hakkari-merga-butan-kayak",
    cityId: "hakkari",
    wikiQuery: "Merga Butan Ski Center Hakkari",
    name: { tr: "Merga Bütan Kayak Merkezi", en: "Merga Bütan Ski Center" },
    category: "nature",
    neighborhood: "Merkez",
    lat: 37.6203,
    lng: 43.6942,
    rating: 4.7,
    reviewCount: 2100,
    priceLevel: "moderate",
    entryFee: { tr: "Skipass ücretli", en: "Lift pass paid" },
    hours: "09:00 - 16:30",
    durationMinutes: 180,
    shortDesc: {
      tr: "2.800 metre rakımıyla Türkiye'de kar sezonunun en uzun sürdüğü (6 ay!) modern telesiyejli yüksek irtifa kayak merkezi.",
      en: "High-altitude 2,800m ski resort boasting one of Turkey's longest snow seasons—up to six months of crisp alpine powder.",
    },
    description: {
      tr: "Hakkari merkeze sadece 12 km uzaklıktaki Merga Bütan, 4'lü telesiyeji, 3,5 km'yi bulan pistleri ve Mayıs başına kadar süren kar kalitesiyle Türkiye'nin en özel kış destinasyonlarından biridir.",
      en: "Only 12 km from downtown Hakkari, Merga Bütan features a quad chairlift, panoramic alpine runs, and snow lasting into late spring.",
    },
    insiderTip: {
      tr: "Mart ve Nisan aylarında güneşli bahar havasında toz karda kayak keyfi yapabilirsin.",
      en: "March and April bring sunny bluebird skies paired with deep high-altitude snow.",
    },
    tags: { tr: ["Kayak", "Kar", "Dağ"], en: ["Skiing", "Snow", "Alpine"] },
  },
  {
    id: "hakkari-tas-kopru-semdinli",
    cityId: "hakkari",
    wikiQuery: "Semdinli Stone Bridge Hakkari",
    name: { tr: "Şemdinli Tarihi Taş Köprü (1898)", en: "Historic Şemdinli Stone Bridge (1898)" },
    category: "historical",
    neighborhood: "Bağlar, Şemdinli",
    lat: 37.2722,
    lng: 44.5442,
    rating: 4.8,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Şemdinli Çayı üzerinde 11 metre yükseklikte tek kemerle zarifçe yükselen, ceviz ağaçlarıyla çevrili 1898 yapımı taş köprü.",
      en: "Graceful 1898 single-arch stone bridge spanning the emerald Şemdinli River amid lush walnut groves.",
    },
    description: {
      tr: "1898 yılında kesme taştan inşa edilen Şemdinli Taş Köprü, sivri kemer mimarisi, altından akan berrak dağ suyu ve hemen yukarısındaki tarihi Kayme Sarayı ile bölgenin kartpostallık simgesidir.",
      en: "Built in 1898 with a soaring pointed arch over crystal-clear mountain waters, this stone bridge is Şemdinli's most iconic landmark.",
    },
    insiderTip: {
      tr: "Köprünün hemen yakınındaki tarihi Kayme Sarayı kalıntılarını da aynı durakta gez.",
      en: "Combine with the nearby historic Kayme Palace ruins just up the valley.",
    },
    tags: { tr: ["Taş Köprü", "Şemdinli", "Tarih"], en: ["Stone Bridge", "Heritage", "Scenic"] },
  },
  {
    id: "hakkari-kayme-sarayi",
    cityId: "hakkari",
    wikiQuery: "Kayme Palace Semdinli Hakkari",
    name: { tr: "Kayme Sarayı ve Nehri (Bağlar) Köyü", en: "Kayme Palace & Historic Nehri Village" },
    category: "historical",
    neighborhood: "Bağlar (Nehri), Şemdinli",
    lat: 37.2656,
    lng: 44.5394,
    rating: 4.7,
    reviewCount: 1150,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "19. yüzyıldan kalma iki katlı kesme taş Kayme Sarayı, tarihi medrese ve yemyeşil bahçeli kadim Nehri yerleşimi.",
      en: "19th-century two-story cut-stone Kayme Palace ruins nestled in the lush historic orchard village of Nehri.",
    },
    description: {
      tr: "Şemdinli'nin yemyeşil Bağlar (Nehri) vadisinde yer alan Kayme Sarayı, zarif taş kemerleri, oymalı giriş kapısı ve çevresindeki yüzyıllık çınar ağaçlarıyla bölgenin kültürel belleğini taşır.",
      en: "Tucked inside a fertile walnut and plane-tree valley, Kayme Palace showcases refined 19th-century masonry and serene mountain scenery.",
    },
    insiderTip: {
      tr: "Şemdinli'nin ünlü organik kara kovan balını Bağlar köyü çevresindeki üreticilerden tadabilirsin.",
      en: "Sample Şemdinli's prized organic wildflower honeycomb from local beekeepers in the valley.",
    },
    tags: { tr: ["Saray", "Tarih", "Şemdinli"], en: ["Palace", "Heritage", "Valley"] },
  },
  {
    id: "hakkari-zap-vadisi-seyir",
    cityId: "hakkari",
    wikiQuery: "Zap River Valley Canyon Hakkari",
    name: { tr: "Zap Suyu Vadisi ve Doğa Yürüyüşü", en: "Zap River Gorge & Scenic Canyon" },
    category: "nature",
    neighborhood: "Zap Vadisi, Merkez",
    lat: 37.5514,
    lng: 43.7822,
    rating: 4.8,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Dimdik yükselen devasa dağ duvarları arasından kıvrılarak akan coşkulu Zap Suyu ve fotoğraf molası seyir noktaları.",
      en: "Towering dramatic canyon walls framing the rushing turquoise Zap River—one of Anatolia's most breathtaking scenic drives.",
    },
    description: {
      tr: "Hakkari'ye ulaşan yol boyunca eşlik eden Zap Vadisi, yüzlerce metre yüksekliğindeki sarp kayalıkları, ilkbaharda coşan akıntısı ve rafting parkurlarıyla nefes kesen bir doğa koridorudur.",
      en: "Carved deep through sheer rock walls, the Zap River Gorge offers unforgettable canyon vistas, spring white-water currents, and dramatic light.",
    },
    insiderTip: {
      tr: "Vadi boyunca özellikle sabah güneşinde suyun turkuaz rengi en canlı halini alır.",
      en: "Morning sunlight illuminates the river's vibrant turquoise tones against the dark canyon walls.",
    },
    tags: { tr: ["Kanyon", "Nehir", "Manzara"], en: ["Canyon", "River", "Scenic Drive"] },
  },

  // KIRŞEHİR (+6)
  {
    id: "kirsehir-kalehoyuk-japon-bahcesi",
    cityId: "kirsehir",
    wikiQuery: "Kaman Kalehoyuk Archaeology Museum Japanese Garden",
    name: { tr: "Kalehöyük Arkeoloji Müzesi & Japon Bahçesi", en: "Kalehöyük Archaeology Museum & Japanese Garden" },
    category: "museums",
    neighborhood: "Çağırkan, Kaman",
    lat: 39.3631,
    lng: 33.7878,
    rating: 4.8,
    reviewCount: 6400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli / Japon Bahçesi ücretsiz", en: "MuseumPass / Japanese Garden free" },
    hours: "08:30 - 17:30",
    durationMinutes: 90,
    shortDesc: {
      tr: "Höyük formundaki ödüllü arkeoloji müzesi ve hemen yanında Japonya dışındaki en büyük geleneksel Japon Bahçesi!",
      en: "Award-winning mound-shaped archaeology museum paired with one of the largest authentic Japanese Gardens outside Japan.",
    },
    description: {
      tr: "Japon arkeoloji ekibinin 40 yıllık Kaman-Kalehöyük kazıları anısına kurulan müze ve Prens Mikasa Anı Bahçesi, koi balıklı göletleri, kırmızı Japon köprüleri ve sakura ağaçlarıyla Bozkır'ın ortasında rüya gibi bir duraktır.",
      en: "Celebrating decades of Turkish-Japanese excavations, this unique complex blends interactive Hittite archaeology with serene koi ponds, cherry blossoms, and red bridges.",
    },
    insiderTip: {
      tr: "Nisan ortasında kiraz çiçekleri (sakura) açtığında Japon Bahçesi kartpostal gibi olur; Kaman cevizi almayı unutma!",
      en: "Visit in mid-April for blooming cherry blossoms, and pick up famous Kaman walnuts on the way out.",
    },
    tags: { tr: ["Japon Bahçesi", "Müze", "Sakura"], en: ["Japanese Garden", "Museum", "Hitite"] },
    mustSee: true,
  },
  {
    id: "kirsehir-seyfe-golu",
    cityId: "kirsehir",
    wikiQuery: "Seyfe Lake Bird Sanctuary Kirsehir",
    name: { tr: "Seyfe Gölü Kuş Cenneti (Ramsar Alanı)", en: "Lake Seyfe Bird Sanctuary (Ramsar Wetland)" },
    category: "nature",
    neighborhood: "Seyfe, Mucur",
    lat: 39.1889,
    lng: 34.4267,
    rating: 4.6,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "187 kuş türüne ve binlerce flamingoya ev sahipliği yapan uluslararası öneme sahip Ramsar koruma alanı.",
      en: "Internationally protected Ramsar wetland hosting up to 187 bird species, including graceful flocks of pink flamingos.",
    },
    description: {
      tr: "Mucur ilçesindeki Seyfe Gölü, Türkiye'nin en önemli sulak alanlarından biri olup özellikle ilkbahar ve sonbahar göç dönemlerinde flamingo, pelikan ve angıt sürüleriyle doğa gözlemcilerini ağırlar.",
      en: "A vital stopover on the Anatolian migratory flyway, Lake Seyfe draws birdwatchers and photographers in spring and autumn.",
    },
    insiderTip: {
      tr: "Dürbün veya telefoto lensle sabah erken saatlerde gölün güney kıyısından gözlem yap.",
      en: "Bring binoculars and visit the southern shoreline early in the morning for the best wildlife sightings.",
    },
    tags: { tr: ["Kuş Cenneti", "Flamingo", "Doğa"], en: ["Birdwatching", "Flamingos", "Wetland"] },
  },
  {
    id: "kirsehir-mucur-yeralti-sehri",
    cityId: "kirsehir",
    wikiQuery: "Mucur Underground City Kirsehir",
    name: { tr: "Mucur Yeraltı Şehri", en: "Mucur Underground City" },
    category: "historical",
    neighborhood: "Mucur",
    lat: 39.0619,
    lng: 34.3842,
    rating: 4.6,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Yumuşak tüf kayaya 7–8 metre derine oyulmuş, 42 odalı, sürgü taş kapılı ve havalandırma bacalı erken Hristiyanlık yeraltı şehri.",
      en: "42-chamber subterranean city carved 8 meters underground with rolling millstone doors and ancient ventilation shafts.",
    },
    description: {
      tr: "MS 3–4. yüzyıllarda sığınak olarak oyulan Mucur Yeraltı Şehri, dar tünelleri, ibadet odaları, ahırları ve kalabalıktan uzak atmosferiyle Kapadokya yeraltı şehirlerinin sakin bir kardeşidir.",
      en: "Carved in the 3rd–4th centuries AD as a refuge, Mucur's tunnels, chapels, and stone doors offer a crowd-free underground adventure.",
    },
    insiderTip: {
      tr: "Tüneller yer yer alçak ve serin; rahat ayakkabı ve ince bir ceketle gezmek çok konforlu olur.",
      en: "The passages stay cool year-round—bring a light layer and watch your head in low corridors.",
    },
    tags: { tr: ["Yeraltı Şehri", "Tarih", "Kapadokya Hattı"], en: ["Underground City", "Ancient", "Tunnels"] },
    mustSee: true,
  },
  {
    id: "kirsehir-ucayak-kilisesi",
    cityId: "kirsehir",
    wikiQuery: "Ucayak Byzantine Church Kirsehir",
    name: { tr: "Üçayak Bizans Kilisesi (10. Yüzyıl)", en: "Üçayak Byzantine Church (10th Century)" },
    category: "historical",
    neighborhood: "Taburoğlu, Merkez",
    lat: 39.3264,
    lng: 34.0419,
    rating: 4.6,
    reviewCount: 950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 35,
    shortDesc: {
      tr: "Bozkırın ortasında tek başına yükselen, tamamen tuğladan yapılmış çift nefli ve çift kubbeli nadir 10. yüzyıl Bizans anıtı.",
      en: "Rare all-brick 10th-century twin-naved Byzantine church standing dramatically alone on the sweeping Central Anatolian steppe.",
    },
    description: {
      tr: "Anadolu'da benzeri az bulunan Üçayak Kilisesi, tamamen kırmızı tuğla örgüsü, gökyüzüne açılan kemerleri ve uçsuz bucaksız bozkır ortasındaki mistik duruşuyla mimarlık tarihçilerinin gözdesidir.",
      en: "Built entirely of red brick with twin apses, Üçayak's solitary silhouette against the golden steppe is an architectural photographer's dream.",
    },
    insiderTip: {
      tr: "Gün batımında kızıl tuğlalar bozkır ışığıyla parlar; Kalehöyük rotasına kolayca eklenebilir.",
      en: "Visit near sunset when the red brick glows warmly against the open steppe.",
    },
    tags: { tr: ["Bizans", "Kilise", "Fotoğraf"], en: ["Byzantine", "Ruins", "Architecture"] },
  },
  {
    id: "kirsehir-asik-pasa-turbesi",
    cityId: "kirsehir",
    wikiQuery: "Asik Pasa Tomb Kirsehir",
    name: { tr: "Aşık Paşa Türbesi (1333)", en: "Aşık Paşa Marble Mausoleum (1333)" },
    category: "historical",
    neighborhood: "Aşıkpaşa, Merkez",
    lat: 39.1517,
    lng: 34.1725,
    rating: 4.7,
    reviewCount: 1750,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 30,
    shortDesc: {
      tr: "Türkçenin büyük öncü şairi Aşık Paşa için 1333'te bembeyaz mermerden yapılmış, istiridye kabuğu portal süslemeli anıt türbe.",
      en: "1333 white-marble mausoleum with an extraordinary scalloped stone portal honoring pioneer Turkish poet Aşık Paşa.",
    },
    description: {
      tr: "12.000 beyitlik Garibname'nin yazarı Aşık Paşa'nın türbesi, bembeyaz mermer cephesi ve Anadolu'da benzeri olmayan asimetrik istiridye kabuğu taç kapısıyla Selçuklu–İlhanlı geçiş döneminin şaheseridir.",
      en: "Featuring a luminous white marble facade and an asymmetric shell-carved doorway unique in Anatolia, this 14th-century monument honors Turkish literature.",
    },
    insiderTip: {
      tr: "Cacabey Medresesi ve Ahi Evran Külliyesi ile yürüyüş mesafesinde harika bir kültür üçgeni oluşturur.",
      en: "Walk easily between Cacabey Madrasa, Ahi Evran Complex, and Aşık Paşa Mausoleum.",
    },
    tags: { tr: ["Mermer Anıt", "Edebiyat", "Tarih"], en: ["Mausoleum", "Architecture", "Heritage"] },
  },
  {
    id: "kirsehir-terme-kaplicalari",
    cityId: "kirsehir",
    wikiQuery: "Kirsehir Terme Thermal Springs",
    name: { tr: "Terme Kaplıcaları ve Kentpark", en: "Terme Thermal Springs & Kırşehir Kentpark" },
    category: "nature",
    neighborhood: "Kuşdilli, Merkez",
    lat: 39.1394,
    lng: 34.1603,
    rating: 4.6,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Kentpark ücretsiz / Termal ücretli", en: "Park free / Thermal spa paid" },
    hours: "08:00 - 23:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Romalılardan beri şifa dağıtan 54°C Terme termal suları ve hemen yanında bozkırın ortasındaki yemyeşil göletli Kentpark.",
      en: "54°C geothermal springs prized since Roman times alongside Kırşehir's lush lakeside Kentpark promenade.",
    },
    description: {
      tr: "Şehir merkezine 5 dakika mesafedeki Terme Kaplıcaları yüksek mineralli sıcak sularıyla ünlüdür; hemen yanındaki Kentpark ise yürüyüş yolları, çay bahçeleri ve Neşet Ertaş türkülerinin yankılandığı keyifli akşam ortamı sunar.",
      en: "Pair a soothing Roman-era geothermal soak with an evening stroll through Kentpark's green ponds and lively tea gardens.",
    },
    insiderTip: {
      tr: "Akşam yemeğinde Kırşehir'in meşhur çömlek paça veya etli mantısını deneyip Kentpark'ta yürüyüş yap.",
      en: "Sample Kırşehir's local clay-pot dishes nearby before an evening lakeside walk.",
    },
    tags: { tr: ["Termal", "Park", "Dinlenme"], en: ["Hot Springs", "Park", "Local Life"] },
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
