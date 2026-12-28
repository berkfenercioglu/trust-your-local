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
  // BATMAN (+6)
  {
    id: "batman-zeynel-bey-turbesi",
    cityId: "batman",
    name: { tr: "Zeynel Bey Türbesi (1473 — Hasankeyf Kültür Parkı)", en: "Zeynel Bey Tomb (1473 — Relocated Akkoyunlu Gem)" },
    category: "historical",
    neighborhood: "Yeni Hasankeyf",
    lat: 37.7219,
    lng: 41.4128,
    rating: 4.8,
    reviewCount: 6400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1.100 tonluk ağırlığıyla tek parça halinde taşınarak kurtarılan, turkuaz ve lacivert çinili 15. yüzyıl Akkoyunlu başyapıtı.",
      en: "15th-century turquoise-tiled Akkoyunlu mausoleum famously moved intact at 1,100 tons to Hasankeyf's New Cultural Park.",
    },
    description: {
      tr: "Anadolu'da benzeri bulunmayan Orta Asya Timur dönemi çini mozaik üslubundaki Zeynel Bey Türbesi, Dicle Barajı'ndan kurtarılmak üzere 2 km öteye taşınarak mühendislik ve koruma tarihine geçmiştir.",
      en: "Adorned with rare Central Asian-style glazed brick mosaics, this 1473 monument is an extraordinary feat of heritage preservation.",
    },
    insiderTip: {
      tr: "Hemen yanındaki Hasankeyf Müzesi ve taşınan Artuklu Hamamı ile aynı park içinde yürüyerek gez.",
      en: "Right inside the same Cultural Park as the Hasankeyf Museum and relocated Artuqid Bathhouse.",
    },
    tags: { tr: ["Hasankeyf", "Akkoyunlu", "Çini"], en: ["Hasankeyf", "Architecture", "Heritage"] },
    mustSee: true,
  },
  {
    id: "batman-muzesi-hallan-cemi",
    cityId: "batman",
    name: { tr: "Batman Müzesi (12.000 Yıllık Neolitik & Hasankeyf)", en: "Batman Museum (12,000-Year Neolithic & Hasankeyf)" },
    category: "museums",
    neighborhood: "Kültür, Merkez",
    lat: 37.8872,
    lng: 41.1322,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "budget",
    entryFee: { tr: "MüzeKart geçerli", en: "MuseumPass valid" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 60,
    shortDesc: {
      tr: "Göbeklitepe ile çağdaş 12.000 yıllık Hallan Çemi buluntuları, Sümer–Asur mühürleri ve bahçedeki açık hava müzesi.",
      en: "Showcasing 12,000-year-old Hallan Çemi Neolithic finds contemporary with Göbeklitepe, plus Mesopotamian artifacts.",
    },
    description: {
      tr: "Yukarı Mezopotamya'nın en eski yerleşik köy kültürlerinden Hallan Çemi ve Gusir Höyük eserlerini sergileyen Batman Müzesi, modern salonlarıyla bölgenin 12 bin yıllık hikayesini anlatır.",
      en: "Discover the dawn of settled human civilization in Upper Mesopotamia through stone vessels, seals, and an open-air archaeological garden.",
    },
    insiderTip: {
      tr: "Müze bahçesindeki antik taş replikaları ve Neolitik ev canlandırmalarını kaçırma.",
      en: "Stroll through the outdoor museum garden featuring reconstructed Neolithic dwellings.",
    },
    tags: { tr: ["Müze", "Neolitik", "Mezopotamya"], en: ["Museum", "Neolithic", "Mesopotamia"] },
    mustSee: true,
  },
  {
    id: "batman-er-rizk-camii-minaresi",
    cityId: "batman",
    name: { tr: "Er-Rızk Camii & İmam Abdullah Zaviyesi", en: "El-Rızk Mosque Minaret & İmam Abdullah Complex" },
    category: "historical",
    neighborhood: "Yeni Hasankeyf",
    lat: 37.7236,
    lng: 41.4142,
    rating: 4.7,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "1409 Eyyubi döneminden kalma çift merdivenli efsanevi minare ve Dicle manzaralı taş külliye.",
      en: "1409 Ayyubid carved-stone minaret famous for its double-helix interior staircases, overlooking the Tigris reservoir.",
    },
    description: {
      tr: "Hasankeyf'in simgesi olan 15. yüzyıl Eyyubi eseri Er-Rızk Camii'nin zarif oymalı minaresi, birbirini görmeden yukarı çıkan çift sarmal merdiveniyle İslam mimarisinin nadir incilerindendir.",
      en: "Relocated to the Cultural Park, this 15th-century Ayyubid landmark boasts intricate calligraphy and a rare twin-spiral staircase inside its minaret.",
    },
    insiderTip: {
      tr: "Hasankeyf Baraj Gölü'nde tekne turu yaparak kale kayalıklarını su seviyesinden izlemek müthiş bir deneyimdir.",
      en: "Take a boat tour on the Tigris reservoir right below the park to view Hasankeyf's cliff caves from the water.",
    },
    tags: { tr: ["Eyyubi", "Hasankeyf", "Mimari"], en: ["Ayyubid", "Hasankeyf", "Architecture"] },
  },
  {
    id: "batman-mereto-dagi-sason",
    cityId: "batman",
    name: { tr: "Mereto Dağı (2.973 m) & Sason Yaylaları", en: "Mount Mereto (2,973m) & Sason Highlands" },
    category: "nature",
    neighborhood: "Sason",
    lat: 38.2347,
    lng: 41.4917,
    rating: 4.8,
    reviewCount: 1500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "2.973 metre rakımlı görkemli zirve, zirvedeki tarihi taş şapel, organik Sason çileği bahçeleri ve serin yayla pınarları.",
      en: "Towering 2,973m summit crowned by a historic stone chapel, surrounded by organic Sason strawberry valleys and cool alpine springs.",
    },
    description: {
      tr: "Batman'ın en yüksek zirvesi Mereto Dağı ve yemyeşil Sason vadileri, yaz sıcağından kaçmak isteyenler için serin dereleri, ceviz ormanları ve nefis organik çilekleriyle doğa cennetidir.",
      en: "Escaping the Mesopotamian summer heat, Sason's walnut groves, alpine streams, and towering Mereto peak offer pristine highland air.",
    },
    insiderTip: {
      tr: "Mayıs–Temmuz arasında Sason'un kokulu organik dağ çileğini ve karakovan balını mutlaka tat!",
      en: "In late spring and summer, taste Sason's famous fragrant mountain strawberries and wild honey.",
    },
    tags: { tr: ["Dağ", "Yayla", "Doğa"], en: ["Mountain", "Highlands", "Nature"] },
  },
  {
    id: "batman-kozluk-kalesi-hazo-hani",
    cityId: "batman",
    name: { tr: "Kozluk (Hazo) Kalesi ve İbrahim Bey Camii", en: "Kozluk (Hazo) Fortress & İbrahim Bey Mosque" },
    category: "historical",
    neighborhood: "Kozluk",
    lat: 38.1914,
    lng: 41.4864,
    rating: 4.6,
    reviewCount: 1300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Sarp bir kaya bloğu üzerine 5. yüzyılda kurulan tarihi Hazo Kalesi ve hemen yakınındaki 1705 yapımı taş cami.",
      en: "5th-century hilltop rock fortress towering above historic Kozluk alongside the ornate 1705 İbrahim Bey Mosque.",
    },
    description: {
      tr: "Tarihi İpek Yolu'nun Batman–Bitlis geçidini koruyan Kozluk Kalesi, kayalara oyulmuş sarnıçları ve vadiye bakan taş burçlarıyla bölgenin köklü beylik tarihini yansıtır.",
      en: "Guarding the ancient trade pass between Batman and Bitlis, Kozluk Castle offers rock-cut cisterns and sweeping valley views.",
    },
    insiderTip: {
      tr: "Hemen yakınındaki ünlü tarihi Malabadi Köprüsü'ne (Diyarbakır sınırı) 15 dakikada geçebilirsin.",
      en: "Just 15 minutes from the monumental 1147 Malabadi Stone Bridge on the Batman River.",
    },
    tags: { tr: ["Kale", "Tarih", "Kozluk"], en: ["Castle", "History", "Heritage"] },
  },
  {
    id: "batman-memikan-koprusu",
    cityId: "batman",
    name: { tr: "Tarihi Memikan Köprüsü ve Garzan Vadisi", en: "Historic Memikan Stone Bridge & Garzan Valley" },
    category: "historical",
    neighborhood: "Beşiri",
    lat: 37.9044,
    lng: 41.4258,
    rating: 4.5,
    reviewCount: 850,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 40,
    shortDesc: {
      tr: "Garzan Çayı üzerinde yükselen antik taş köprü kalıntıları ve çevresindeki sakin Mezopotamya kır manzarası.",
      en: "Ancient cut-stone bridge arches straddling the Garzan River amid tranquil Upper Mesopotamian countryside.",
    },
    description: {
      tr: "Beşiri yakınlarındaki Memikan Köprüsü, Mor Kiryakus Manastırı rotası üzerinde yer alan ve yüzyıllardır ticaret kervanlarını ağırlamış otantik bir taş köprü mirasıdır.",
      en: "Lying right along the scenic route to Mor Kiryakus Monastery, Memikan Bridge echoes centuries of Mesopotamian trade.",
    },
    insiderTip: {
      tr: "Mor Kiryakus Manastırı ziyaretinle aynı yarım günde birleştirerek keyifli bir Beşiri kültür turu yap.",
      en: "Pair with Mor Kiryakus Monastery for an authentic half-day heritage loop east of Batman.",
    },
    tags: { tr: ["Taş Köprü", "Tarih", "Beşiri"], en: ["Stone Bridge", "Heritage", "Valley"] },
  },

  // ŞIRNAK (+6)
  {
    id: "sirnak-nuh-peygamber-turbesi",
    cityId: "sirnak",
    name: { tr: "Hz. Nuh Peygamber Türbesi ve Camii (Cizre)", en: "Prophet Noah Tomb & Mosque (Cizre)" },
    category: "historical",
    neighborhood: "Dağkapı, Cizre",
    lat: 37.3264,
    lng: 42.1908,
    rating: 4.9,
    reviewCount: 11200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "06:00 - 22:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "Cudi Dağı'nın eteğindeki kadim Cizre'de, Tufan sonrası Hz. Nuh'a atfedilen Anadolu'nun en önemli inanç merkezlerinden biri.",
      en: "One of Anatolia's most sacred pilgrimage landmarks in ancient Cizre, honoring Prophet Noah beneath the slopes of Mount Cudi.",
    },
    description: {
      tr: "Cizre'nin kalbinde yer alan Hz. Nuh Türbesi ve avlulu taş camisi, binlerce yıllık Mezopotamya geleneğini ve huzurlu manevi atmosferi ziyaretçilerle buluşturur.",
      en: "Located in historic Cizre near the Tigris River, this serene stone sanctuary draws pilgrims and cultural travelers from across the region.",
    },
    insiderTip: {
      tr: "Cizre Ulu Camii, Kırmızı Medrese ve Mem u Zin Türbesi'ne yürüyerek sadece 5–10 dakikadır; hepsini tek yürüyüşte gez!",
      en: "Within a 10-minute walk of Cizre Grand Mosque, Red Madrasa, and the Mem u Zin Shrine.",
    },
    tags: { tr: ["İnanç Turizmi", "Cizre", "Tarih"], en: ["Spiritual", "Cizre", "Heritage"] },
    mustSee: true,
  },
  {
    id: "sirnak-mem-u-zin-turbesi",
    cityId: "sirnak",
    name: { tr: "Mem u Zin Türbesi & Abdaliye Medresesi", en: "Mem u Zin Shrine & Abdaliye Madrasa" },
    category: "historical",
    neighborhood: "Dağkapı, Cizre",
    lat: 37.3247,
    lng: 42.1931,
    rating: 4.8,
    reviewCount: 5300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 20:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "Mezopotamya'nın ölümsüz aşk destanı Mem u Zin'in 1437 yapımı taş Abdaliye Medresesi altındaki tarihi türbesi.",
      en: "Historic tomb of Mesopotamia's legendary lovers Mem and Zin beneath the 1437 vaulted stone Abdaliye Madrasa.",
    },
    description: {
      tr: "Ahmed-i Hani'nin ölümsüzleştirdiği efsanevi aşk hikayesi Mem u Zin'in yattığına inanılan türbe, 15. yüzyıl kesme taş medrese mimarisi ve Cizre'nin edebi ruhuyla ziyaretçileri büyüler.",
      en: "Immortalized in 17th-century literature, the stone vaults of Abdaliye Madrasa preserve Cizre's most romantic legend.",
    },
    insiderTip: {
      tr: "Cizre merkezde ünlü 'mehir' çorbası ve 'kutlık' (içli köfte) tadabileceğin geleneksel lokantaları mutlaka dene.",
      en: "Sample traditional Cizre 'mehir' yogurt-wheat soup and stuffed bulgur 'kutlık' nearby.",
    },
    tags: { tr: ["Aşk Destanı", "Medrese", "Cizre"], en: ["Legend", "Madrasa", "Cizre"] },
    mustSee: true,
  },
  {
    id: "sirnak-birca-belek-cizre-kalesi",
    cityId: "sirnak",
    name: { tr: "Bırca Belek (Cizre Kalesi) & Dicle Kıyısı", en: "Bırca Belek (Cizre Castle) & Tigris Promenade" },
    category: "historical",
    neighborhood: "Kale, Cizre",
    lat: 37.3239,
    lng: 42.1967,
    rating: 4.7,
    reviewCount: 3800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:00 - 22:00",
    durationMinutes: 50,
    shortDesc: {
      tr: "Dicle Nehri kıyısında siyah bazalt ve beyaz kalker taşlarıyla örülü 4.000 yıllık Bırca Belek (Alaca Burç) ve sahil parkı.",
      en: "4,000-year-old black-and-white striped stone citadel standing directly above the Tigris River beside Cizre's lively riverside park.",
    },
    description: {
      tr: "Guti, Asur ve Cizre Beyliği dönemlerinin izlerini taşıyan Bırca Belek, Dicle Nehri'ne bakan görkemli taş burçları ve hemen önündeki modern sahil yürüyüş parkıyla Cizre'nin en fotojenik noktasıdır.",
      en: "Blending alternating dark basalt and cream limestone masonry, Cizre's ancient Tigris citadel shines especially bright at sunset.",
    },
    insiderTip: {
      tr: "Gün batımında Dicle Nehri kıyısındaki çay bahçelerinde oturup Bırca Belek'in ışıklandırılmış halini izle.",
      en: "Relax at a Tigris riverside tea garden at dusk to watch the striped castle walls light up.",
    },
    tags: { tr: ["Kale", "Dicle Nehri", "Cizre"], en: ["Castle", "Tigris River", "Sunset"] },
  },
  {
    id: "sirnak-finik-oren-yeri",
    cityId: "sirnak",
    name: { tr: "Finik (Eski Yapı) Ören Yeri & Kaya Mağaraları", en: "Ancient Finik Cliff Fortress & Rock Caves" },
    category: "historical",
    neighborhood: "Damlarca, Güçlükonak",
    lat: 37.4167,
    lng: 42.0442,
    rating: 4.7,
    reviewCount: 1100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Dicle Nehri kanyonuna bakan sarp kayalıklara oyulmuş 4.000 yıllık antik kale, saray odaları ve kaya kabartmaları.",
      en: "4,000-year-old cliffside ancient city overlooking the Tigris gorge with rock-cut palace chambers, cisterns, and reliefs.",
    },
    description: {
      tr: "Tarihçi Strabon'un da bahsettiği kadim Pinaka (Finik) kenti, Dicle Vadisi'ne hakim sarp yamaçlara oyulmuş yüzlerce kaya odası ve antik kabartmalarıyla Mezopotamya'nın az bilinen hazinesidir.",
      en: "Mentioned by ancient geographer Strabo as Pinaka, Finik's rock-hewn cliff chambers overlook one of the Tigris River's most dramatic bends.",
    },
    insiderTip: {
      tr: "Hemen yakınındaki Belkısana Kaplıcası ile Güçlükonak hattında harika bir yarım günlük rota oluşturur.",
      en: "Combine with nearby Belkısana Hot Springs for a memorable Tigris valley outing.",
    },
    tags: { tr: ["Antik Kent", "Kaya Mağaraları", "Dicle"], en: ["Ancient Ruins", "Cliff Caves", "Tigris"] },
  },
  {
    id: "sirnak-belkisana-kaplicasi",
    cityId: "sirnak",
    name: { tr: "Belkısana Kaplıcası (Dicle Kanyonu Termal)", en: "Belkısana Thermal Springs (Tigris Gorge)" },
    category: "nature",
    neighborhood: "Güçlükonak",
    lat: 37.4525,
    lng: 41.9767,
    rating: 4.6,
    reviewCount: 1850,
    priceLevel: "budget",
    entryFee: { tr: "Giriş ücreti", en: "Entry fee" },
    hours: "08:00 - 21:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Dicle Nehri'nin sarp kanyon duvarları arasında 65°C sıcaklıkla fışkıran kükürtlü şifalı termal kaynaklar.",
      en: "Steaming 65°C mineral-rich sulfur hot springs rising dramatically inside the sheer limestone walls of the Tigris Gorge.",
    },
    description: {
      tr: "Efsaneye göre Belkıs'ın adını taşıyan Güçlükonak Belkısana Kaplıcası, doğal kanyon manzarası ve zengin mineralli sıcak sularıyla bölgenin en köklü şifa merkezidir.",
      en: "Set right beside the turquoise Tigris River, Belkısana's geothermal waters have offered natural wellness for generations.",
    },
    insiderTip: {
      tr: "Finik Ören Yeri ve Cehennem Deresi Kanyonu gezisinden sonra sıcak termal suyla dinlen.",
      en: "Ideal for relaxing after hiking through nearby Finik ruins or Cehennem Canyon.",
    },
    tags: { tr: ["Termal", "Kaplıca", "Dicle Kanyonu"], en: ["Hot Springs", "Wellness", "Canyon"] },
  },
  {
    id: "sirnak-cudi-dagi-seyir",
    cityId: "sirnak",
    name: { tr: "Cudi Dağı Etekleri & Sefine Seyir Noktası", en: "Mount Cudi Foothills & Sefine Viewpoint" },
    category: "nature",
    neighborhood: "Cudi, Merkez",
    lat: 37.3869,
    lng: 42.4547,
    rating: 4.8,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "2.114 metre rakımıyla Mezopotamya ovasına ve Dicle'ye hakim, efsanelerle anılan görkemli Cudi Dağı silueti.",
      en: "Iconic 2,114m Mount Cudi—celebrated in regional Noah's Ark traditions—commanding sweeping panoramas over Mesopotamia.",
    },
    description: {
      tr: "Şırnak ve Cizre arasından heybetle yükselen Cudi Dağı, sarp kalker zirveleri, zengin dağ florası ve Mezopotamya düzlüğüne bakan eşsiz gün batımı manzarasıyla bölgenin simgesidir.",
      en: "Rising majestically above the Mesopotamian plain, Mount Cudi offers dramatic limestone silhouettes and unforgettable golden-hour views.",
    },
    insiderTip: {
      tr: "Cizre–Şırnak yolu üzerindeki Kasrik Boğazı'ndan geçerken Cudi'nin en heybetli siluetini fotoğraflayabilirsin.",
      en: "Capture Mount Cudi's dramatic skyline along the scenic Kasrik Gorge highway.",
    },
    tags: { tr: ["Cudi Dağı", "Manzara", "Doğa"], en: ["Mountain", "Panorama", "Heritage"] },
  },

  // ARDAHAN (+6)
  {
    id: "ardahan-kalesi-kura",
    cityId: "ardahan",
    name: { tr: "Ardahan Kalesi (1556) & Kura Nehri", en: "Ardahan Fortress (1556) & Kura River" },
    category: "historical",
    neighborhood: "Halilefendi, Merkez",
    lat: 41.1169,
    lng: 42.7022,
    rating: 4.7,
    reviewCount: 3900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Kanuni Sultan Süleyman'ın emriyle 1556'da inşa edilen, 14 burçlu görkemli taş kale ve önünden akan Kura Nehri.",
      en: "Monumental 1556 Ottoman fortress with 14 stone bastions commissioned by Sultan Süleyman, reflected in the Kura River.",
    },
    description: {
      tr: "Kura Nehri'nin kıyısında dimdik yükselen Ardahan Kalesi, 745 metrelik sağlam sur duvarları, çokgen taş kuleleri ve hemen önündeki tarihi taş köprüyle şehrin en ikonik simgesidir.",
      en: "Stretching 745 meters along the Kura Riverbank, Ardahan Castle's intact basalt ramparts and watchtowers anchor the city's historic skyline.",
    },
    insiderTip: {
      tr: "Kura Nehri üzerindeki köprüden kalenin suya yansımasını özellikle gün batımında fotoğrafla.",
      en: "Stand on the Kura River bridge at sunset for mirror-like reflections of the fortress towers.",
    },
    tags: { tr: ["Kale", "Osmanlı", "Kura Nehri"], en: ["Fortress", "Ottoman", "River"] },
    mustSee: true,
  },
  {
    id: "ardahan-yalnizcam-kayak",
    cityId: "ardahan",
    name: { tr: "Yalnızçam Kayak Merkezi (Kristal Kar)", en: "Yalnızçam Ski Resort (Crystal Powder Snow)" },
    category: "nature",
    neighborhood: "Yalnızçam, Merkez",
    lat: 41.0631,
    lng: 42.5194,
    rating: 4.8,
    reviewCount: 2400,
    priceLevel: "moderate",
    entryFee: { tr: "Skipass ücretli", en: "Lift pass paid" },
    hours: "09:00 - 16:30",
    durationMinutes: 180,
    shortDesc: {
      tr: "Sarıçam ormanlarının ortasında 2.715 metre rakımda, Alpler kalitesinde kristal toz kar ve 3 km'lik telesiyejli pistler.",
      en: "Alpine-quality dry crystal powder skiing amid fragrant Scots pine forests at 2,715m with modern chairlifts and uncrowded runs.",
    },
    description: {
      tr: "Ardahan merkeze sadece 15 km uzaklıktaki Yalnızçam Kayak Merkezi, Sarıkamış ile aynı kristal kar kalitesine sahip orman içi pistleriyle sakin ve keyifli bir kış tatili sunar.",
      en: "Just 15 km from Ardahan city, Yalnızçam pairs sheltered pine-lined runs with light, dry powder snow all winter.",
    },
    insiderTip: {
      tr: "Çıldır Gölü'nde atlı kızak yaptıktan sonra ertesi gün Yalnızçam'da kalabalıksız kayak keyfi yap!",
      en: "Pair a frozen Lake Çıldır sleigh ride with a crowd-free ski day at Yalnızçam.",
    },
    tags: { tr: ["Kayak", "Orman", "Kış"], en: ["Skiing", "Pine Forest", "Winter"] },
    mustSee: true,
  },
  {
    id: "ardahan-akcakale-adasi",
    cityId: "ardahan",
    name: { tr: "Akçakale Adası (Çıldır Gölü)", en: "Akçakale Island (Lake Çıldır)" },
    category: "historical",
    neighborhood: "Akçakale, Çıldır",
    lat: 41.0089,
    lng: 43.2856,
    rating: 4.8,
    reviewCount: 2100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Çıldır Gölü'nün ortasında Neolitik dönemden kalma taş yerleşim izleri, Urartu kalıntıları ve eşsiz göl panoraması.",
      en: "Scenic rocky island in Lake Çıldır preserving prehistoric stone circles, Urartian ruins, and 360-degree lake views.",
    },
    description: {
      tr: "Kıyıya dar bir geçitle bağlanan Akçakale Adası, 10.000 yıla uzanan taş yerleşim kalıntıları, kışın donmuş göl manzarası ve yazın berrak mavi sularıyla Çıldır'ın en büyüleyici köşesidir.",
      en: "Linked to the eastern shore by a narrow causeway, Akçakale Island blends ancient stone megaliths with dramatic alpine lake scenery.",
    },
    insiderTip: {
      tr: "Çıldır Gölü kıyısındaki yerel restoranlarda mutlaka gölden taze tutulan 'sarı balık' (sazan) ye!",
      en: "Try freshly caught Lake Çıldır 'yellow fish' at a cozy lakeside restaurant right near the island.",
    },
    tags: { tr: ["Ada", "Çıldır Gölü", "Arkeoloji"], en: ["Island", "Lake Çıldır", "Ancient"] },
  },
  {
    id: "ardahan-damal-ataturk-silueti",
    cityId: "ardahan",
    name: { tr: "Damal Atatürk Silueti Seyir Tepesi", en: "Damal Natural Atatürk Silhouette Viewpoint" },
    category: "nature",
    neighborhood: "Ata Mahallesi, Damal",
    lat: 41.3414,
    lng: 42.8419,
    rating: 4.9,
    reviewCount: 2800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "17:30 - 18:30 (15 Haziran - 15 Temmuz)",
    durationMinutes: 45,
    shortDesc: {
      tr: "Her yıl 15 Haziran–15 Temmuz arasında saat 17:50'de Karadağ yamacına güneşin düşürdüğü doğal Atatürk profili gölgesi!",
      en: "Remarkable natural light phenomenon—every June 15 to July 15 at 5:50 PM, mountain shadows cast a crisp silhouette of Atatürk on Karadağ.",
    },
    description: {
      tr: "Damal ilçesindeki seyir terasından izlenen bu olağanüstü doğa olayı, her yaz binlerce ziyaretçiyi bir araya getirir; ayrıca el yapımı ödüllü Damal bebekleriyle ünlüdür.",
      en: "Drawing visitors from across Turkey every summer, this natural mountain shadow pairs with Damal's world-famous handmade folk dolls.",
    },
    insiderTip: {
      tr: "Yaz döneminde gidiyorsan 17:30'da seyir terasında hazır ol ve yerel kadınların yaptığı el işi Damal bebeğini incele.",
      en: "Arrive by 5:30 PM in late June or early July, and browse the award-winning traditional handmade Damal dolls.",
    },
    tags: { tr: ["Doğa Olayı", "Damal", "Manzara"], en: ["Natural Wonder", "Viewpoint", "Culture"] },
    mustSee: true,
  },
  {
    id: "ardahan-bulbulan-yaylasi",
    cityId: "ardahan",
    name: { tr: "Bülbülan Yaylası & Kura Vadisi", en: "Bülbülan Alpine Plateau (2,580m)" },
    category: "nature",
    neighborhood: "Bülbülan, Merkez",
    lat: 41.0764,
    lng: 42.4417,
    rating: 4.7,
    reviewCount: 1450,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "Ardahan ile Artvin (Ardanuç) sınırında 2.580 metre rakımda uçsuz bucaksız yemyeşil çayırlar, serin pınarlar ve Kafkas arı balı.",
      en: "Expansive 2,580m highland meadows straddling the Ardahan–Artvin ridge, famed for wildflower pastures and pure Caucasian bee honey.",
    },
    description: {
      tr: "Doğu Anadolu'nun bozkırından Karadeniz'in bulutlu ormanlarına geçiş kapısı olan Bülbülan Yaylası, yaz aylarında rengarenk dağ çiçekleri ve buz gibi yayla sularıyla büyüleyici bir sürüş rotasıdır.",
      en: "Marking the dramatic mountain gateway between Eastern Anatolia and the Black Sea, Bülbülan offers panoramic alpine meadows and pure honey.",
    },
    insiderTip: {
      tr: "Ardahan'ın dünyaca ünlü coğrafi işaretli Kafkas arı çiçek balı ve taze kaşar peynirini yayla yolundan alabilirsin.",
      en: "Pick up Geographical-Indication Ardahan Caucasian flower honey and aged highland kashar cheese.",
    },
    tags: { tr: ["Yayla", "Doğa", "Bal"], en: ["Plateau", "Alpine", "Honey"] },
  },
  {
    id: "ardahan-kinzi-kalesi-taskopru",
    cityId: "ardahan",
    name: { tr: "Kinzi (Kazan) Kalesi & Çıldır Kanyonu", en: "Kinzi (Kazan) Cliff Castle & Çıldır Canyon" },
    category: "historical",
    neighborhood: "Bağdeşen, Çıldır",
    lat: 41.1583,
    lng: 43.0958,
    rating: 4.6,
    reviewCount: 850,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Derin kanyonun ortasında sarp kayalığa kurulmuş orta çağ kalesi ve altından akan nehirdeki tarihi taş köprü.",
      en: "Medieval cliffside fortress guarding a dramatic highland canyon above an arched stone river bridge.",
    },
    description: {
      tr: "Şeytan Kalesi gibi sarp bir vadi yamacına kondurulan Kinzi Kalesi, bazalt taş duvarları ve el değmemiş kanyon doğasıyla Ardahan'ın keşfedilmemiş tarihi duraklarından biridir.",
      en: "Less crowded than Devil's Castle yet equally dramatic, Kinzi's basalt ramparts rise sharply from a quiet volcanic gorge.",
    },
    insiderTip: {
      tr: "Şeytan Kalesi ile aynı Çıldır güzergahında gezilebilir; gün batımı ışığında bazalt kayalar harika görünür.",
      en: "Pair with nearby Devil's Castle on a scenic loop around the Çıldır highlands.",
    },
    tags: { tr: ["Kale", "Kanyon", "Orta Çağ"], en: ["Castle", "Canyon", "Medieval"] },
  },

  // IĞDIR (+6)
  {
    id: "igdir-ejder-kervansarayi",
    cityId: "igdir",
    name: { tr: "Ejder Kervansarayı (1138 Selçuklu İpek Yolu)", en: "Ejder (Zor) Seljuk Caravanserai (1138)" },
    category: "historical",
    neighborhood: "Harmandöven, Merkez",
    lat: 39.8058,
    lng: 43.9125,
    rating: 4.7,
    reviewCount: 1950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "1138'de İpek Yolu kervanları için bazalt taştan yapılan, Anadolu'nun en doğusundaki görkemli Selçuklu kervansarayı.",
      en: "1138 dark-basalt Seljuk caravanserai—Turkey's easternmost Silk Road inn with an ornate carved stone portal.",
    },
    description: {
      tr: "Ağrı Dağı'nın eteklerinden geçen tarihi İpek Yolu üzerindeki Ejder (Zor) Kervansarayı, kırmızımsı-siyah kesme bazalt taş işçiliği ve taş oymalı taç kapısıyla 900 yıllık bir tarih şahididir.",
      en: "Standing along the ancient Silk Road pass near Mount Ararat, this 900-year-old caravanserai features intricate geometric stone carvings.",
    },
    insiderTip: {
      tr: "Iğdır–Doğubayazıt yolu üzerindedir; İshak Paşa Sarayı'na giderken mutlaka 20 dakika durup gör!",
      en: "Right off the Iğdır–Doğubayazıt road—an unmissable 20-minute stop on the way to İshak Paşa Palace.",
    },
    tags: { tr: ["Selçuklu", "İpek Yolu", "Kervansaray"], en: ["Seljuk", "Silk Road", "Caravanserai"] },
    mustSee: true,
  },
  {
    id: "igdir-aniti-muzesi",
    cityId: "igdir",
    name: { tr: "Iğdır Anıtı ve Müzesi (43,5 m)", en: "Iğdır Memorial & History Museum" },
    category: "museums",
    neighborhood: "Merkez",
    lat: 39.9278,
    lng: 44.0519,
    rating: 4.7,
    reviewCount: 4200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "09:00 - 17:00",
    durationMinutes: 45,
    shortDesc: {
      tr: "43,5 metre yüksekliğiyle Türkiye'nin en yüksek anıtı; göğe uzanan beş kılıç formu ve altındaki tarih müzesi.",
      en: "Turkey's tallest monument at 43.5 meters—five soaring stylized blades rising above a peaceful park and history museum.",
    },
    description: {
      tr: "Iğdır şehir girişinde yer alan anıt, Selçuklu kümbet mimarisinden esinlenen 43,5 metrelik tasarımı, bakımlı parkı ve alt katındaki fotoğraf-belge müzesiyle şehrin en dikkat çekici yapısıdır.",
      en: "Drawing on Seljuk geometric lines, this towering landmark stands in a landscaped park with clear views toward Mount Ararat.",
    },
    insiderTip: {
      tr: "Açık havalarda anıtın hemen arkasında karlı Ağrı Dağı zirvesi aynı kadraja sığar.",
      en: "On clear mornings, frame the towering monument directly against snow-capped Mount Ararat behind it.",
    },
    tags: { tr: ["Anıt", "Müze", "Tarih"], en: ["Monument", "Museum", "History"] },
  },
  {
    id: "igdir-aras-kus-cenneti",
    cityId: "igdir",
    name: { tr: "Aras Kuş Cenneti & Gözlem İstasyonu", en: "Aras River Bird Sanctuary & Research Station" },
    category: "nature",
    neighborhood: "Yukarı Çıyrıklı, Tuzluca",
    lat: 40.0725,
    lng: 43.5836,
    rating: 4.8,
    reviewCount: 1400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:00 - 19:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "310'dan fazla kuş türünün kaydedildiği, Afrika–Avrasya göç yolunun üzerindeki dünyaca ünlü Aras Nehri sulak alanı.",
      en: "Internationally acclaimed Aras River wetland recording 310+ bird species along the major Africa–Eurasia migratory flyway.",
    },
    description: {
      tr: "Doğu Anadolu'nun en zengin biyolojik çeşitlilik alanlarından Aras Kuş Cenneti, her ilkbahar ve sonbaharda yüz binlerce göçmen kuşa ve uluslararası doğa araştırmacılarına ev sahipliği yapar.",
      en: "One of Turkey's premier birding hotspots, welcoming hundreds of thousands of migrating birds every spring and autumn.",
    },
    insiderTip: {
      tr: "Tuzluca Tuz Mağaraları ve Gökkuşağı Tepeleri ile aynı gün kolayca gezilebilir.",
      en: "Pair with Tuzluca Salt Caves and the Rainbow Hills on a single scenic Tuzluca day trip.",
    },
    tags: { tr: ["Kuş Cenneti", "Aras Nehri", "Doğa"], en: ["Birdwatching", "Wetland", "Nature"] },
    mustSee: true,
  },
  {
    id: "igdir-kocbasli-mezar-taslari",
    cityId: "igdir",
    name: { tr: "Karakoyunlu Koçbaşlı Mezar Taşları (15. Yüzyıl)", en: "15th-Century Ram-Shaped Stone Tombstones (Karakoyunlu)" },
    category: "historical",
    neighborhood: "Karakoyunlu",
    lat: 39.9742,
    lng: 44.1642,
    rating: 4.6,
    reviewCount: 950,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 35,
    shortDesc: {
      tr: "15. yüzyıl Karakoyunlu döneminden kalma, bazalt taştan oyulmuş aslan ve koç figürlü nadir açık hava taş heykelleri.",
      en: "Rare 15th-century carved basalt ram and lion funerary sculptures left by the medieval Qara Qoyunlu dynasty.",
    },
    description: {
      tr: "Orta Asya Türk taş heykel geleneğini Anadolu'ya taşıyan Karakoyunlu Koçbaşlı mezar taşları, yiğitliği simgeleyen koç figürleri ve taş oymalarıyla eşsiz bir açık hava mirasıdır.",
      en: "Bringing Central Asian nomadic stone-carving traditions to easternmost Anatolia, these weathered basalt rams are unique cultural relics.",
    },
    insiderTip: {
      tr: "Iğdır merkezde özellikle Azerbaycan ve Anadolu mutfağının harmanı 'bozbaş' ve 'taş köfte' yemeyi unutma.",
      en: "Try Iğdır's signature slow-simmered 'bozbaş' lamb-chickpea stew and 'taş köfte' in town.",
    },
    tags: { tr: ["Karakoyunlu", "Tarih", "Heykel"], en: ["Sculptures", "Medieval", "Heritage"] },
  },
  {
    id: "igdir-korhan-yaylasi-agri-dagi",
    cityId: "igdir",
    name: { tr: "Korhan Yaylası (Ağrı Dağı Kuzey Etekleri)", en: "Korhan Plateau (Mount Ararat North Slopes)" },
    category: "nature",
    neighborhood: "Korhan, Merkez",
    lat: 39.7711,
    lng: 44.2739,
    rating: 4.9,
    reviewCount: 1650,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 90,
    shortDesc: {
      tr: "5.137 metrelik Ağrı Dağı'nın buzullarına en yakından bakabileceğin, serin pınarlı ve tertemiz havalı kuzey yaylası.",
      en: "High alpine plateau right on the northern flank of 5,137m Mount Ararat—offering jaw-dropping close-up glacier views.",
    },
    description: {
      tr: "Yazın sıcak Iğdır Ovası'ndan sadece 30 dakikada çıkılan Korhan Yaylası, Ağrı Dağı'nın devasa karlı kütlesinin hemen altında nefes kesen fotoğraflar ve buz gibi dağ havası sunar.",
      en: "Just 30 minutes uphill from the warm Iğdır valley, Korhan delivers crisp mountain air and towering close-up views of Ararat's ice cap.",
    },
    insiderTip: {
      tr: "Sabah 07:00–09:00 arası Ağrı Dağı zirvesi genellikle tamamen bulutsuz ve kristal netliğindedir.",
      en: "Head up between 7:00 and 9:00 AM before afternoon clouds gather around Mount Ararat's summit.",
    },
    tags: { tr: ["Ağrı Dağı", "Yayla", "Manzara"], en: ["Mount Ararat", "Plateau", "Panorama"] },
    mustSee: true,
  },
  {
    id: "igdir-karakale-harabeleri",
    cityId: "igdir",
    name: { tr: "Karakale (Sürmeli) Urartu Kalesi", en: "Karakale (Sürmeli) Urartian Fortress" },
    category: "historical",
    neighborhood: "Karakale, Tuzluca",
    lat: 40.0686,
    lng: 43.8211,
    rating: 4.6,
    reviewCount: 800,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 45,
    shortDesc: {
      tr: "Aras Nehri kıyısındaki sarp bazalt kayalıkta yükselen 2.800 yıllık Urartu kalesi ve nehir manzaralı antik yerleşim.",
      en: "2,800-year-old black basalt Urartian fortress perched dramatically above the Aras River valley.",
    },
    description: {
      tr: "Tarihi Sürmeli Çukuru'na adını veren kadim yerleşimdeki Karakale, siyah volkanik taş surları ve Aras Nehri kıvrımlarına bakan konumuyla Iğdır'ın en eski savunma kalelerinden biridir.",
      en: "Built from dark volcanic stone overlooking the meandering Aras River, Karakale guards one of Anatolia's oldest eastern trade corridors.",
    },
    insiderTip: {
      tr: "Sınır hattına yakın olduğu için fotoğraf çekerken yalnızca kale ve doğa manzarasına odaklan.",
      en: "As it sits near the river border, keep your photography focused on the castle ruins and canyon.",
    },
    tags: { tr: ["Urartu", "Kale", "Aras Nehri"], en: ["Urartian", "Castle", "River"] },
  },

  // KİLİS (+6)
  {
    id: "kilis-ulu-camii",
    cityId: "kilis",
    name: { tr: "Kilis Ulu Camii (1388 Memlük Mirası)", en: "Kilis Grand Mosque (1388 Mamluk Heritage)" },
    category: "historical",
    neighborhood: "Ekrem Çetin, Merkez",
    lat: 36.7164,
    lng: 37.1156,
    rating: 4.8,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "05:00 - 22:00",
    durationMinutes: 35,
    shortDesc: {
      tr: "1388'de Memlükler döneminde inşa edilen, iki renkli taş kemerleri ve huzurlu avlusuyla Kilis'in en eski ve büyük camisi.",
      en: "Built in 1388 under the Mamluks, Kilis's oldest and grandest mosque features elegant striped stone arches and a serene courtyard.",
    },
    description: {
      tr: "Sarı ve siyah kesme taş işçiliğiyle tipik Memlük–Halep mimarisini yansıtan Kilis Ulu Camii, 635 yılı aşkın süredir tarihi çarşının kalbinde zamana meydan okur.",
      en: "Reflecting classic Mamluk-Aleppo masonry in warm ochre and dark basalt, this 14th-century landmark anchors Kilis's historic bazaar.",
    },
    insiderTip: {
      tr: "Cami çıkışında tarihi çarşıda mutlaka coğrafi işaretli 'Kilis Tava' ve 'Cennet Çamuru' tatlısı ye!",
      en: "Step right into the old bazaar for sizzling Kilis Tava lamb bake and pistachio 'Cennet Çamuru' dessert.",
    },
    tags: { tr: ["Memlük", "Cami", "Tarih"], en: ["Mamluk", "Mosque", "Heritage"] },
    mustSee: true,
  },
  {
    id: "kilis-muzesi-neset-efendi-konagi",
    cityId: "kilis",
    name: { tr: "Kilis Müzesi (Neşet Efendi Konağı)", en: "Kilis Museum (Historic Neşet Efendi Mansion)" },
    category: "museums",
    neighborhood: "Tabakhane, Merkez",
    lat: 36.7186,
    lng: 37.1194,
    rating: 4.7,
    reviewCount: 1650,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 50,
    shortDesc: {
      tr: "1927 yapımı görkemli taş konakta Oylum Höyük'ün 5.000 yıllık Tunç Çağı buluntuları, Roma mozaikleri ve Kilis kültürü.",
      en: "Grand 1927 stone courtyard mansion housing 5,000-year-old Oylum Höyük Bronze Age finds, Roman mosaics, and local heritage.",
    },
    description: {
      tr: "Zarif taş kemerli avlusuyla başlı başına görülmeye değer Neşet Efendi Konağı, bölgenin en büyük höyüklerinden Oylum Höyük kazılarından çıkan paha biçilmez eserleri sergiler.",
      en: "Explore millennia of Levantine and Anatolian civilizations inside a beautifully restored traditional Kilis courtyard mansion.",
    },
    insiderTip: {
      tr: "Müze çıkışında hemen yakındaki Salih Efendi Sokağı'nın tarihi taş kabaltı geçitlerinden geçerek yürü.",
      en: "Walk out through the charming vaulted stone 'kabaltı' archways of nearby Salih Efendi Street.",
    },
    tags: { tr: ["Müze", "Tarihi Konak", "Arkeoloji"], en: ["Museum", "Mansion", "Archaeology"] },
    mustSee: true,
  },
  {
    id: "kilis-salih-efendi-sokagi-kabaltilar",
    cityId: "kilis",
    name: { tr: "Salih Efendi Sokağı & Tarihi Taş Kabaltılar", en: "Salih Efendi Street & Historic Stone Archways" },
    category: "culture",
    neighborhood: "Şıh Abdullah, Merkez",
    lat: 36.7175,
    lng: 37.1172,
    rating: 4.7,
    reviewCount: 2200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "Evlerin altından geçen serin taş kemerli geçitler (kabaltı), yüksek avlu duvarlı sarı kesme taş Kilis evleri ve butik kafeler.",
      en: "Atmospheric old-town lanes featuring shaded stone archways ('kabaltı'), honey-colored courtyard mansions, and quiet cafés.",
    },
    description: {
      tr: "Eski Kilis'in en iyi korunmuş dokusunu sunan Salih Efendi Sokağı ve çevresi, yaz sıcağında serinlik sağlayan taş kabaltı geçitleri ve oymalı ahşap kapılarıyla adeta zamanda yolculuk yaptırır.",
      en: "Stroll beneath vaulted medieval stone passages built to shade pedestrians from the southern sun, lined with carved wooden doors.",
    },
    insiderTip: {
      tr: "Sokak üzerindeki restore edilmiş taş konak kafesinde menengiç veya dibek kahvesi molası ver.",
      en: "Stop at a restored courtyard café for roasted pistachio-terebinth (menengiç) coffee.",
    },
    tags: { tr: ["Eski Şehir", "Taş Sokaklar", "Fotoğraf"], en: ["Old Town", "Stone Lanes", "Photography"] },
    mustSee: true,
  },
  {
    id: "kilis-canbolat-pasa-camii",
    cityId: "kilis",
    name: { tr: "Canbolat Paşa (Tekke) Camii (1553)", en: "Canbolat Paşa (Tekke) Mosque (1553)" },
    category: "historical",
    neighborhood: "Canbolat, Merkez",
    lat: 36.7156,
    lng: 37.1128,
    rating: 4.8,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "05:00 - 22:00",
    durationMinutes: 30,
    shortDesc: {
      tr: "1553 yapımı klasik Osmanlı–Memlük harmanı taş cami; siyah-beyaz mermer mihrabı ve tek büyük kubbesiyle başyapıt.",
      en: "1553 stone masterpiece blending Ottoman and Mamluk aesthetics with a striking black-and-white marble mihrab.",
    },
    description: {
      tr: "Kilis Sancakbeyi Canbolat Bey tarafından yaptırılan cami, zarif geometrik taş kakmaları, ferah avlusu ve 470 yıllık tarihsel görkemiyle şehrin en önemli Osmanlı anıtıdır.",
      en: "Commissioned in 1553 by Kilis governor Canbolat Bey, the mosque showcases intricate inlaid marble and harmonious dome proportions.",
    },
    insiderTip: {
      tr: "Kilis'in meşhur zeytinyağı ve coğrafi işaretli Kilis yorgan ustalarının dükkanları camiye yürüme mesafesindedir.",
      en: "Traditional Kilis olive-oil shops and artisan quiltmakers lie just steps away in the historic quarter.",
    },
    tags: { tr: ["Osmanlı", "Mimari", "Tarih"], en: ["Ottoman", "Architecture", "Heritage"] },
  },
  {
    id: "kilis-pasa-hamami",
    cityId: "kilis",
    name: { tr: "Tarihi Paşa Hamamı (1567)", en: "Historic Paşa Ottoman Bathhouse (1567)" },
    category: "culture",
    neighborhood: "Merkez",
    lat: 36.7161,
    lng: 37.1142,
    rating: 4.6,
    reviewCount: 1400,
    priceLevel: "budget",
    entryFee: { tr: "Hamam giriş ücreti", en: "Bathhouse entry fee" },
    hours: "07:00 - 22:00",
    durationMinutes: 75,
    shortDesc: {
      tr: "1567'den beri kesintisiz hizmet veren, kubbeli taş mimarisi ve otantik sıcaklığıyla 460 yıllık tarihi Osmanlı hamamı.",
      en: "Operating continuously since 1567, this domed cut-stone Ottoman hammam offers an authentic 460-year-old bathing tradition.",
    },
    description: {
      tr: "Canbolat Paşa tarafından 16. yüzyılda yaptırılan Paşa Hamamı, yıldız ışıklı taş kubbeleri, mermer kurnaları ve geleneksel kese-köpük ritüeliyle yaşayan bir Osmanlı mirasıdır.",
      en: "Step beneath star-pierced stone domes and warm marble slabs in a living 16th-century Ottoman bathhouse.",
    },
    insiderTip: {
      tr: "Hamamdan sonra Kilis'in meşhur zeytinyağlı doğal defne sabunlarından almayı unutma.",
      en: "Pick up handmade Kilis olive-oil and laurel soap from nearby bazaar artisans.",
    },
    tags: { tr: ["Tarihi Hamam", "Osmanlı", "Deneyim"], en: ["Historic Hammam", "Ottoman", "Wellness"] },
  },
  {
    id: "kilis-sogutludere-akpinar",
    cityId: "kilis",
    name: { tr: "Söğütlüdere & Akpınar Mesire Alanı", en: "Söğütlüdere & Akpınar Olive Valley Park" },
    category: "nature",
    neighborhood: "Söğütlüdere, Merkez",
    lat: 36.7542,
    lng: 37.1086,
    rating: 4.6,
    reviewCount: 2500,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "07:00 - 23:00",
    durationMinutes: 60,
    shortDesc: {
      tr: "Zeytin ve üzüm bağlarıyla çevrili serin vadi parkı, göletler, yürüyüş yolları ve Kilis'in nefes alan yeşil vahası.",
      en: "Breezy green valley park surrounded by olive groves and vineyards—Kilis's favorite spot for sunset walks and picnics.",
    },
    description: {
      tr: "Kilis'in kuzeyindeki serin vadi içinde yer alan Söğütlüdere, asırlık zeytinlikler, su kanalları ve gölgeli dinlenme alanlarıyla özellikle bahar ve yaz akşamlarında yerel yaşamın kalbidir.",
      en: "Ringed by ancient olive trees and cool hillside breezes, Söğütlüdere offers shaded walkways and peaceful family picnic lawns.",
    },
    insiderTip: {
      tr: "Ravanda Kalesi'ne giderken veya dönerken serin bir çay ve manzara molası için harika bir duraktır.",
      en: "A great shaded tea stop on your way to or from Ravanda Castle.",
    },
    tags: { tr: ["Zeytinlik", "Park", "Doğa"], en: ["Olive Groves", "Park", "Nature"] },
  },

  // OSMANİYE (+6)
  {
    id: "osmaniye-toprakkale",
    cityId: "osmaniye",
    name: { tr: "Toprakkale (Tarihi Siyah Bazalt Kalesi)", en: "Toprakkale (Medieval Black Basalt Fortress)" },
    category: "historical",
    neighborhood: "Toprakkale",
    lat: 37.0581,
    lng: 36.1436,
    rating: 4.7,
    reviewCount: 4100,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 50,
    shortDesc: {
      tr: "8. yüzyılda Abbasi Halifesi Harun Reşid döneminde siyah kesme bazalt taşından yaptırılan, Çukurova'ya hakim 12 burçlu kale.",
      en: "Imposing 8th-century black-basalt fortress with 12 towers commissioned under Abbasid Caliph Harun al-Rashid, overlooking Çukurova.",
    },
    description: {
      tr: "Anadolu'yu Suriye ve Akdeniz'e bağlayan stratejik geçidin tam ortasında yükselen Toprakkale, simsiyah volkanik bazalt surları ve 360 derecelik ova manzarasıyla Osmaniye'nin en etkileyici kalesidir.",
      en: "Commanding the historic crossroads between Anatolia and the Levant, Toprakkale's dark volcanic ramparts offer panoramic views across the fertile plain.",
    },
    insiderTip: {
      tr: "Gün batımında siyah bazalt taşlar kızıl ışıkla harika kontrast oluşturur; tüm Çukurova ayaklarının altında olur.",
      en: "Visit near sunset when warm light strikes the dark basalt towers above the plain.",
    },
    tags: { tr: ["Kale", "Abbasi", "Bazalt"], en: ["Castle", "Medieval", "Panorama"] },
    mustSee: true,
  },
  {
    id: "osmaniye-karacay-selalesi-zorkun",
    cityId: "osmaniye",
    name: { tr: "Karaçay Şelalesi & Zorkun Yaylası", en: "Karaçay Waterfall & Zorkun Mountain Plateau" },
    category: "nature",
    neighborhood: "Amanos Dağları, Merkez",
    lat: 37.0228,
    lng: 36.2869,
    rating: 4.8,
    reviewCount: 6200,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 120,
    shortDesc: {
      tr: "Amanos Dağları'nın çam ormanları içinde 25 metreden dökülen Karaçay Şelalesi ve 1.650 m rakımlı serin Zorkun Yaylası.",
      en: "25-meter pine-forest waterfall in the Amanos Mountains paired with the breezy 1,650m Zorkun summer plateau.",
    },
    description: {
      tr: "Çukurova'nın yaz sıcağından 25 dakikada kaçış sunan Karaçay Şelalesi ve yukarısındaki Zorkun Yaylası, şırıldayan dağ dereleri, yürüyüş parkuru ve çam kokulu havasıyla Osmaniye'nin doğa cennetidir.",
      en: "Just 25 minutes uphill from the warm Mediterranean plain, Karaçay's forest trail leads to a refreshing cascade and high pine meadows.",
    },
    insiderTip: {
      tr: "Şelale patikası keyifli bir 20 dakikalık orman yürüyüşüdür; Zorkun Yaylası'nda sac kavurma ve taze yayık ayranı harikadır.",
      en: "Enjoy the shaded 20-minute forest hike to the falls, then continue up to Zorkun for mountain-grill lunch.",
    },
    tags: { tr: ["Şelale", "Yayla", "Amanoslar"], en: ["Waterfall", "Plateau", "Pine Forest"] },
    mustSee: true,
  },
  {
    id: "osmaniye-ala-cami-kadirli",
    cityId: "osmaniye",
    name: { tr: "Ala Cami (Roma Tapınağı → Bizans Kilisesi → Cami)", en: "Ala Mosque (Roman Temple, Byzantine Basilica & Mosque)" },
    category: "historical",
    neighborhood: "Kadirli",
    lat: 37.3747,
    lng: 36.0983,
    rating: 4.7,
    reviewCount: 2300,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 18:00",
    durationMinutes: 40,
    shortDesc: {
      tr: "2. yüzyılda Roma tapınağı, 5. yüzyılda Bizans bazilikası, 1489'da Dulkadiroğlu camisi olarak kullanılan 1.800 yıllık anıt!",
      en: "Extraordinary 1,800-year-old monument that served successively as a Roman temple, a 5th-century Byzantine basilica, and a 1489 mosque.",
    },
    description: {
      tr: "Kadirli'deki Ala Cami, üç farklı medeniyetin mimari katmanlarını aynı duvarlarda taşıyan, Anadolu'da Ayasofya ile kıyaslanan nadir çok katmanlı kültür hazinelerinden biridir.",
      en: "Layering Roman stonework, Byzantine apses, and 15th-century Dulkadirid arches within one remarkable building in Kadirli.",
    },
    insiderTip: {
      tr: "Karatepe-Aslantaş Açık Hava Müzesi'ne giderken Kadirli merkezde mutlaka uğra ve meşhur Kadirli sucuğu/ekmeğini tat.",
      en: "Stop right in Kadirli on your way to Karatepe-Aslantaş Open-Air Museum.",
    },
    tags: { tr: ["Roma", "Bizans", "Tarih"], en: ["Roman", "Byzantine", "Heritage"] },
    mustSee: true,
  },
  {
    id: "osmaniye-kirmitli-kus-cenneti",
    cityId: "osmaniye",
    name: { tr: "Kırmıtlı Kuş Cenneti (Ceyhan Nehri)", en: "Kırmıtlı Bird Sanctuary (Ceyhan River)" },
    category: "nature",
    neighborhood: "Kırmıtlı, Merkez",
    lat: 37.1689,
    lng: 36.1856,
    rating: 4.7,
    reviewCount: 1900,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "24 saat / 24/7",
    durationMinutes: 60,
    shortDesc: {
      tr: "Ceyhan Nehri'nin sazlıkları arasında 250'den fazla kuş türüne, özellikle nadir İzmir yalıçapkınına ev sahipliği yapan sulak alan.",
      en: "Lush Ceyhan River wetland sheltering 250+ bird species, including dazzling turquoise kingfishers and herons.",
    },
    description: {
      tr: "Kastabala Antik Kenti'nin hemen yakınındaki Kırmıtlı Kuş Cenneti, ahşap gözlem kuleleri ve huzurlu nehir manzarasıyla doğa fotoğrafçılarının Çukurova'daki gözde noktasıdır.",
      en: "Right next to ancient Castabala, wooden watchtowers overlook serene reeds teeming with vibrant river birds.",
    },
    insiderTip: {
      tr: "Kastabala Antik Kenti ile arası sadece 5 dakikadır; ikisini sabah erken saatlerde birleştir.",
      en: "Only 5 minutes from Castabala Ancient City—visit both in the crisp morning light.",
    },
    tags: { tr: ["Kuş Cenneti", "Ceyhan Nehri", "Doğa"], en: ["Birdwatching", "River", "Nature"] },
  },
  {
    id: "osmaniye-haruniye-sabun-cayi",
    cityId: "osmaniye",
    name: { tr: "Sabun Çayı Şelalesi & Haruniye Kaplıcaları", en: "Sabun Çayı Waterfall & Haruniye Thermal Springs" },
    category: "nature",
    neighborhood: "Düziçi",
    lat: 37.2747,
    lng: 36.4467,
    rating: 4.7,
    reviewCount: 3100,
    priceLevel: "free",
    entryFee: { tr: "Şelale ücretsiz / Kaplıca ücretli", en: "Waterfall free / Thermal paid" },
    hours: "08:00 - 20:00",
    durationMinutes: 90,
    shortDesc: {
      tr: "Düldül Dağı eteklerinde berrak kanyon göletleriyle Sabun Çayı Şelalesi ve hemen yakınındaki şifalı Haruniye termal suları.",
      en: "Crystal-clear turquoise waterfall pools at the foot of Mount Düldül paired with historic Haruniye mineral hot springs.",
    },
    description: {
      tr: "Düziçi ilçesindeki Sabun Çayı Şelalesi, ahşap köprülerle geçilen serin kanyonu ve 10 dakika mesafedeki Ceyhan kıyısındaki Haruniye Kaplıcalarıyla doğa ve termali buluşturur.",
      en: "Walk across wooden canyon bridges beside rushing falls, then unwind in soothing geothermal waters minutes away.",
    },
    insiderTip: {
      tr: "Osmaniye'nin coğrafi işaretli taze kavrulmuş yer fıstığını ve fıstık ezmesini şehir merkezinden mutlaka al!",
      en: "Don't miss Osmaniye's famous Geographical-Indication roasted peanuts and artisan peanut butter.",
    },
    tags: { tr: ["Şelale", "Kaplıca", "Düziçi"], en: ["Waterfall", "Hot Springs", "Canyon"] },
  },
  {
    id: "osmaniye-kent-muzesi",
    cityId: "osmaniye",
    name: { tr: "Osmaniye Kent Müzesi & Yer Fıstığı Çarşısı", en: "Osmaniye City Museum & Peanut Bazaar" },
    category: "museums",
    neighborhood: "Merkez",
    lat: 37.0742,
    lng: 36.2478,
    rating: 4.7,
    reviewCount: 2400,
    priceLevel: "free",
    entryFee: { tr: "Ücretsiz", en: "Free" },
    hours: "08:30 - 17:30 (Pzt kapalı)",
    durationMinutes: 45,
    shortDesc: {
      tr: "Çukurova'nın Yörük kültürü, Karacaoğlan geleneği, Karatepe kilimleri ve eski Osmaniye çarşı yaşamını canlandıran modern müze.",
      en: "Engaging city museum celebrating Çukurova's nomadic Yörük heritage, Karatepe handwoven kilims, and traditional bazaar crafts.",
    },
    description: {
      tr: "Osmaniye merkezindeki Kent Müzesi, doğal kök boyalı ünlü Karatepe kilimleri, balmumu esnaf canlandırmaları ve Çukurova'nın zengin halk kültürüyle şehre harika bir giriş sunar.",
      en: "Discover vibrant natural-dyed Karatepe kilim rugs, nomadic folk music traditions, and historic crafts right in downtown Osmaniye.",
    },
    insiderTip: {
      tr: "Müze sonrası çarşıda taze kavrulmuş Osmaniye yer fıstığı ve kömbe kurabiyesi tadabilirsin.",
      en: "Stroll into the nearby bazaar for warm roasted Osmaniye peanuts and spiced kömbe cookies.",
    },
    tags: { tr: ["Kent Müzesi", "Kilim", "Kültür"], en: ["City Museum", "Kilim Rugs", "Culture"] },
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
