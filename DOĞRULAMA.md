# Fikir Hanı doğrulaması

## V5 — Yaşayan Han

### V4.1 ile karşılaştırma

| Alan | V4.1 | V5 |
| --- | --- | --- |
| Yol ve avlu | CSS kamera ve yatay sürükleme | Derinlik haritası, ortak WebGL yüzeyi, yerel yaprak ve gölge maskeleri, giriş odak ışığı |
| Kapı ve oda girişleri | CSS kanatları, yerel kaydırma ve View Transition | Dönüş ve kapı ışığı, avluya grafik geçişi ve önemli rotalarda ebru maskesi |
| Külliyat | Su üzerinden oda ağı | Su ve Şehir, seçilen dalda ışık akışı ve iki sütunlu mobil seçim |
| Han Dosyaları | Su ve Yapay zekâ | Su ve Şehir. Eski adres açıklamayla Şehir’e gider. |
| Avlu ve yayınlar | Oda kartuşları, metin ağırlıklı programlar | Altı seçilebilir katmanlı aksonometrik prototip, mevcut programlara oda görselli önizleme |

5 Atlas, 55 kaynak sayfası, 8 oda, 48 raf ve 24 program önerisi doğrulandı. Arşiv, oda ve yayın veri dosyaları, logo ve karar defteri kaynakları V4.1 ile eşleşiyor. Su soruları ve eski strateji sayfasının tarihsel örnek verisi korundu.

### V5 tarayıcı testleri

- Windows ve Chrome/Playwright ile 1920, 1440, 1280, 768, 390 ve 320 piksel genişlikler kontrol edildi. Test edilen sayfalarda yatay taşma ve avlu veya ağ etiketlerinde kesişme görülmedi.
- Yüksek kademede derinlik efekti, iki yönde fare, kaydırma, tokmak, kapıdan geçiş, avlu kartuşunun kamerayla hareketi, ebru, hızlı rota ve geri/ileri gezinme geçti.
- WebGL bağlamı iki kez kaybedilip geri yüklendi. WebGL kapalı oturumda klavyeyle kapı, ok tuşuyla avlu hareketi ve oda açılışı çalıştı. Mobil dokunma, sürükleme ve oda seçimi ayrıca sınandı.
- Hareket azaltma, Hafif kademe, doğrudan rota ve arşiv yenileme, tema seçimi, eski dosya adresinin yönlenmesi, arama ve yayın filtreleri doğrulandı. İncelenen 10 Axe taramasında otomatik WCAG A/AA kuralı ihlali raporlanmadı.
- Yüksek kademede 1440 × 900 ekran alanıyla, Chrome ve SwiftShader üzerinde yaklaşık 1,7 saniyelik Yolculuk ölçümünde 32 kare aralığı kaydedildi. Medyan 50 ms, p95 66,7 ms, tuval 559 × 349 piksel ve örnekteki görsel ve font aktarımı 1.007.574 bayttı. Bu ölçüm yazılım işleyicisine ait yerel bir örnektir. Fiziksel cihaz GPU’su ve saha Core Web Vitals değerleri ölçülmedi.

## V4 doğrulaması

## Önceki sürüm ve tasarım referansı

V3.1’in canlı HTML’i ile `main` sürümü, satır sonları normalleştirildiğinde eşleşti. Kaynak kod tek HTML dosyasında veri, görsel kimlik ve arayüzü bir arada tutuyordu. V4, içerik verisini bağımsız modüllere taşıdı. Önceki felsefe, hedef kitle, görsel kimlik, bilgi mimarisi, medya stratejisi, karar ve arşiv bağlantıları çalışıyor.

