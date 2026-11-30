# Fikir Hanı görsel envanteri

## V5 hareket varlıkları

| Varlık | Biçim ve ölçü | Kullanım |
| --- | --- | --- |
| `journey-depth.svg` | SVG, 512 × 288 | Yolculuk fotoğrafına hizalanmış elle çizilen göreli derinlik haritası. Kırmızı kanalda yol, yapı ve ufuk derinliği, yeşil kanalda gökyüzü hareket bölgesi saklanır. |
| `courtyard-wind.svg` | SVG, 512 × 288 | Ortak Avlu fotoğrafının yaprak bölgesi kırmızı, zemin gölge bölgesi yeşil kanaldadır. Gövde ve mimari çizgiler maskenin dışındadır. |
| `door-texture.webp` · `threshold-*.webp` · `courtyard-*.webp` | Önceki sürümdeki WebP dosyaları | Taş cephe, ayrı dönen iki dokulu kanat ve kapı arkasındaki avlu için kullanılır. Kapı boşluğunun maskesi portal geometrisinden gelir. |
| Ebru yüzeyi | GLSL | Renk ve mürekkep sınırı prosedürel üretilir. Harici akış haritası yüklenmez. |
| Oda atmosferleri | Satır içi SVG | Her odanın eşsiz çizgi ve ışık katmanı, mevcut oda fotoğraflarını tamamlar. |
| Mimari kesit | Satır içi SVG | Ortak çatı, cephe, oda, avlu, ağaç ve raf katmanlarını ayıran aksonometrik prototip. |

Serbest mimari kamera için sonraki üretimde ölçülendirilmiş han planı, revak ve oda geçişleri, ayrı çatı ve galeri geometrisi, çınar ve raf parçaları içeren bir GLB gerekir. Malzeme varlıkları için 2K PBR taş ve ahşap setleri, çınar için alfa dokulu yapraklar ve katmanları ayıran adlandırılmış düğümler kullanılabilir. Görsel tarifte orta avlusu açık, revaklı, gerçekçi Selçuklu taş işçiliğine sahip Anadolu hanı esas alınır. Mevcut prototip, plan ve katman ilişkisini açıklar.

Mimari sahneler ve oda görselleri bu proje için ImageGen ile üretildi. Sahne adları ve dosya taban yolları `src/story.js` içindedir. Masaüstü ana sahneler 1600 × 900 WebP’dir. `-640` eki mobil seçim eşiğini ifade eder. Türkçe karakter kapsamı için yazı tiplerinin Latin ve Latin Extended alt kümeleri yerelde sunulur.

## Mimari sahneler

| Sahne | Dosyalar ve boyut | Kompozisyon ve katmanlar | Yeniden üretim tarifi |
| --- | --- | --- | --- |
| Yolculuk | `journey-1600.webp` 1600 × 900, `journey-640.webp` 800 × 450 | Ana fotoğraf, alt kenarı izleyen ön plan maskesi, CSS gök ışığı | Yatay kadraj. Anadolu platosunda gün batımına açılan kıvrımlı toprak yol, sağ orta planda Selçuklu hanı, ufukta volkanik dağ ve geniş koyu bulutlar. Yazı alanı için sol bölüm gölgeli ve sade kalsın. |
| Eşik | `threshold-1600.webp` 1600 × 900, `threshold-640.webp` 960 × 540, `door-texture.webp` 390 × 534 | Ana taş cephe, kemere göre kırpılmış iki ahşap kanat, arkada sıcak avlu ışığı | Anadolu Selçuklu kervansarayının anıtsal taç kapısı. Cepheden bakış. Yontma taş, mukarnas, koyu sedir kanatları ve orta birleşimde ince gün ışığı. Derin zeytin gölgesi ve sağdan sıcak ışık. |
| Ortak Avlu | `courtyard-1600.webp` 1600 × 900, `courtyard-640.webp` 800 × 450 | Avlu fotoğrafı, bağımsız konumlanan oda bağlantıları, ön plan gölgesi | Selçuklu kervansarayında göz hizasından geniş bir avlu. Ortada taş çanak içinde yaşlı çınar, yanlarda ve arkada aşınmış kumtaşı revakları. Yapraktan süzülen gün ışığı. |
| Külliyat | `archive-1600.webp` 1600 × 900, `archive-640.webp` 800 × 450 | Arşiv fotoğrafı, bağlı SVG dalları ve odalara açılan HTML düğmeleri | Yaşlı Anadolu çınarının kökleriyle eski kitap raflarını çift pozlama hissiyle birleştir. Derin orman yeşili, ince altın ışık, solda başlık alanı. |

Kapı dokusu, eşik plakasının oransal olarak yatayda %37,9–%62,0 ve dikeyde %39,5–%98,2 alanından türetildi. Kanatlar CSS perspektifiyle hareket eder. Oda ağı görseldeki ağaç ile tematik bağlantıları eşleştirir.

## Bilgi odaları

Odalarda ortak bir taş ve ışık paleti kullanılır. Her oda için ayrı bir 3:2 görsel üretildi. Tam boyut 1200 × 800 WebP’dir. Oda dizini, dar ekran ve Hafif mod için her dosyanın 600 × 400 boyutlu `-small.webp` sürümü bulunur. Yeni üretimlerde metinsiz yatay kadraj, gerçekçi doku ve yandan doğal ışık kullanın.

| Dosya | Görsel tarif | Hareket |
| --- | --- | --- |
| `room-ilim.webp` | Taş rasathanede pirinç astronomi araçları ve yıldızlı gök | Sağdan yakınlaşma |
| `room-hikmet.webp` | Pencere ışığında açık kitaplar ve derin gölge | Yavaş odaklanma |
| `room-miras.webp` | Anadolu taş işçiliği örnekleri, tarihî nesneler ve el yazması | Dikey açılma |
| `room-maarif.webp` | Taş okul mekânı, sıralar, defterler ve kalemler | Soldan yaklaşma |
| `room-cemiyet.webp` | Kemerin arkasından görülen Anadolu çarşısı ve buluşma | Çapraz yaklaşma |
| `room-estetik.webp` | Kobalt ve kızıl tonlarda ebru, su ve mürekkep araçları | Yumuşak çapraz hareket |
| `room-iktisat.webp` | Bakır kaplar, dokuma ve zanaatkâr tezgâhı | Yukarıdan yaklaşma |
| `room-tabiat.webp` | Yeşil bitkiler, taş ve toprakta ince su akışı | Yavaş dikey akış |

## Kurumsal varlıklar

- `logo.webp` önceki sitenin gömülü WebP dosyasından byte düzeyinde aynen çıkarıldı.
- Cormorant Garamond ve DM Sans için SIL Open Font License metinleri `assets/OFL-*.txt` dosyalarındadır.
