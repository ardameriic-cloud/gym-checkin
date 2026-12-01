# Spora Geliyor Muyuz? (Gym Check-in PWA)

Arkadaş grubu için iPhone (iOS Safari) **"Ana Ekrana Ekle"** destekli, gerçek zamanlı spor salonu yoklama (check-in) uygulaması.

## Özellikler

- **Tek Seferlik İsim & Emoji Girişi:** Şifre yok, kayıt yok; bilgiler `localStorage` üzerinde saklanır ve istenildiği zaman değiştirilebilir.
- **Tek Tıkla Durum Seçimi:** `Geliyorum` (saat ve antrenman bölgesi), `Belki` ve `Gelmiyorum` (kısa not/bahane).
- **Canlı Ekip Listesi:** Firestore `onSnapshot` ile anlık senkronizasyon, saate göre sıralama ve özet sayaç.
- **Günlük Otomatik Sıfırlama:** Kayıtlar `checkins/{YYYY-MM-DD}/users/{userId}` yapısında tutulur; gece `00:00` sonrası yeni gün temiz başlar.
- **Demo Modu:** `.env` içinde Firebase anahtarları yoksa uygulama hata vermeden `localStorage` ve örnek arkadaş verileriyle çalışır.
- **iOS Native Hissiyatı:** Dark Mode (`#000000` / `#1C1C1E`), Safe Area (`viewport-fit=cover`) ve PWA kurulum yönlendirmesi.

---

## 1. Yerelde Çalıştırma

```bash
npm install
npm run dev
```

`.env` dosyası oluşturmazsanız uygulama otomatik olarak **Demo Modu**nda açılır.

---

## 2. Firebase Firestore Kurulumu (Ücretsiz)

1. [Firebase Console](https://console.firebase.google.com/) üzerinden **Add project** diyerek ücretsiz bir proje oluşturun.
2. Sol menüden **Build > Firestore Database > Create database** yolunu izleyin, **Start in test mode** seçeneğiyle veritabanını açın.
3. Proje ayarlarına (**Project Settings > General**) girip **Your apps** altından **Web (`</>`)** uygulaması ekleyin.
4. Verilen `firebaseConfig` bilgilerini proje kök dizinindeki `.env.example` dosyasını `.env` olarak kopyalayıp içine yapıştırın:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

5. *(İsteğe bağlı güvenlik kuralı)* Firestore **Rules** sekmesinde sadece `checkins` koleksiyonuna okuma/yazma izni vermek için:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /checkins/{date}/users/{userId} {
      allow read, write: if true;
    }
  }
}
```

---

## 3. Render.com Üzerine 2 Dakikada Deploy (Static Site)

1. Projeyi GitHub reposuna yükleyin.
2. [Render.com](https://render.com/) hesabınıza girip **New + > Static Site** seçin ve reponuzu bağlayın.
3. Ayarları şu şekilde girin:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. **Environment Variables** bölümüne `.env` dosyanızdaki 6 `VITE_FIREBASE_*` değişkenini ekleyin.
5. **Create Static Site** butonuna basın; birkaç saniye içinde canlı linkiniz hazır olur.
6. iPhone'da Safari ile linki açıp alttaki **Paylaş > Ana Ekrana Ekle** adımıyla uygulamayı tam ekran kurabilirsiniz.
