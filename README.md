# Pro Football 3D

Three.js ile geliştirilmiş, futbol temalı bir kariyer ve çevrimiçi oyun projesi. Web sürümüne ek olarak Capacitor ile Android uygulaması olarak paketlenebilir.

## Oyun modları

- Tek oyunculu kariyer: mevki ve başlangıç kulübü seçimi, sezon maçları, transferler ve ekipman mağazası.
- Çevrimiçi oyun: oda koduyla eşli hücum veya kaleciye karşı düello.
- Turnuvalar: Dünya Turnuvası ve Kıta Kupası.

## Yerel çalıştırma

```bash
npm install
npm start
```

Oyunu `http://localhost:3000` adresinde açın.

## Android paketini güncelleme

Android Studio ve Android SDK kurulu olmalıdır.

```bash
npm run cap:sync
npm run android:open
```

Android Studio'da uygulamayı çalıştırın veya APK oluşturun. Tek oyunculu kariyer cihazda saklanır; çevrimiçi mod internet bağlantısı gerektirir.


## Liderlik servisi ve çevrimdışı oyun

Tek kişilik oyun ve Three.js/PeerJS yerel dosyaları internet bağlantısı olmadan açılır. Liderlik tablosuna yazma için Vercel sunucu ortamında şu değişkenleri tanımla: `KV_REST_API_URL` ve `KV_REST_API_TOKEN` (Upstash Redis REST). İstemci bu gizli değerleri içermez; liderlik tablosu yazmaları `/api/leaderboard` üzerinden gider. Liderlik için Firebase yalnızca okuma yedeğidir; çevrimiçi odalar `rooms` altında mevcut Firebase aktarımını kullanır. Sunucu, maç sayısı, para tavanı, OVR ve istatistik değişimlerini karşılaştırır. İstemcideki imza çevrimdışı profil bütünlüğü içindir; sunucu güvenliği olarak kullanılmaz.

### Firebase Realtime Database kurallarını uygulama

1. Firebase Console'da ilgili projenin **Realtime Database** bölümünü aç.
2. **Rules** sekmesinde mevcut kuralları yedekle.
3. Proje kökündeki `database.rules.json` içeriğini Rules alanına yapıştır.
4. **Publish** ile yayınla. Bu kurallar veritabanını herkese okumaya açık, istemci yazmalarına kapalı tutar.
5. Vercel'de KV değişkenlerini tanımlayıp yeniden dağıtım yap. KV tanımlı değilse API yazma isteğini reddeder; liderlik yazmaları sessizce başka bir herkese açık servise yönlendirilmez.

Bu kurallar yalnızca `leaderboard` yolunda yazmayı kapatır. `online.js` oda, oda kanalı, durum ve oda silme işlemlerini `rooms` altında Firebase’e yazar; bu yolun anonim okuma/yazma izni korunur. Böylece mevcut Firebase oda ve co-op yedek akışı çalışmaya devam eder. Oda yolu herkese açık yazılabilir olduğundan oda kodları tahmin edilmesi zor olmalı ve hassas veri içermemelidir.
