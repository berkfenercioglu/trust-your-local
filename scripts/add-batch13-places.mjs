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
  // MUŞ (+6)
  {
    id: "mus-lale-tarlalari",
    cityId: "mus",
    name: { tr: "Muş Ovası Kızıl Lale Tarlaları", en: "Muş Plain Wild Red Tulip Fields" },
    category: "nature",
    neighborhood: "Muş Ovası, Merkez",
    lat: 38.7912,
    lng: 41.5514,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat (Nisan sonu – Mayıs başı)",
    durationMinutes: 60,
    shortDesc: {
      tr: "Her bahar sadece 15 günlüğüne Muş Ovası'nı uçsuz bucaksız kızıl halıya çeviren endemik Muş laleleri.",
      en: "For two magical weeks each spring, millions of endemic crimson Muş tulips turn the vast highland plain into a scarlet carpet.",
    },
    description: {
      tr: "Nisan sonu ile Mayıs ortası arasında çiçek açan endemik Muş laleleri, karlı dağların eteğinde göz alabildiğine uzanan kızıl tarlalarıyla Türkiye'nin en fotojenik bahar şölenlerinden biridir.",
      en: "Blooming briefly between late April and mid-May against snow-dusted peaks, Muş's native wild tulips are one of Turkey's rarest spring spectacles.",
    },
    insiderTip: {
      tr: "En yoğun lale tarlaları Muş–Korkut ve Havaalanı yolu çevresindedir; sabah yumuşak ışığında git ve çiçekleri koparma.",
      en: "Head along the Muş–Korkut plain at sunrise for the densest scarlet fields.",
    },
    tags: { tr: ["Lale", "İlkbahar", "Fotoğraf"], en: ["Tulips", "Spring", "Photography"] },
    mustSee: true,
  },
  {
    id: "mus-hamurpet-golleri",
    cityId: "mus",
    name: { tr: "Hamurpet (Akdoğan) Krater Gölleri", en: "Hamurpet (Akdoğan) Volcanic Lakes" },
    category: "nature",
    neighborhood: "Varto",
    lat: 39.1467,
    lng: 41.7372,
    rating: 4.8,
    reviewCount: 1650,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "2.149 metre rakımda yan yana uzanan Büyük ve Küçük Hamurpet krater gölleri; berrak mavi sular, sazlıklar ve yayla huzuru.",
      en: "Twin volcanic crater lakes at 2,149m—crystal-clear alpine waters ringed by peaceful highland pastures and nesting waterbirds.",
    },
    description: {
      tr: "Varto ilçesindeki Akdoğan Dağları'nda yer alan Büyük ve Küçük Hamurpet Gölleri, volkanik lav setlerinin oluşturduğu masmavi suları ve yazın serin yayla havasıyla doğa tutkunlarını büyüler.",
      en: "Cradled high in the Akdoğan Mountains, these twin lava-dam lakes offer glassy reflections, migratory birds, and cool summer breezes.",
    },
    insiderTip: {
      tr: "Haziran–Eylül arası ulaşım en rahattır; göl kenarında piknik için yanına termos ve atıştırmalık al.",
      en: "Best accessed June through September; bring a picnic to enjoy by the quiet alpine shoreline.",
    },
    tags: { tr: ["Krater Gölü", "Yayla", "Doğa"], en: ["Crater Lake", "Highlands", "Nature"] },
    mustSee: true,
  },
  {
    id: "mus-kayalidere-antik-kenti",
    cityId: "mus",
    name: { tr: "Kayalıdere Antik Kenti (Urartu Kalesi)", en: "Kayalıdere Urartian Citadel" },
    category: "historical",
    neighborhood: "Kayalıdere, Varto",
    lat: 39.0483,
    lng: 41.5225,
    rating: 4.6,
    reviewCount: 950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "MÖ 8. yüzyılda Urartu Kralı II. Sarduri dönemine tarihlenen, Murat Nehri'ne hakim antik kale, tapınak ve kaya mezarları.",
      en: "8th-century BC Urartian fortress, temple ruins, and rock-cut royal tombs commanding views over the Murat River.",
    },
    description: {
      tr: "Muş'un en önemli arkeolojik alanı Kayalıdere, devasa Urartu sur taşları, şarap mahzenleri ve kayalara oyulmuş çok odalı anıt mezarlarıyla 2.800 yıllık bir krallığın izlerini taşır.",
      en: "Featuring cyclopean Urartian stonework, ancient wine cellars, and cliff-carved burial chambers, Kayalıdere is Muş's premier ancient site.",
    },
    insiderTip: {
      tr: "Tarihi Murat Köprüsü ile aynı gün Varto güzergahında kolayca gezilebilir.",
      en: "Easily paired with the Historic Murat Bridge on a scenic drive toward Varto.",
    },
    tags: { tr: ["Urartu", "Antik Kent", "Arkeoloji"], en: ["Urartian", "Ancient Ruins", "Archaeology"] },
  },
  {
    id: "mus-ulu-camii-yildizli-han",
    cityId: "mus",
    name: { tr: "Muş Ulu Camii ve Tarihi Yıldızlı Han (1307)", en: "Muş Grand Mosque & Historic Yıldızlı Han (1307)" },
    category: "historical",
    neighborhood: "Kale, Merkez",
    lat: 38.7336,
    lng: 41.4886,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 21:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Eski Muş'un kalbindeki 10. yüzyıl Ulu Camii ve 1307 yapımı Selçuklu kervansarayı Yıldızlı Han.",
      en: "Historic heart of Old Muş pairing the 10th-century Grand Mosque with the vaulted 1307 Seljuk Yıldızlı Han caravanserai.",
    },
    description: {
      tr: "Kale Mahallesi'nde yükselen Muş Ulu Camii ve hemen yakınındaki iki katlı kesme taş Yıldızlı Han, İpek Yolu kervanlarının yüzyıllardır soluklandığı tarihi dokuyu günümüze taşır.",
      en: "Explore vaulted medieval stone arcades and centuries-old Silk Road hospitality in Muş's atmospheric old quarter.",
    },
    insiderTip: {
      tr: "Tarihi Yıldızlı Han avlusunda çay molası verip yakınlardaki esnaf lokantasında Muş köftesi (heftdirek) tat.",
      en: "Pause for tea in the stone han courtyard and try traditional Muş stuffed meatballs nearby.",
    },
    tags: { tr: ["Selçuklu", "Han", "Tarih"], en: ["Seljuk", "Caravanserai", "Heritage"] },
  },
  {
    id: "mus-arak-manastiri",
    cityId: "mus",
    name: { tr: "Arak Manastırı ve Çanlı Kilise", en: "Arak Monastery & Çanlı Church" },
    category: "historical",
    neighborhood: "Kepenek, Merkez",
    lat: 38.6872,
    lng: 41.4314,
    rating: 4.6,
    reviewCount: 1100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Dağ yamacında Muş Ovası'na bakan orta çağ taş manastır kalıntıları ve eşsiz vadi panoraması.",
      en: "Atmospheric medieval stone monastery ruins perched high on a mountainside overlooking the entire Muş Plain.",
    },
    description: {
      tr: "Muş'un güney dağ eteklerinde yer alan tarihi taş manastır kalıntıları, kesme bazalt ve tüf taş işçiliğiyle bölgenin çok katmanlı orta çağ tarihini gözler önüne serer.",
      en: "Built from warm carved tuff and dark basalt high above the plain, these historic mountain ruins reward adventurous travelers with sweeping views.",
    },
    insiderTip: {
      tr: "Arazi yolu nedeniyle kuru havalarda gitmek ve gün batımı ışığını yakalamak en iyisidir.",
      en: "Best visited in dry weather with clear late-afternoon visibility over the valley.",
    },
    tags: { tr: ["Manastır", "Orta Çağ", "Manzara"], en: ["Monastery", "Medieval", "Panorama"] },
  },
  {
    id: "mus-alaeddin-bey-camii",
    cityId: "mus",
    name: { tr: "Alaeddin Bey Camii ve Tarihi Muş Evleri", en: "Alaeddin Bey Mosque & Historic Muş Houses" },
    category: "culture",
    neighborhood: "Kale, Merkez",
    lat: 38.7322,
    lng: 41.4897,
    rating: 4.7,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1740'larda renkli kesme taşlarla inşa edilen zarif Osmanlı camisi, cumbalı tarihi Muş sokakları ve eski hamam.",
      en: "18th-century polychrome cut-stone Ottoman mosque framed by traditional bay-windowed lanes in Old Muş.",
    },
    description: {
      tr: "İki renkli taş süslemeleri ve zarif minaresiyle dikkat çeken Alaeddin Bey Camii, çevresindeki tarihi taş hamam ve eski Muş konaklarıyla keyifli bir yürüyüş rotası oluşturur.",
      en: "Admire striped volcanic stonework and stroll past historic bathhouses and traditional courtyards in Muş's oldest neighborhood.",
    },
    insiderTip: {
      tr: "Ulu Cami, Yıldızlı Han ve Alaeddin Bey Camii'ni 1 saatlik yürüyüşle bir arada gezebilirsin.",
      en: "All three Old Muş landmarks lie within an easy 1-hour walking loop.",
    },
    tags: { tr: ["Osmanlı", "Eski Şehir", "Mimari"], en: ["Ottoman", "Old Town", "Architecture"] },
  },

  // SİİRT (+6)
  {
    id: "siirt-veysel-karani-turbesi",
    cityId: "siirt",
    name: { tr: "Veysel Karani Türbesi (Baykan)", en: "Veysel Karani Shrine (Baykan)" },
    category: "historical",
    neighborhood: "Ziyaret, Baykan",
    lat: 38.1517,
    lng: 41.7664,
    rating: 4.8,
    reviewCount: 14500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Anadolu'nun en önemli inanç turizmi merkezlerinden biri; her yıl yüz binlerce ziyaretçiyi ağırlayan huzurlu külliye.",
      en: "One of Anatolia's most revered spiritual sanctuaries, welcoming hundreds of thousands of visitors every year.",
    },
    description: {
      tr: "Baykan ilçesindeki Ziyaret beldesinde yer alan Veysel Karani Türbesi ve Camii, zarif mimarisi, ferah avlusu ve çevresindeki yöresel Siirt fıstığı ve bıttım sabunu çarşısıyla bölgenin kalbidir.",
      en: "Set in a peaceful valley along the road to Siirt, this monumental shrine complex is surrounded by vibrant markets selling Siirt pistachios and local soaps.",
    },
    insiderTip: {
      tr: "Avlu çevresindeki dükkanlardan taze kavrulmuş Siirt fıstığı, Pervari balı ve hakiki bıttım sabunu alabilirsin.",
      en: "Browse the surrounding bazaar stalls for freshly roasted Siirt pistachios and handmade bıttım soap.",
    },
    tags: { tr: ["İnanç Turizmi", "Türbe", "Çarşı"], en: ["Spiritual", "Shrine", "Bazaar"] },
    mustSee: true,
  },
  {
    id: "siirt-ulu-camii",
    cityId: "siirt",
    name: { tr: "Siirt Ulu Camii (1129 Çinili Minare)", en: "Siirt Grand Mosque (1129 Seljuk Minaret)" },
    category: "historical",
    neighborhood: "Cumhuriyet, Merkez",
    lat: 37.9269,
    lng: 41.9467,
    rating: 4.8,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "05:00 - 22:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1129'da Büyük Selçuklu Sultanı Mugisüddin Mahmud tarafından yaptırılan, turkuaz çinili eğik minareli şaheser.",
      en: "1129 Great Seljuk masterpiece celebrated for its subtly leaning turquoise-tiled brick minaret and historic stonework.",
    },
    description: {
      tr: "Anadolu'nun en eski Selçuklu camilerinden Siirt Ulu Camii, 900 yıllık turkuaz çini süslemeli silindirik minaresi ve kündekari ahşap işçiliği geleneğiyle Siirt merkezinin en değerli anıtıdır.",
      en: "Standing for nearly 900 years, Siirt Grand Mosque boasts a richly glazed Seljuk minaret and tranquil arched prayer halls.",
    },
    insiderTip: {
      tr: "Cami çıkışında tarihi çarşıda gerçek Siirt büryan kebabı ve perde pilavı yiyebileceğin köklü lokantalar hemen yanı başındadır.",
      en: "Step right outside into the old bazaar for authentic slow-roasted Siirt büryan kebab and perde pilavı.",
    },
    tags: { tr: ["Selçuklu", "Çinili Minare", "Tarih"], en: ["Seljuk", "Mosque", "Architecture"] },
    mustSee: true,
  },
  {
    id: "siirt-ismail-fakirullah-isik-hadisesi",
    cityId: "siirt",
    name: { tr: "İsmail Fakirullah Türbesi & Işık Hadisesi (UNESCO Geçici)", en: "İsmail Fakirullah Shrine & Solar Equinox System (UNESCO Tentative)" },
    category: "historical",
    neighborhood: "Tillo (Aydınlar)",
    lat: 37.9497,
    lng: 42.0119,
    rating: 4.9,
    reviewCount: 3600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "1734'te İbrahim Hakkı'nın kurduğu astronomik ışık düzeneği: her 21 Mart ve 23 Eylül'de ilk güneş ışığı tam hocasının başucuna düşer!",
      en: "Ingenious 1734 astronomical alignment on UNESCO's Tentative List—every spring and autumn equinox, dawn's first ray illuminates the tomb.",
    },
    description: {
      tr: "UNESCO Dünya Mirası Geçici Listesi'ndeki İsmail Fakirullah Türbesi, 3 km uzağa yapılan taş duvardaki pencereden geçen ekinoks güneş ışığını kule aynasıyla türbeye yansıtan 290 yıllık bir bilim ve vefa harikasıdır.",
      en: "Designed by astronomer-polymath İbrahim Hakkı in 1734, a distant hilltop stone wall and prism tower channel the equinox sunrise straight onto his mentor's shrine.",
    },
    insiderTip: {
      tr: "Ekinoks günleri (21 Mart / 23 Eylül) şafak vakti olağanüstü kalabalık olur; diğer günlerde ise düzenek müzede detaylı anlatılır.",
      en: "If visiting outside the March/September equinoxes, check out the astronomical model and story inside the complex.",
    },
    tags: { tr: ["UNESCO", "Astronomi", "Tillo"], en: ["UNESCO", "Astronomy", "Heritage"] },
    mustSee: true,
  },
  {
    id: "siirt-billoris-kaplicasi",
    cityId: "siirt",
    name: { tr: "Billoris (Sağlarca) Mağara Kaplıcası", en: "Billoris (Sağlarca) Natural Cave Hot Springs" },
    category: "nature",
    neighborhood: "Sağlarca, Merkez",
    lat: 37.8617,
    lng: 41.8944,
    rating: 4.5,
    reviewCount: 2700,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti", en: "Entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Botan Çayı'nın hemen kıyısında, doğal bir kaya mağarasının içinden kaynayan 36°C kükürtlü şifalı termal su.",
      en: "Unique 36°C sulfur-rich geothermal springs bubbling inside a natural riverside rock cavern right beside the Botan River.",
    },
    description: {
      tr: "Siirt–Eruh yolu üzerindeki Botan Vadisi'nde yer alan Sağlarca (Billoris) Kaplıcası, doğal kaya mağarası içindeki havuzları ve nehir manzarasıyla hem şifa hem doğa keyfi sunar.",
      en: "Tucked into the dramatic Botan River gorge, Billoris offers soothing mineral baths inside a naturally carved stone cave.",
    },
    insiderTip: {
      tr: "Botan Vadisi Rasıl Hacar gezisinden sonra termal dinlenme molası için mükemmeldir.",
      en: "A refreshing thermal stop right after exploring the nearby Botan Canyon viewpoints.",
    },
    tags: { tr: ["Mağara Kaplıca", "Termal", "Botan Vadisi"], en: ["Cave Spa", "Hot Springs", "Botan Valley"] },
  },
  {
    id: "siirt-tillo-gokbilim-muzesi",
    cityId: "siirt",
    name: { tr: "Tillo İbrahim Hakkı Gökbilim Müzesi", en: "Tillo İbrahim Hakkı Astronomy & Science Museum" },
    category: "museums",
    neighborhood: "Tillo",
    lat: 37.9492,
    lng: 42.0128,
    rating: 4.8,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "18. yüzyılın büyük bilgini Erzurumlu İbrahim Hakkı'nın el yapımı astronomi aletleri, güneş saatleri ve Marifetname el yazmaları.",
      en: "Fascinating museum showcasing 18th-century polymath İbrahim Hakkı's handmade astrolabes, sundials, and cosmological manuscripts.",
    },
    description: {
      tr: "İsmail Fakirullah Türbesi'nin hemen yanındaki müzede, İbrahim Hakkı'nın kendi elleriyle yaptığı gökyüzü küreleri, optik düzenekler ve ünlü eseri Marifetname'nin nadide nüshaları sergilenir.",
      en: "Located right beside the Tillo shrine, this intimate science museum displays antique celestial globes, optics, and astronomy tools.",
    },
    insiderTip: {
      tr: "Tillo'daki tarihi taş sokaklarda yürüyüp Kal'atül Üstad tepesinden Botan Vadisi'ne bakmayı unutma.",
      en: "Combine with a short walk to Kal'atül Üstad cliff overlooking the deep Botan gorge.",
    },
    tags: { tr: ["Müze", "Bilim Tarihi", "Tillo"], en: ["Museum", "Science History", "Tillo"] },
  },
  {
    id: "siirt-botan-vadisi-milli-parki",
    cityId: "siirt",
    name: { tr: "Botan Vadisi Milli Parkı & Seyir Noktaları", en: "Botan Valley National Park & Canyon Overlooks" },
    category: "nature",
    neighborhood: "Botan Vadisi, Merkez",
    lat: 37.9083,
    lng: 42.0086,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "29 km uzunluğunda kıvrılarak akan Botan Çayı, dik kanyon duvarları, yamaç paraşütü pisti ve antik kaya mağaraları.",
      en: "Sweeping 29-kilometer turquoise river canyon ringed by sheer limestone cliffs, ancient rock caves, and paragliding takeoffs.",
    },
    description: {
      tr: "2019'da Milli Park ilan edilen Botan Vadisi, derin kanyon kıvrımları, kaya oyma yerleşimleri ve gün batımında kızıla boyanan yamaçlarıyla Güneydoğu'nun en etkileyici doğa harikalarından biridir.",
      en: "Declared a National Park in 2019, the dramatic meandering gorge of the Botan River offers epic canyon photography and outdoor trails.",
    },
    insiderTip: {
      tr: "Rasıl Hacar cam terasından sonra vadi tabanına inen patikada nehir kıyısında çay molası ver.",
      en: "After the cliffside glass terrace, descend into the canyon floor for tea beside the river.",
    },
    tags: { tr: ["Milli Park", "Kanyon", "Doğa"], en: ["National Park", "Canyon", "Nature"] },
  },

  // TUNCELİ (+6)
  {
    id: "tunceli-muzesi",
    cityId: "tunceli",
    name: { tr: "Tunceli Müzesi (1937 Tarihi Kışla)", en: "Tunceli Museum (1937 Historic Barracks)" },
    category: "museums",
    neighborhood: "Moğultay, Merkez",
    lat: 39.1067,
    lng: 39.5469,
    rating: 4.8,
    reviewCount: 3200,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 75,
    shortDesc: {
      tr: "1937 yapımı görkemli taş kışla binasında Urartu'dan Alevi-Bektaşi inanç kültürüne uzanan ödüllü çağdaş müze.",
      en: "Award-winning modern museum inside a grand 1937 stone courtyard building tracing 6,000 years of Anatolian and Alevi heritage.",
    },
    description: {
      tr: "Türkiye'nin en etkileyici yeni nesil müzelerinden Tunceli Müzesi; Paleolitik, Urartu, Roma eserleri, Koçbaşı mezar taşları ve geniş iç avlusundaki kültürel etkinlikleriyle şehrin kalbidir.",
      en: "Spanning Paleolithic artifacts, Urartian metalwork, ram-shaped tombstones, and a serene Alevi cultural gallery inside a restored historic courtyard.",
    },
    insiderTip: {
      tr: "İç avludaki taş kemerler altında dinlenip tüm salonları rahatça gezmek için en az 1 saat ayır.",
      en: "Allow at least an hour to explore both the archaeology galleries and the ethnographic courtyard.",
    },
    tags: { tr: ["Müze", "Tarih", "Kültür"], en: ["Museum", "History", "Culture"] },
    mustSee: true,
  },
  {
    id: "tunceli-dereova-selalesi",
    cityId: "tunceli",
    name: { tr: "Dereova Şelalesi (Gelin Pınarı)", en: "Dereova Waterfall (Bride's Spring)" },
    category: "nature",
    neighborhood: "Dereova, Nazımiye",
    lat: 39.1764,
    lng: 39.7719,
    rating: 4.8,
    reviewCount: 2600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "20 metre yükseklikten üç ayrı koldan dökülen, kışın dev buz sarkıtlarına dönüşen masalsı Munzur şelalesi.",
      en: "Three-tiered 20-meter waterfall plunging into a misty gorge—turning into a towering wall of frozen icicles in winter.",
    },
    description: {
      tr: "Nazımiye ilçesindeki Dereova (Gelin Pınarı) Şelalesi, yazın buz gibi serinliği ve yemyeşil kayalıkları, kışın ise metrelerce uzanan kristal buz sarkıtlarıyla dört mevsim büyüleyicidir.",
      en: "Lush and cool in summer, and transformed into a crystalline ice palace in winter, Dereova is Tunceli's favorite waterfall escape.",
    },
    insiderTip: {
      tr: "Şelale tabanına inen taş merdivenlerden aşağı inip sisin içinden yukarı doğru fotoğraf çek!",
      en: "Walk down the stone steps to the misty gorge floor for the best upward photo angle.",
    },
    tags: { tr: ["Şelale", "Doğa", "Fotoğraf"], en: ["Waterfall", "Nature", "Scenic"] },
    mustSee: true,
  },
  {
    id: "tunceli-cemisgezek-in-delikleri",
    cityId: "tunceli",
    name: { tr: "Çemişgezek İn Delikleri (Derviş Hücreleri)", en: "Çemişgezek Cliff Chambers (İn Delikleri)" },
    category: "historical",
    neighborhood: "Çemişgezek",
    lat: 39.0608,
    lng: 38.9125,
    rating: 4.7,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Tahar Çayı üzerindeki dik kayalığa 3 kat halinde oyulmuş 20'den fazla gizemli antik kaya odası ve geçit.",
      en: "Over 20 mysterious multi-story ancient rock chambers carved high into a sheer limestone cliff above the Tahar Gorge.",
    },
    description: {
      tr: "Urartular dönemine uzandığı düşünülen Çemişgezek İn Delikleri, birbirine taş merdivenlerle bağlanan üç katlı kaya odaları, sarnıçları ve pencereleriyle Anadolu'nun en etkileyici kaya mimarilerinden biridir.",
      en: "Linked by rock-cut staircases across three dramatic cliff tiers, these ancient chambers overlook the emerald waters of Tahar Creek.",
    },
    insiderTip: {
      tr: "Hemen altındaki 1807 yapımı tarihi Tahar Köprüsü ile aynı yürüyüşte birleştir.",
      en: "Pair with the picturesque 1807 arched Tahar Stone Bridge right below the canyon.",
    },
    tags: { tr: ["Kaya Odaları", "Urartu", "Çemişgezek"], en: ["Cliff Chambers", "Ancient", "Canyon"] },
    mustSee: true,
  },
  {
    id: "tunceli-tahar-koprusu",
    cityId: "tunceli",
    name: { tr: "Tarihi Tahar Köprüsü (1807)", en: "Historic Tahar Stone Bridge (1807)" },
    category: "historical",
    neighborhood: "Çemişgezek",
    lat: 39.0542,
    lng: 38.9144,
    rating: 4.7,
    reviewCount: 1400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 30,
    shortDesc: {
      tr: "1807 yılında Yusuf Ziya Paşa tarafından yaptırılan, Tağar Çayı'nın berrak sularına yansıyan tek sivri kemerli zarif taş köprü.",
      en: "Graceful 1807 single-arch Ottoman stone bridge reflected in the crystal-clear green waters of Tağar Stream.",
    },
    description: {
      tr: "Çemişgezek'in simgesi Tahar Köprüsü, kesme sarı taş işçiliği, 22 metre yüksekliğindeki sivri kemeri ve yemyeşil dere kenarı manzarasıyla fotoğrafçılar için kartpostallık bir duraktır.",
      en: "Built in 1807 with honey-colored cut stone, this soaring pointed-arch bridge frames Çemişgezek's lush canyon entrance.",
    },
    insiderTip: {
      tr: "Çemişgezek'te meşhur dut pekmezi ve cevizli ulukale dutunu mutlaka dene.",
      en: "Try local Ulukale mulberries and mulberry molasses in Çemişgezek town center.",
    },
    tags: { tr: ["Taş Köprü", "Osmanlı", "Fotoğraf"], en: ["Stone Bridge", "Ottoman", "Scenic"] },
  },
  {
    id: "tunceli-ovacik-kayak-munzur",
    cityId: "tunceli",
    name: { tr: "Ovacık & Munzur Dağları Yaylaları", en: "Ovacık & Munzur Alpine Highlands" },
    category: "nature",
    neighborhood: "Ovacık",
    lat: 39.3586,
    lng: 39.2111,
    rating: 4.9,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz (Kayak pisti ücretli)", en: "Free (Ski lift paid)" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "3.300 metrelik karlı Munzur zirveleriyle çevrili yemyeşil Ovacık ovası, kışın kayak merkezi, yazın endemik sarımsak ve doğa rotası.",
      en: "Alpine valley encircled by 3,300m Munzur peaks—offering winter skiing, pristine mountain rivers, and pure highland culture.",
    },
    description: {
      tr: "Munzur Gözeleri'ne ev sahipliği yapan Ovacık, berrak akarsuları, 3.000 metreyi aşan sarp dağ silueti, organik tarım ürünleri ve samimi yerel kültürüyle Doğu'nun İsviçre'si olarak anılır.",
      en: "Often called the Switzerland of Eastern Anatolia, Ovacık charms visitors with towering alpine walls, snow-fed streams, and organic highland produce.",
    },
    insiderTip: {
      tr: "Ovacık kooperatifinden organik nohut, fasulye ve Munzur dağ balı alabilirsin.",
      en: "Stop by the local Ovacık cooperative for organic Munzur highland honey and mountain tea.",
    },
    tags: { tr: ["Munzur", "Yayla", "Kayak"], en: ["Alpine", "Mountains", "Nature"] },
  },
  {
    id: "tunceli-bagin-kalesi-kaplicasi",
    cityId: "tunceli",
    name: { tr: "Bağın Kalesi (Urartu) ve Termal Kaplıcası", en: "Bağın Urartian Fortress & Thermal Springs" },
    category: "historical",
    neighborhood: "Dedebağ, Mazgirt",
    lat: 39.0069,
    lng: 39.7747,
    rating: 4.6,
    reviewCount: 1150,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "Peri Suyu kanyonuna bakan 2.800 yıllık Urartu kalesi, çivi yazılı kral kitabesi ve hemen eteğindeki şifalı termal kaynak.",
      en: "2,800-year-old Urartian cliff citadel overlooking the Peri River canyon paired with natural geothermal springs at its base.",
    },
    description: {
      tr: "Mazgirt ilçesindeki Bağın Kalesi, Urartu Kralı Menua dönemine ait kaya kitabesi, sarp kanyon manzarası ve nehir kıyısındaki sıcak su kaplıcasıyla tarih ve doğayı tek noktada birleştirir.",
      en: "Carved atop a dramatic river bluff with Urartian royal inscriptions, Bağın combines ancient archaeology with steaming valley hot springs.",
    },
    insiderTip: {
      tr: "Dereova Şelalesi ile Mazgirt–Nazımiye hattında keyifli bir günlük doğa rotası oluşturur.",
      en: "Combine with Dereova Waterfall on a scenic loop through eastern Tunceli.",
    },
    tags: { tr: ["Urartu", "Kale", "Kaplıca"], en: ["Urartian", "Castle", "Hot Springs"] },
  },

  // YOZGAT (+6)
  {
    id: "yozgat-kazankaya-kanyonu",
    cityId: "yozgat",
    name: { tr: "Kazankaya Kanyonu ve Kybele Kabartması", en: "Kazankaya Canyon & Ancient Cybele Relief" },
    category: "nature",
    neighborhood: "Kazankaya, Aydıncık",
    lat: 40.2194,
    lng: 35.3311,
    rating: 4.8,
    reviewCount: 3400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Çekerek Irmağı'nın oyduğu 10 km'lik sarp kanyon, ahşap yürüyüş köprüleri ve kaya duvarındaki antik Ana Tanrıça Kybele kabartması.",
      en: "10-kilometer dramatic river gorge with wooden footbridges, cliff trails, and an ancient rock-cut relief of Mother Goddess Cybele.",
    },
    description: {
      tr: "Aydıncık ilçesindeki Kazankaya Kanyonu, yüzlerce metre yükselen kireçtaşı duvarları, berrak Çekerek Çayı, trekking parkuru ve Hitit–Frig izleri taşıyan Kybele kaya kabartmasıyla İç Anadolu'nun saklı cennetidir.",
      en: "Carved by the Çekerek River through soaring limestone cliffs, Kazankaya offers thrilling gorge walks and ancient Anatolian rock art.",
    },
    insiderTip: {
      tr: "Kanyon içindeki su geçişleri ve kayalıklar için su geçirmez trekking ayakkabısı giy.",
      en: "Wear sturdy grippy hiking shoes for the riverside canyon trail.",
    },
    tags: { tr: ["Kanyon", "Trekking", "Kybele"], en: ["Canyon", "Hiking", "Ancient Relief"] },
    mustSee: true,
  },
  {
    id: "yozgat-saat-kulesi-konaklar",
    cityId: "yozgat",
    name: { tr: "Yozgat Saat Kulesi (1908) & Hayri İnal Konağı", en: "Yozgat Clock Tower (1908) & Hayri İnal Mansion" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.8206,
    lng: 34.8086,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 21:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "1908 yapımı kesme taş Saat Kulesi ve hemen yakınında Yozgat'ın meşhur testi kebabını tadabileceğin 1800'ler Osmanlı konağı.",
      en: "Iconic 1908 cut-stone Clock Tower anchoring downtown Yozgat alongside the restored 19th-century Hayri İnal Ottoman Mansion.",
    },
    description: {
      tr: "Şehrin tam kalbinde 7 katlı yükselen Yozgat Saat Kulesi, her saat başı yankılanan 250 kg'lık çanı ve birkaç dakikalık yürüyüş mesafesindeki Hayri İnal Konağı ile kentin tarihi ruhunu yaşatır.",
      en: "Rising seven stories above the main square with a resonant 1908 bell, the tower pairs seamlessly with Yozgat's historic timber mansions.",
    },
    insiderTip: {
      tr: "Hayri İnal Konağı'nda veya merkezdeki tarihi lokantalarda kırılan çömlekte pişen Yozgat Testi Kebabı mutlaka denenmeli!",
      en: "Don't leave downtown without cracking open a sizzling clay-pot Yozgat Testi Kebab.",
    },
    tags: { tr: ["Saat Kulesi", "Osmanlı Konağı", "Merkez"], en: ["Clock Tower", "Mansion", "Landmark"] },
    mustSee: true,
  },
  {
    id: "yozgat-kerkenes-harabeleri",
    cityId: "yozgat",
    name: { tr: "Kerkenes Antik Kenti (Pteria — Demir Çağı)", en: "Kerkenes Ancient City (Pteria Iron Age Capital)" },
    category: "historical",
    neighborhood: "Şahmuratlı, Sorgun",
    lat: 39.7547,
    lng: 35.0692,
    rating: 4.7,
    reviewCount: 1200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 75,
    shortDesc: {
      tr: "7 kilometrelik dev taş surlarıyla Anadolu'nun bilinen en büyük Demir Çağı şehri (MÖ 600); Medler ve Friglerin kayıp başkenti.",
      en: "Anatolia's largest known Iron Age city (600 BC), enclosed by 7 kilometers of monumental stone ramparts atop Mount Kerkenes.",
    },
    description: {
      tr: "Sorgun yakınlarındaki Kerkenes Dağı zirvesine kurulan antik Pteria kenti, 2,5 kilometrekarelik devasa alanı, Kapadokya Kapısı ve Pers Kralı Kiros'un savaşına sahne olan tarihiyle arkeoloji tutkunlarını büyüler.",
      en: "Identified with ancient Pteria from Herodotus' Histories, Kerkenes spans 2.5 sq km of Iron Age gates, palaces, and panoramic steppe views.",
    },
    insiderTip: {
      tr: "Tepe oldukça rüzgarlıdır; gün batımında 7 km'lik sur hattından tüm Bozok Platosu'nu izle.",
      en: "Bring a light jacket—the hilltop breeze is brisk, and sunset panoramas across the Bozok Plateau are unforgettable.",
    },
    tags: { tr: ["Antik Kent", "Demir Çağı", "Arkeoloji"], en: ["Ancient City", "Iron Age", "Archaeology"] },
  },
  {
    id: "yozgat-muzesi-nizamoglu-konagi",
    cityId: "yozgat",
    name: { tr: "Yozgat Müzesi (1871 Nizamoğlu Konağı)", en: "Yozgat Museum (1871 Nizamoğlu Mansion)" },
    category: "museums",
    neighborhood: "İstanbulluoğlu, Merkez",
    lat: 39.8189,
    lng: 34.8114,
    rating: 4.7,
    reviewCount: 1850,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz / MüzeKart", en: "Free / MuseumPass" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 50,
    shortDesc: {
      tr: "1871 yapımı kalem işi duvar resimli tarihi konakta Hitit, Roma, Kerkenes buluntuları ve etnografya koleksiyonu.",
      en: "1871 hand-painted Ottoman mansion housing Hittite, Roman, and Kerkenes archaeological treasures plus ethnographic rooms.",
    },
    description: {
      tr: "Zarif ahşap işçiliği ve tavan freskleriyle başlı başına bir sanat eseri olan Nizamoğlu Konağı, Yozgat'ın binlerce yıllık arkeolojik ve kültürel mirasını iki katlı ferah salonlarda sergiler.",
      en: "Admire original 19th-century painted ceilings alongside rich artifacts excavated from Kerkenes and surrounding Anatolian mounds.",
    },
    insiderTip: {
      tr: "Çapanoğlu Camii ve Saat Kulesi'ne yürüyerek sadece 5 dakika mesafededir.",
      en: "Just a 5-minute walk from the Grand Çapanoğlu Mosque and Clock Tower.",
    },
    tags: { tr: ["Müze", "Tarihi Konak", "Arkeoloji"], en: ["Museum", "Historic Mansion", "Archaeology"] },
  },
  {
    id: "yozgat-akdagmadeni-ormanlari",
    cityId: "yozgat",
    name: { tr: "Akdağmadeni Ormanları & Kadıpınarı Tabiat Parkı", en: "Akdağmadeni Pine Forests & Kadıpınarı Nature Park" },
    category: "nature",
    neighborhood: "Akdağmadeni",
    lat: 39.6603,
    lng: 35.8856,
    rating: 4.7,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "İç Anadolu bozkırının ortasında beklenmedik dev sarıçam ormanları, serin pınarlar ve coğrafi işaretli Akdağmadeni salebi.",
      en: "Unexpected sea of fragrant Scots pine forests rising in Central Anatolia—famous for crisp forest trails and wild orchid salep.",
    },
    description: {
      tr: "İç Anadolu'nun en büyük doğal blok ormanı olan Akdağmadeni, yaz sıcağında serin yürüyüş parkurları, Kadıpınarı Tabiat Parkı ve ünlü hakiki orkide salebiyle huzurlu bir orman durağıdır.",
      en: "Central Anatolia's largest continuous pine forest offers cool woodland trails, picnic springs, and Turkey's finest wild-orchid winter salep.",
    },
    insiderTip: {
      tr: "Akdağmadeni merkezde mutlaka hakiki coğrafi işaretli Akdağmadeni salebi iç!",
      en: "Warm up with a cup of authentic Geographical-Indication Akdağmadeni salep in town.",
    },
    tags: { tr: ["Orman", "Tabiat Parkı", "Salep"], en: ["Pine Forest", "Nature Park", "Salep"] },
  },
  {
    id: "yozgat-ceska-yeralti-sehri",
    cityId: "yozgat",
    name: { tr: "Çeşka Yeraltı Şehri ve Kaya Mezarları", en: "Çeşka Underground City & Cliff Tombs" },
    category: "historical",
    neighborhood: "Merkez",
    lat: 39.8453,
    lng: 34.8197,
    rating: 4.5,
    reviewCount: 1100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Yozgat merkeze 3 km uzaklıkta, yüksek kayalığın içine 3 kat halinde oyulmuş Bizans dönemi yeraltı yerleşimi.",
      en: "Three-tiered Byzantine subterranean refuge carved into a dramatic hilltop crag just 3 km north of Yozgat center.",
    },
    description: {
      tr: "Şehre hakim yüksek bir tepede yer alan Çeşka Yeraltı Şehri, galerileri, havalandırma delikleri ve etrafındaki kaya mezarlarıyla Kapadokya yeraltı mimarisinin kuzey uzantısını yansıtır.",
      en: "Carved into solid rock with multi-level chambers and lookout points over the city, Çeşka echoes Cappadocia's underground heritage.",
    },
    insiderTip: {
      tr: "İçeri girerken telefon fenerini hazır bulundur ve kayalık zeminde dikkatli yürü.",
      en: "Keep your phone flashlight handy and wear closed-toe walking shoes.",
    },
    tags: { tr: ["Yeraltı Şehri", "Bizans", "Tarih"], en: ["Underground City", "Byzantine", "Ruins"] },
  },

  // BAYBURT (+6)
  {
    id: "bayburt-kenan-yavuz-muzesi",
    cityId: "bayburt",
    name: { tr: "Kenan Yavuz Etnografya Müzesi (Avrupa Ödüllü)", en: "Kenan Yavuz Ethnography Museum (European Award Winner)" },
    category: "museums",
    neighborhood: "Beşpınar, Demirözü",
    lat: 40.1408,
    lng: 39.9614,
    rating: 4.9,
    reviewCount: 3600,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti", en: "Entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "2021 Avrupa Yılın Müzesi 'Siletto' ödüllü yaşayan köy müzesi; taş evler, tandır ekmeği, su değirmeni ve Anadolu köy yaşamı.",
      en: "Winner of the 2021 European Museum of the Year Silletto Prize—a living open-air stone village celebrating Anatolian rural heritage.",
    },
    description: {
      tr: "Beşpınar köyünde 15.000 m² alana kurulu Kenan Yavuz Etnografya Müzesi, sadece vitrinlere bakılan değil; taş fırında tandır ekmeği pişirilen, harmanda kültür yaşatılan dünya çapında ödüllü bir müzedir.",
      en: "Unlike traditional glass-case museums, this open-air cultural sanctuary brings Anatolian village architecture, stone ovens, watermills, and crafts vividly to life.",
    },
    insiderTip: {
      tr: "Baksı Müzesi ile birlikte Bayburt'u dünyanın iki uluslararası ödüllü köy müzesine sahip tek şehri yapar — ikisini de mutlaka gör!",
      en: "Together with Baksı Museum, Bayburt uniquely boasts two European-awarded rural museums—visit both!",
    },
    tags: { tr: ["Ödüllü Müze", "Etnografya", "Kültür"], en: ["Award-Winning Museum", "Heritage", "Culture"] },
    mustSee: true,
  },
  {
    id: "bayburt-dede-korkut-turbesi",
    cityId: "bayburt",
    name: { tr: "Dede Korkut Türbesi (UNESCO Mirası Geleneği)", en: "Dede Korkut Mausoleum (UNESCO Oral Heritage)" },
    category: "historical",
    neighborhood: "Masat, Merkez",
    lat: 40.1819,
    lng: 40.3711,
    rating: 4.8,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Türk dünyasının bilge ozanı Dede Korkut'un Bayburt Masat köyündeki kümbet türbesi ve her yaz düzenlenen kültür şöleni alanı.",
      en: "Serene stone mausoleum in Masat village honoring Dede Korkut—the legendary bard whose epic tales are UNESCO Intangible Heritage.",
    },
    description: {
      tr: "UNESCO Somut Olmayan Kültürel Miras Listesi'ndeki Dede Korkut destanlarının bilge ozanına adanan türbe, geleneksel Selçuklu kümbet mimarisi ve huzurlu vadi atmosferiyle Bayburt'un manevi simgesidir.",
      en: "Honoring the mythical storyteller of the Turkic epics inscribed on UNESCO's Cultural Heritage list, this stone kümbet sits amid tranquil highland hills.",
    },
    insiderTip: {
      tr: "Her yıl Temmuz ayında Bayburt'ta uluslararası Dede Korkut Kültür ve Sanat Şölenleri düzenlenir.",
      en: "If visiting in July, catch the lively annual Dede Korkut Culture & Arts Festival in Bayburt.",
    },
    tags: { tr: ["UNESCO", "Dede Korkut", "Kültür"], en: ["UNESCO", "Dede Korkut", "Heritage"] },
    mustSee: true,
  },
  {
    id: "bayburt-cimagil-magarasi",
    cityId: "bayburt",
    name: { tr: "Çımağıl Mağarası (1.600 m)", en: "Çımağıl Limestone Cave" },
    category: "nature",
    neighborhood: "Aşağıçımağıl, Merkez",
    lat: 40.0728,
    lng: 40.3139,
    rating: 4.7,
    reviewCount: 1700,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti", en: "Entry fee" },
    hours: "09:00 - 18:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "2.400 metre rakımda dev sarkıtlar, dikitler, traverten basamakları ve kristal mağara gölcükleriyle Doğu'nun gizli yeraltı sarayı.",
      en: "High-altitude subterranean cavern at 2,400m filled with glowing stalactites, travertine pools, and cathedral-like chambers.",
    },
    description: {
      tr: "Aydınlatılmış yürüyüş yollarıyla gezilebilen Çımağıl Mağarası, 11 ayrı salonu, 30 metreyi bulan yüksek tavanları ve renkli damlataş sütunlarıyla Türkiye'nin en görkemli mağaralarından biridir.",
      en: "Illuminated walkways wind through eleven dramatic chambers adorned with towering stalagmites and mineral-rimmed cave pools.",
    },
    insiderTip: {
      tr: "Mağara içi yazın bile oldukça serin (10–12°C) olur; yanına mutlaka polar veya hırka al.",
      en: "Even in mid-summer, the cave stays around 10°C—bring a warm fleece or jacket.",
    },
    tags: { tr: ["Mağara", "Doğa", "Damlataş"], en: ["Cave", "Stalactites", "Nature"] },
  },
  {
    id: "bayburt-sirakayalar-selalesi",
    cityId: "bayburt",
    name: { tr: "Sırakayalar Şelalesi", en: "Sırakayalar Waterfall" },
    category: "nature",
    neighborhood: "Sırakayalar, Merkez",
    lat: 40.3144,
    lng: 40.1567,
    rating: 4.7,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Bayburt merkeze sadece 16 km mesafede, basamaklı kayalardan dökülen ve ahşap köprülerle çevrili serin vadi şelalesi.",
      en: "Picturesque tiered cascade just 16 km from downtown Bayburt with wooden viewing bridges and refreshing valley mist.",
    },
    description: {
      tr: "Sırakayalar köyünün hemen girişindeki şelale, ilkbahar ve yaz aylarında gürül gürül akan suları, doğal kaya havuzu ve çay bahçesiyle Bayburtluların en sevdiği hafta sonu kaçamağıdır.",
      en: "Easy to reach from town, Sırakayalar tumbles over layered dark rock into a clear pool framed by alpine greenery.",
    },
    insiderTip: {
      tr: "Aydıntepe Yeraltı Şehri'ne giderken veya Baksı Müzesi dönüşünde mola vermek için harika bir noktadır.",
      en: "A refreshing roadside stop on your loop to Aydıntepe Underground City or Baksı Museum.",
    },
    tags: { tr: ["Şelale", "Doğa", "Mola"], en: ["Waterfall", "Nature", "Scenic"] },
  },
  {
    id: "bayburt-saat-kulesi-coruh",
    cityId: "bayburt",
    name: { tr: "Bayburt Saat Kulesi (1924) & Çoruh Kıyısı", en: "Bayburt Clock Tower (1924) & Çoruh Riverfront" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 40.2586,
    lng: 40.2264,
    rating: 4.7,
    reviewCount: 2900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Cumhuriyet'in ilk yıl dönümü anısına 1924'te yapılan kesme taş Saat Kulesi ve şehri ikiye bölen Çoruh Nehri yürüyüş yolu.",
      en: "1924 Republic-era cut-stone Clock Tower overlooking the lively cafés and scenic walking paths along the rushing Çoruh River.",
    },
    description: {
      tr: "Bayburt Kalesi'nin hemen eteğinde yükselen 21 metrelik Saat Kulesi ve ışıklandırılmış Çoruh Nehri köprüleri, akşam yürüyüşü ve yöresel mutfak keşfi için şehrin en canlı noktasıdır.",
      en: "Beneath the floodlit walls of Bayburt Castle, the 1924 clock tower and Çoruh Riverfront form the vibrant heart of town.",
    },
    insiderTip: {
      tr: "Çoruh kenarındaki yerel lokantalarda mutlaka Bayburt'un meşhur 'galacoş' yemeğini ve tatlı çorbasını dene.",
      en: "Sample Bayburt's signature 'galacoş' lentil-yogurt dish at a traditional riverfront eatery.",
    },
    tags: { tr: ["Saat Kulesi", "Çoruh Nehri", "Merkez"], en: ["Clock Tower", "Riverfront", "City Life"] },
  },
  {
    id: "bayburt-kop-dagi-kayak-abide",
    cityId: "bayburt",
    name: { tr: "Kop Dağı Geçidi & Şehitler Abidesi", en: "Mount Kop Pass (2,409m) & Memorial" },
    category: "historical",
    neighborhood: "Kop Geçidi, Merkez",
    lat: 40.0258,
    lng: 40.5175,
    rating: 4.7,
    reviewCount: 1950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "2.409 metre rakımlı tarihi Kop Geçidi'nde 1916 Kop Savunması şehitlerine adanan anıt ve kışın kayak merkezi.",
      en: "Historic 2,409m alpine mountain pass honoring the 1916 Kop Defense, with sweeping snow-capped panoramas and winter ski slopes.",
    },
    description: {
      tr: "Bayburt–Erzurum hattındaki görkemli Kop Dağı, 1916 yılındaki kahraman savunmanın anısını yaşatan Şehitler Abidesi, bulutlara dokunan zirve manzarası ve kış aylarında aktif kayak pistleriyle öne çıkar.",
      en: "Straddling the dramatic watershed between the Black Sea and Eastern Anatolia, Mount Kop combines poignant 1916 history with crisp alpine vistas.",
    },
    insiderTip: {
      tr: "Yazın bile zirve rüzgarlıdır; anıt tepesinden Anadolu'nun uçsuz bucaksız dağ silsilelerini izle.",
      en: "Expect brisk mountain winds even in summer—the panoramic ridge views are well worth the stop.",
    },
    tags: { tr: ["Anıt", "Dağ Geçidi", "Tarih"], en: ["Memorial", "Mountain Pass", "History"] },
  },

  // KIRIKKALE (+6)
  {
    id: "kirikkale-karaahmetli-tabiat-parki",
    cityId: "kirikkale",
    name: { tr: "Karaahmetli Tabiat Parkı & Kapulukaya Gölü", en: "Karaahmetli Nature Park & Lake Kapulukaya" },
    category: "nature",
    neighborhood: "Karaahmetli, Bahşılı",
    lat: 39.6714,
    lng: 33.4422,
    rating: 4.6,
    reviewCount: 2800,
    priceLevel: "budget",
    entryFee: { tr: "Tabiat Parkı giriş ücreti", en: "Nature Park entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Kızılırmak üzerindeki Kapulukaya Baraj Gölü kıyısında yürüyüş yolları, kano, göl manzaralı kamelyalar ve gün batımı.",
      en: "Peaceful lakeside nature park along the Kızılırmak River reservoir offering scenic walking trails, kayaking, and sunset views.",
    },
    description: {
      tr: "Kırıkkale merkeze 25 dakika uzaklıktaki Karaahmetli Tabiat Parkı, masmavi göl suları, göl üstü ahşap iskeleleri ve sakin piknik alanlarıyla Ankara–Kırıkkale hattının en sevilen doğa kaçamağıdır.",
      en: "Just 25 minutes from downtown Kırıkkale, Karaahmetli's pine-dotted shores and calm turquoise reservoir offer a refreshing retreat.",
    },
    insiderTip: {
      tr: "Çeşnigir Kanyonu'na çok yakındır; ikisini aynı gün tek rotada birleştirebilirsin.",
      en: "Very close to Çeşnigir Canyon—combine both for a scenic Kızılırmak River day trip.",
    },
    tags: { tr: ["Tabiat Parkı", "Göl", "Kızılırmak"], en: ["Nature Park", "Lake", "Sunset"] },
    mustSee: true,
  },
  {
    id: "kirikkale-hasandede-kulliyesi",
    cityId: "kirikkale",
    name: { tr: "Hasandede Camii ve Türbesi (1605)", en: "Hasandede Mosque & Shrine (1605)" },
    category: "historical",
    neighborhood: "Hasandede, Merkez",
    lat: 39.7547,
    lng: 33.5414,
    rating: 4.8,
    reviewCount: 2600,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1605'te inşa edilen tek kubbeli kesme taş cami, Anadolu ereni Hasan Dede'nin türbesi ve asırlık çınarlı huzurlu avlu.",
      en: "1605 single-domed cut-stone Ottoman mosque and tranquil courtyard shrine honoring Anatolian mystic Hasan Dede.",
    },
    description: {
      tr: "Kırıkkale'nin en önemli tarihi mirası Hasandede Külliyesi, 420 yıllık taş mimarisi, yemyeşil üzüm bağlarıyla çevrili köy dokusu ve manevi atmosferiyle her mevsim ziyaretçi ağırlar.",
      en: "Set among historic vineyards south of Kırıkkale, this 420-year-old stone complex is the region's most cherished heritage landmark.",
    },
    insiderTip: {
      tr: "Sonbaharda gidersen Hasandede'nin meşhur üzümlerini ve köy pekmezini tatmayı unutma.",
      en: "In autumn, sample Hasandede's famous local grapes and traditional grape molasses.",
    },
    tags: { tr: ["Osmanlı", "Külliye", "Tarih"], en: ["Ottoman", "Shrine", "Heritage"] },
    mustSee: true,
  },
  {
    id: "kirikkale-keskin-tas-mektep-rahmi-pehlivanli",
    cityId: "kirikkale",
    name: { tr: "Rahmi Pehlivanlı Müze Evi & Keskin Taş Mektep", en: "Rahmi Pehlivanlı Art House & Keskin Taş Mektep" },
    category: "museums",
    neighborhood: "Keskin",
    lat: 39.6731,
    lng: 33.6114,
    rating: 4.7,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "'Kralların Ressamı' dünyaca ünlü portre sanatçısı Rahmi Pehlivanlı'nın doğduğu müze ev ve 1906 yapımı tarihi Taş Mektep.",
      en: "Historic mansion museum of internationally acclaimed portraitist Rahmi Pehlivanlı ('Painter of Kings') beside the 1906 Stone School.",
    },
    description: {
      tr: "Keskin ilçesinde yer alan müze ev, Avrupa kraliyet ailelerinin portrelerini yapan büyük sanatçı Rahmi Pehlivanlı'nın eserlerini ve Kırıkkale'nin köklü Bozlak–Abdal müzik geleneğini yaşatır.",
      en: "Discover the life of Turkish portrait master Rahmi Pehlivanlı and Keskin's legendary Anatolian Bozlak folk-music heritage.",
    },
    insiderTip: {
      tr: "Keskin'de öğle yemeğinde mutlaka taş fırında ağır ağır pişen coğrafi işaretli Keskin Tava ye!",
      en: "Do not leave Keskin without eating slow-baked stone-oven 'Keskin Tava' lamb stew.",
    },
    tags: { tr: ["Sanat Müzesi", "Keskin", "Kültür"], en: ["Art Museum", "Culture", "Heritage"] },
  },
  {
    id: "kirikkale-ceritkale-kaya-mezarlari",
    cityId: "kirikkale",
    name: { tr: "Ceritkale Kaya Mezarları (Demir Çağı)", en: "Ceritkale Iron Age Rock Tombs" },
    category: "historical",
    neighborhood: "Ceritkale, Keskin",
    lat: 39.6083,
    lng: 33.7486,
    rating: 4.6,
    reviewCount: 900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Demir Çağı'nda sarp kalker kayalıklara oyulmuş çok odalı anıt kaya mezarları ve sakin vadi manzarası.",
      en: "Multi-chambered Iron Age royal tombs carved straight into soaring limestone cliffs above a quiet Anatolian valley.",
    },
    description: {
      tr: "Keskin'e bağlı Ceritkale köyündeki kaya mezarları, kademeli taş girişleri ve 2.500 yılı aşan antik işçiliğiyle Kırıkkale'nin en eski arkeolojik kalıntılarından biridir.",
      en: "Dating back over 2,500 years, Ceritkale's cliff-cut burial chambers showcase early Anatolian rock architecture off the beaten track.",
    },
    insiderTip: {
      tr: "Sulu Mağara ve Keskin merkez rotasına 15 dakikalık kısa bir sapmayla eklenebilir.",
      en: "A quick 15-minute detour from Keskin town and Sulu Cave.",
    },
    tags: { tr: ["Kaya Mezarları", "Demir Çağı", "Arkeoloji"], en: ["Rock Tombs", "Iron Age", "Archaeology"] },
  },
  {
    id: "kirikkale-balli-baba-turbesi",
    cityId: "kirikkale",
    name: { tr: "Ballı Baba Türbesi ve Camii (12. Yüzyıl)", en: "Ballı Baba Shrine & Mosque (12th Century)" },
    category: "historical",
    neighborhood: "Ballı, Balışeyh",
    lat: 39.9142,
    lng: 33.7228,
    rating: 4.7,
    reviewCount: 1650,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1121 yılına tarihlenen, Selçuklu döneminin Kırıkkale'deki en eski ahşap tavanlı cami ve türbe külliyesi.",
      en: "Dating to 1121, Kırıkkale's oldest Seljuk sanctuary featuring traditional timber ceilings and peaceful hillside gardens.",
    },
    description: {
      tr: "Balışeyh ilçesindeki Ballı köyünde yer alan 900 yıllık Ballı Baba Türbesi ve Camii, sade Selçuklu taş mimarisi ve çevresindeki huzurlu köy dokusuyla tarihi bir soluklanma durağıdır.",
      en: "Nearly nine centuries old, this serene Seljuk mosque and shrine preserves early Anatolian woodwork and quiet rural charm.",
    },
    insiderTip: {
      tr: "Kırıkkale–Çorum/Samsun güzergahında kısa ve huzurlu bir kültür molası olarak idealdir.",
      en: "An easy, peaceful heritage stop along the highway heading northeast from Kırıkkale.",
    },
    tags: { tr: ["Selçuklu", "Tarih", "Türbe"], en: ["Seljuk", "Heritage", "Shrine"] },
  },
  {
    id: "kirikkale-yesil-vadi-kizilirmak",
    cityId: "kirikkale",
    name: { tr: "Yeşil Vadi & Kızılırmak Kıyısı", en: "Yeşil Vadi & Kızılırmak River Park" },
    category: "nature",
    neighborhood: "Yahşihan",
    lat: 39.8403,
    lng: 33.4481,
    rating: 4.6,
    reviewCount: 4300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:00 - 23:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Kızılırmak kıyısında bisiklet yolları, nehir manzaralı kafeler, yürüyüş köprüleri ve akşam esintisiyle şehrin nefes alanı.",
      en: "Lush riverfront promenade along the Kızılırmak with cycling paths, sunset cafés, and scenic footbridges.",
    },
    description: {
      tr: "Türkiye'nin en uzun nehri Kızılırmak'ın Kırıkkale'den geçtiği kıyıda uzanan Yeşil Vadi, yemyeşil çimleri, spor alanları ve nehir kenarı çay bahçeleriyle günün yorgunluğunu atmak için en keyifli noktadır.",
      en: "Stretching along Turkey's longest river, Yeşil Vadi is Kırıkkale's favorite spot for an evening walk and riverside tea.",
    },
    insiderTip: {
      tr: "Özellikle gün batımında nehir kenarında yürüyüş yapıp çay içmek harika bir kapanış olur.",
      en: "Visit at sunset for cool river breezes and lively local tea gardens.",
    },
    tags: { tr: ["Kızılırmak", "Park", "Yürüyüş"], en: ["Riverfront", "Park", "Local Life"] },
  },
];

