# Fikir Hanı V4 doğrulaması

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
