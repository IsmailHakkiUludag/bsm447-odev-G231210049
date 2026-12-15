# Bit Bilgi

BSM447 Mobil Uygulama Geliştirme dönem ödevi. Bilgisayar sorularından oluşan bir bilgi yarışması uygulaması (Expo, React Native).

| | |
|---|---|
| Öğrenci no | G231210049 |
| Konu ve varyant | K11 · Bilgi Yarışması · Open Trivia DB — **a · Bilgisayar** |
| API adresi | `https://opentdb.com/api.php?amount=10&type=multiple&category=18` |
| Ek kural | **3 · Kayıt sayısı ve "Sonuç bulunamadı"**: listenin üstünde "N kayıt" yazar ve aramayla güncellenir; arama sonucu boşsa "Sonuç bulunamadı" görünür. |
| Kalıcı veri | **AsyncStorage** (`@react-native-async-storage/async-storage`), anahtar `@tekrar_sorular`, JSON dizi |

## Ekranlar

| Sorular | Detay (doğru şık) | Tekrar edeceğim sorular |
|---|---|---|
| ![Sorular](docs/liste.jpg) | ![Detay doğru](docs/detay-dogru.jpg) | ![Tekrar edeceğim sorular](docs/kaydedilenler.jpg) |

| Detay (yanlış şık) | Detay (kayıtlı soru) |
|---|---|
| ![Detay yanlış](docs/detay-yanlis.jpg) | ![Detay kayıtlı](docs/detay-kayitli.jpg) |

- **Sorular:** Sorular uygulama açılınca API'den çekilir ve FlatList ile listelenir. Satırda soru metni ve zorluk görünür. Arama kutusu büyük/küçük harfe duyarsız süzer.
- **Detay:** Şıklar karışık sırada gelir. Seçilen şık doğruysa yeşil, yanlışsa kırmızı olur. "Kaydet / Kaydedilenlerden çıkar" düğmesi bu ekrandadır.
- **Tekrar edeceğim sorular:** Kaydedilen sorular burada durur; uygulama kapatılıp açılınca da yerindedir.

## Bağlantılar

- APK: [GitHub Releases](https://github.com/IsmailHakkiUludag/bsm447-odev-G231210049/releases/latest)
- Ekran kaydı (1 dk): [Google Drive](https://drive.google.com/file/d/1zwJ3eJfjwTJLiVKLRgqWlzKVZPdbzZo7/view)

## Çalıştırma

```
npm install
npx expo start
```

APK: `eas build -p android --profile preview`