Shopify Winter ’26, ürün başlıklarını ayrı sanat eserleriyle ilişkilendiriyor. Masaüstü ve mobil Chrome oturumları açılışın çizgisel kompozisyonunu, bölüm gezinmesini ve açılış tipografisinin dar ekrana uyarlanmasını gösterdi. Yazılım tabanlı WebGL oturumunda sayfa 12 video ve bir tam ekran çalışma tuvali oluşturdu. Bu oturumda tamamlanmış WebGL görünümünü ekran görüntüsü olarak kaydetme isteği zaman aşımına uğradı. [Shopify Winter ’26](https://www.shopify.com/editions/winter2026#checkout)

Shopify ekibinin teknik açıklamasına göre eserler ayrı R3F sahneleri kullanıyor. Derinlik haritaları, modeller, gölgelendiriciler, sıkıştırılmış dokular ve Theatre.js ile hareket kontrolü görsel süreklilik sağlıyor. Kalite kademeleri, düşük kapasiteli cihazlarda sahneyi hafifletiyor. Fikir Hanı bu yaklaşımdan bölüme özgü kompozisyonu, derinlik hissini, sahneyle bağlantılı etkileşimi ve duyarlı kalite kademelerini aldı. Anadolu hanı görselleri, gerçekçi taş ve ahşap dokuları, çınar motifi ve sakin başlık hiyerarşisi deneyimin kendi görsel dilini oluşturdu. [Shopify mühendisinin teknik açıklaması](https://threadreaderapp.com/thread/2001335712982147307.html)

## Korunan içerik

| Öğe | V3.1 | V4 |
| --- | ---: | ---: |
| Strateji Atlası | 5 | 5 |
| Arşiv kaynak sayfası | 55 | 55 |
| Bilgi odası | 8 | 8 |
| Bilgi rafı | 48 | 48 |
| Program önerisi | 24 | 24 |
| Bilgi cephesi | 4 | 4 |
| Han Dosyası teması | 2 | 2 |

`main` kaynak verisiyle V4 modüllerini nesne düzeyinde karşılaştırdım. 55 kaynak sayfasının metni, sekiz odanın kayıtları ve gömülü onaylı amblemin baytları eşleşti. Manifesto, hedef kitle, görsel kimlik, tematik sorular, medya stratejisi, 90 günlük pilot ve karar defteri ayrı bağlantılarla erişilebilir. Kaynak belgelerdeki tarihsel adlar kendi metinlerinde korundu.

## Tarayıcı testleri

Windows üzerinde Chrome ve Playwright ile çalıştırıldı. Mobil ölçüler dokunmatik tarayıcı bağlamlarıyla sınandı.

| Görüntü alanı | Sonuç |
| --- | --- |
| 1920 × 1080 | Geçti |
| 1440 × 900 | Geçti |
| 1280 × 720 | Geçti |
| 768 × 1024 | Geçti |
| 390 × 844 | Geçti |
| 320 × 640 | Geçti |

- Her ölçüde açılış, hikâyeyi atlama, oda dizini ve Külliyat kontrol edildi. Testlerde yatay sayfa taşması görülmedi.
- Etkileşim testinde işaretçi ve sürükleme yönü, kaydırmayla ilerleme, kapıyı tıklayarak açma, sekiz oda, geri ve ileri gezinme, derin bağlantı ve yenileme geçti.
- Beş Atlas ve 55 kaynak sayfası, eski rotalar, Türkçe arama, oda ve yayın filtreleri, dosya ağı ve doğrulanmış yayın bulunmadığında gösterilen durum kontrol edildi.
- Geçici tarayıcı kayıtlarıyla YouTube oynatıcısının tıklamaya kadar yüklenmemesi, ilişkili Han Dosyası bağlantısı ve Instagram oda/format süzme davranışı doğrulandı.
- WebGL kapalı ve hareket azaltma etkin bir mobil oturumda Hafif deneyim, kapı ve oda bağlantıları çalıştı. Klavye ile menüyü ve aramayı açıp kapatma sınandı.
- Axe ile açılış, İlim Odası, YouTube kataloğu, Atlas dizini, kaynak arşivi ve Su Dosyası otomatik olarak tarandı. Bu sayfalarda taramanın kapsadığı WCAG 2/2.1 A ve AA kurallarında ihlal raporlanmadı.
- Ana tarayıcı testleri sırasında konsol, ağ veya JavaScript hatası kaydedilmedi. Statik derleme ve `/fikir-han-/` altında doğrudan bağlantılar yerel HTTP önizlemesinde doğrulandı.

## Teslim kapsamı

Sahneler katmanlı 2.5B görsellerle çalışır. Serbest 3B mimari kamera ve katmanlarına ayrılan mimari model bu sürümün dışındadır. YouTube ve Instagram canlı yayın kataloğu doğrulanmış kurum kayıtlarını bekliyor. Açılış WebP dosyası masaüstünde 133 KiB, dar ekran ve Hafif modda 40 KiB. Performans değerleri gerçek saha trafiğinde ölçülmedi. Mobil testler Chrome emülasyonunda gerçekleşti.
