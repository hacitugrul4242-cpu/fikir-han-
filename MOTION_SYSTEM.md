# Fikir Hanı V5 — Yaşayan Han

V5, V4.1’in görsel ve tipografik düzenini koruyarak fotoğraflar, sahneler ve gezinti arasındaki hareketi birbirine bağlar. Shopify Winter ’26 çalışmasından bölüm başına farklı hareket karakteri, ölçeklenebilir grafik kalitesi ve eşzamanlı sanat yönetimi yaklaşımı alındı. [Shopify Winter ’26](https://www.shopify.com/editions/winter2026#checkout) · [Teknik açıklama](https://threadreaderapp.com/thread/2001335712982147307.html)

## Sahne yönetimi

| Parça | Görev |
| --- | --- |
| `src/motion/clock.js` | Tek JavaScript kare saati, isimli işler ve süreli geçişler. Sekme arka plana geçtiğinde kare isteği iptal edilir. |
| `src/motion/controller.js` | Grafik yüzeyi, maske ve fotoğraf hazırlığı, sahne değişimi, ebru, geçiş iptali ve bağlama duyarlı işaretçi. |
| `src/motion/scenes.js` | Kaydırma zaman çizgisi, sönümlü kamera, kapı kanatları, avlu kontrolleri ve kartuş hizası. |
| `src/motion/graphics.js` ve `shaders.js` | Tek WebGL tuvali, iki doku yuvası, fotoğraf projeksiyonu, bölgesel yer değiştirme ve geçişler. |
| `src/network.js` ve `room-art.js` | Erişilebilir Su–Şehir ağı ile sonlu çizgi, ışık ve dekor katmanı animasyonları. |

Kare saati yalnızca görünür sahneler veya etkin işler için ilerler. Atlas okuma alanları GPU döngüsü başlatmaz. Paylaşılan tuval sahne değişimlerinde taşınır. Doku yuvaları gerektiğinde boşaltılır ve Hafif modda grafik bağlamı bırakılır. Bağlam kaybolduğunda fotoğraflar görünmeye devam eder. Bağlam geri geldiğinde grafik programı ve dokular yeniden kurulur.

## Hareket dili

- **Yolculuk.** Renk kanalıyla kodlanan göreli derinlik, yolun yakın bölümlerini uzaktaki han ve ufuktan farklı hızlarda kaydırır. Hedef noktası hana bakar. Gökyüzü ve sis yavaş değişir. Fare tepkisi sönümlenir.
- **Eşik.** Kaydırma yaklaşmayı ve kanat açıklığını ilerletir. Tokmak ve ana düğme ortak komutu çağırır. Maskelenmiş kapı boşluğunda avlu fotoğrafı göründükten sonra tuval, ışık ve fotoğraf kullanarak açıklığı tüm çerçeveye taşır.
- **Avlu.** Yaprak ve zemin ayrı maskeler kullanır. Sürükleme, fotoğraf ve masaüstü kartuşlarına aynı yatay hareketi verir. İşaretçi veya klavye oda seçimine yaklaştığında giriş ışığı ve kısa oda açıklaması görünür. Ok tuşları, avlu odaktayken yatay kamera hareketi sağlar.
- **Ebru.** İç içe prosedürel gürültü alanları, su üzerindeki mürekkep çizgilerine benzer desen ve geçiş sınırı üretir. Eski ve yeni DOM içeriği, desenin çerçeveyi kapladığı anda değişir. Kısa süreli animasyon sarmalı tarayıcı tarihçesini kullanır. Hızlı seçimler eski işi iptal eder. Zaman aşımı ve bağlam kaybı hedef rotanın açılmasını sağlar.
- **Odalar.** Ölçüm yörüngesi, pencere ışığı, taş kemer izleri, açılan sayfa çizgileri, kent bağlantıları, ebru eğrileri, üretim rotaları ve su akıntıları, odaların mevcut fotoğrafları üzerinde kısa süre görülür. Metinler bağımsız yerleşimini korur.
- **Külliyat.** Su ve Şehir temaları aynı sekiz odayı aydınlatır. Aktif dal boyunca kısa bir ışık izi ilerler. Dar ekran düzeni aynı seçimleri iki sütunlu bir liste olarak sunar. `#dosyalar/ai` adresi açıklamayla `#dosyalar/sehir` adresine yönlenir.
- **Yayınlar.** Program önerileri oda görsellerini kullanır ve katalogda öneri olarak gösterilir. Gerçek yayınlar aynı doğrulanmış kayıt mekanizmasını kullanır.

## Kalite ve erişim

| Kademe | Davranış |
| --- | --- |
| Yüksek | Derinliğe bağlı kamera, tam atmosfer yoğunluğu, avlu maskeleri, ebru ve kapı geçişi. Tuvalin üst sınırı 1,55 milyon piksel. |
| Dengeli | Daha düşük tuval çözünürlüğü, sade atmosfer, sahne çiziminin 30 ms aralığa kadar seyreltilmesi. |
| Hafif | Statik görseller, doğrudan rota değişimi ve tam klavye erişimi. Hareket azaltma bu kademeyi seçer. |

Yazılım tabanlı WebGL işleyicilerinde ayrıca ekran alanı sınırı uygulanır. Bu kademelerin hiçbiri oda, tema, arşiv veya yayın bağlantısını gizlemez. Özel işaretçi yalnızca hassas fare üzerinde sınırlı etkileşim hedeflerinde görünür. Kapı için klavye ve dokunma komutu vardır.

## Teknik sınırlar

Yolculuk ve avlu fotoğrafa dayalı 2.5B sahnelerdir. Avluda sınırlı yatay kamera alanı ve giriş yaklaşması bulunur. Ebru, gürültü ve yer değiştirme tabanlı bir maskelemedir. Han mimarisi, altı seçilebilir katmanı olan aksonometrik kesit prototipidir. Fotogrametri, serbest 3B kamera, GLB ve fiziksel akışkan simülasyonu kapsam dışındadır.

Yerel önizleme için `node scripts/build.mjs` ardından `node scripts/preview.mjs` çalıştırın. CI önizleme artefaktı statik `dist/` dizinini içerir.
