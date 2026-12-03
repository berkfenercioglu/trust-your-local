# Trust Your Local — iOS & Android Yayın Rehberi

**Bundle ID / Application ID:** `com.trustyourlocal.app`  
**Uygulama Adı:** Trust Your Local  
**Canlı Veri & TCMB API Kaynağı:** `https://trust-your-local.vercel.app` (çevrimdışı durumda tüm 81 il verisi uygulama içindeki yerel paketten çalışır)

---

## 1. Her Güncellemeden Sonra Tek Komutla Mobil Senkronizasyon

Web kodunda değişiklik yaptıktan sonra iOS ve Android projelerini güncellemek için:

```bash
cd /Users/berkfenercioglu/.gemini/antigravity/scratch/sehir-rehberi
npm run cap:sync
```

---

## 2. iOS (Xcode → TestFlight & App Store)

1. Projeyi Xcode ile aç:
   ```bash
   npm run cap:ios
   ```
2. Sol panelde **App** projesine tıkla → **Signing & Capabilities**:
   - **Team** olarak Apple Developer hesabını seç.
   - **Automatically manage signing** kutusunu işaretle.
   - Bundle Identifier: `com.trustyourlocal.app`
3. Üst menüde hedef cihaz olarak **Any iOS Device (arm64)** seç.
4. **Product → Archive** ile sürümü derle.
5. Açılan Organizer penceresinde **Distribute App → App Store Connect → Upload** ile TestFlight ve App Store'a gönder.

### App Store Connect İçin Hazır Olan Zorunlu Alanlar
- **Privacy Policy URL:** `https://trust-your-local.vercel.app/privacy`
- **app-ads.txt:** `https://trust-your-local.vercel.app/app-ads.txt` (`pub-3776226872178577`)
- **AdMob iOS App ID:** `ca-app-pub-3776226872178577~1212189367` (Banner: `ca-app-pub-3776226872178577/3407767002`)
- **App Tracking Transparency (ATT) & SKAdNetwork:** `Info.plist` içine eklendi.
- **Privacy Manifest:** `ios/App/App/PrivacyInfo.xcprivacy` reklam/cihaz kimliği beyanıyla güncellendi.
- **App Privacy (App Store Connect):** Third-Party Advertising için `Device ID` ve `Advertising Data` (Not Linked to User, Tracking = Yes via ATT) işaretlenecek.
- **Export Compliance:** `ITSAppUsesNonExemptEncryption: false` (`Info.plist` içinde tanımlı).
- **Konum İzni Açıklaması:** `NSLocationWhenInUseUsageDescription` Türkçe olarak eklendi.
- **App Review Notu:** Üyelik veya demo hesabı gerektirmez; Admin girişi mobil derlemelerde gizlidir.

---

## 3. Android (Android Studio / Gradle → Google Play Console)

1. Android Studio yüklü değilse indir: https://developer.android.com/studio
2. Projeyi aç:
   ```bash
   npm run cap:android
   ```
3. **Build → Generate Signed App Bundle / APK → Android App Bundle (`.aab`)** yolunu izle:
   - İlk seferde yeni bir **Upload Keystore** (`.jks`) oluştur ve güvenli bir yerde yedekle (Google Play App Signing etkin).
   - **release** varyantını seçip `.aab` dosyasını oluştur (`android/app/release/app-release.aab`).
4. **Google Play Console** → Yeni Uygulama Oluştur (`com.trustyourlocal.app`) → `.aab` dosyasını **Internal Testing / Closed Testing / Production** kanalına yükle.

### Google Play Data Safety İçin Hazır Bilgiler
- **Gizlilik Politikası URL:** `https://trust-your-local.vercel.app/privacy`
- **Reklam Beyanı:** **Evet, uygulamam reklam içeriyor** (Google AdMob Banner — `ca-app-pub-3776226872178577~6309262513`, `AD_ID` izni eklendi).
- **Data Safety:** `Device or other IDs` (Advertising / Marketing — Third-Party Google AdMob).
- **Hesap / Kayıt:** Yok (üye olmadan kullanılır).
- **Konum Verisi:** Yalnızca isteğe bağlı olarak cihaz içinde mesafe hesaplamak için kullanılır; sunucuya gönderilmez.
- **Hedef SDK:** Android SDK `37` (`minSdk: 26`, Google Play gereksinimlerini fazlasıyla karşılar).