async function fetchWikiThumb(lang, query) {
  try {
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=4&prop=pageimages&piprop=thumbnail&pithumbsize=960&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocalBot/1.0 (https://trustyourlocal.app)" },
    });
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    for (const p of pages) {
      const src = p.thumbnail?.source;
      if (src && !/map|flag|coat|logo|icon|svg|locator/i.test(src)) {
        return { imageUrl: src, imageCredit: `Wikipedia (${lang.toUpperCase()})` };
      }
    }
  } catch {}
  return null;
}

async function fetchCommons(query) {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&format=json&origin=*`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TrustYourLocalBot/1.0 (https://trustyourlocal.app)" },
    });
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info || !["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
      const thumb = info.thumburl || info.url;
      if (thumb && !/map|flag|coat|logo|icon|svg|locator/i.test(thumb)) {
        return { imageUrl: thumb, imageCredit: "Wikimedia Commons" };
      }
    }
  } catch {}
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
    const cleanTr = p.name.tr.replace(/\([^)]*\)/g, "").trim();
    const shortTr = cleanTr.split(" ve ")[0].split(" & ")[0].trim();
    const photo =
      (await fetchWikiThumb("tr", shortTr)) ||
      (await fetchWikiThumb("en", p.name.en.replace(/\([^)]*\)/g, "").split("&")[0].trim())) ||
      (await fetchCommons(shortTr)) ||
      (await fetchCommons(p.neighborhood.split(",")[0].trim()));
    if (photo) {
      p.imageUrl = photo.imageUrl;
      p.imageCredit = photo.imageCredit;
    }
  }
  const withPhotos = toAdd.filter((p) => p.imageUrl).length;
  console.log(`Fetched real photos for ${withPhotos} / ${toAdd.length} places`);

  await translateAllNewPlaces(toAdd);

  const merged = [...existing, ...toAdd];
  fs.writeFileSync(PLACES_PATH, JSON.stringify(merged, null, 2) + "\n", "utf8");
  console.log(`Saved ${merged.length} total places to places.json!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
